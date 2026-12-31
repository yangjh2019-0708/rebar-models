(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var nh="170";var mm=0,ku=1,gm=2;var jd=1,ih=2,ni=3,Ii=0,He=1,ke=2,Ri=0,Xs=1,Hu=2,Vu=3,Gu=4,xm=5,is=100,_m=101,ym=102,vm=103,Mm=104,bm=200,Sm=201,Em=202,wm=203,Bl=204,zl=205,Tm=206,Am=207,Rm=208,Cm=209,Im=210,Pm=211,Lm=212,Dm=213,Um=214,kl=0,Hl=1,Vl=2,$s=3,Gl=4,Wl=5,Xl=6,ql=7,Qd=0,Nm=1,Fm=2,Ci=0,Om=1,Bm=2,zm=3,sh=4,km=5,Hm=6,Vm=7;var tf=300,Js=301,Ks=302,Yl=303,Zl=304,ma=306,$l=1e3,os=1001,Jl=1002,In=1003,Gm=1004;var _o=1005;var Hn=1006,al=1007;var as=1008;var oi=1009,ef=1010,nf=1011,Hr=1012,rh=1013,ls=1014,ii=1015,$r=1016,oh=1017,ah=1018,js=1020,sf=35902,rf=1021,of=1022,Cn=1023,af=1024,lf=1025,qs=1026,Qs=1027,cf=1028,lh=1029,hf=1030,ch=1031;var hh=1033,Wo=33776,Xo=33777,qo=33778,Yo=33779,Kl=35840,jl=35841,Ql=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,lc=37812,cc=37813,hc=37814,uc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,xc=37821,Zo=36492,_c=36494,yc=36495,uf=36283,vc=36284,Mc=36285,bc=36286;var $o=2300,Sc=2301,ll=2302,Wu=2400,Xu=2401,qu=2402;var Wm=3200,Xm=3201;var df=0,qm=1,Ti="",$e="srgb",or="srgb-linear",ga="linear",ce="srgb";var Rs=7680,ff=7681;var pf=514;var mf=517;var Jo=519,Ym=512,Zm=513,$m=514,gf=515,Jm=516,Km=517,jm=518,Qm=519,Yu=35044;var Zu="300 es",si=2e3,Ko=2001,Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$u=1234567,Br=Math.PI/180,Vr=180/Math.PI;function ar(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]).toLowerCase()}function Je(n,t,e){return Math.max(t,Math.min(e,n))}function uh(n,t){return(n%t+t)%t}function tg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function eg(n,t,e){return n!==t?(e-n)/(t-n):0}function zr(n,t,e){return(1-e)*n+e*t}function ng(n,t,e,i){return zr(n,t,1-Math.exp(-e*i))}function ig(n,t=1){return t-Math.abs(uh(n,t*2)-t)}function sg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function rg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function og(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ag(n,t){return n+Math.random()*(t-n)}function lg(n){return n*(.5-Math.random())}function cg(n){n!==void 0&&($u=n);let t=$u+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hg(n){return n*Br}function ug(n){return n*Vr}function dg(n){return(n&n-1)===0&&n!==0}function fg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function pg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function mg(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ye(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ci={DEG2RAD:Br,RAD2DEG:Vr,generateUUID:ar,clamp:Je,euclideanModulo:uh,mapLinear:tg,inverseLerp:eg,lerp:zr,damp:ng,pingpong:ig,smoothstep:sg,smootherstep:rg,randInt:og,randFloat:ag,randFloatSpread:lg,seededRandom:cg,degToRad:hg,radToDeg:ug,isPowerOfTwo:dg,ceilPowerOfTwo:fg,floorPowerOfTwo:pg,setQuaternionFromProperEuler:mg,normalize:Ye,denormalize:Vs},qt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],x=s[0],g=s[3],p=s[6],v=s[1],_=s[4],y=s[7],R=s[2],T=s[5],A=s[8];return r[0]=o*x+a*v+l*R,r[3]=o*g+a*_+l*T,r[6]=o*p+a*y+l*A,r[1]=c*x+h*v+d*R,r[4]=c*g+h*_+d*T,r[7]=c*p+h*y+d*A,r[2]=u*x+f*v+m*R,r[5]=u*g+f*_+m*T,r[8]=u*p+f*y+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=e*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cl.makeScale(t,e)),this}rotate(t){return this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cl=new Bt;function xf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function jo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gg(){let n=jo("canvas");return n.style.display="block",n}var Ju={};function Fr(n){n in Ju||(Ju[n]=!0,console.warn(n))}function xg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function _g(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function yg(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:or,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(n.r=ri(n.r),n.g=ri(n.g),n.b=ri(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(n.r=Ys(n.r),n.g=Ys(n.g),n.b=Ys(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ti?ga:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ku=[.64,.33,.3,.6,.15,.06],ju=[.2126,.7152,.0722],Qu=[.3127,.329],td=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ed=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[or]:{primaries:Ku,whitePoint:Qu,transfer:ga,toXYZ:td,fromXYZ:ed,luminanceCoefficients:ju,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:Ku,whitePoint:Qu,transfer:ce,toXYZ:td,fromXYZ:ed,luminanceCoefficients:ju,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}});var Cs,Ec=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Cs===void 0&&(Cs=jo("canvas")),Cs.width=t.width,Cs.height=t.height;let i=Cs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=jo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ri(e[i]/255)*255):e[i]=ri(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vg=0,Qo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=ar(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hl(s[o].image)):r.push(hl(s[o]))}else r=hl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function hl(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ec.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mg=0,xn=class n extends Pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=os,s=os,r=Hn,o=as,a=Cn,l=oi,c=n.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=ar(),this.name="",this.source=new Qo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $l:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case Jl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $l:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case Jl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=tf;xn.DEFAULT_ANISOTROPY=1;var re=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(f+1)/2,R=(p+1)/2,T=(h+u)/4,A=(d+x)/4,C=(m+g)/4;return _>y&&_>R?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=T/i,r=A/i):y>R?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=C/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=A/r,s=C/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wc=class extends Pi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new xn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Qo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends wc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ta=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tc=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==m){let g=1-a,p=l*u+c*f+h*m+d*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let R=Math.sqrt(_),T=Math.atan2(R,p*v);g=Math.sin(g*T)/R,a=Math.sin(a*T)/R}let y=a*v;if(l=l*g+u*y,c=c*g+f*y,h=h*g+m*y,d=d*g+x*y,g===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-a*f,t[e+2]=c*m+h*f+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ul.copy(this).projectOnVector(t),this.sub(ul)}reflect(t){return this.sub(ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ul=new D,nd=new Pn,Te=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yo.copy(i.boundingBox)),yo.applyMatrix4(t.matrixWorld),this.union(yo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ir),vo.subVectors(this.max,Ir),Is.subVectors(t.a,Ir),Ps.subVectors(t.b,Ir),Ls.subVectors(t.c,Ir),vi.subVectors(Ps,Is),Mi.subVectors(Ls,Ps),Ji.subVectors(Is,Ls);let e=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Ji.z,Ji.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Ji.z,0,-Ji.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Ji.y,Ji.x,0];return!dl(e,Is,Ps,Ls,vo)||(e=[1,0,0,0,1,0,0,0,1],!dl(e,Is,Ps,Ls,vo))?!1:(Mo.crossVectors(vi,Mi),e=[Mo.x,Mo.y,Mo.z],dl(e,Is,Ps,Ls,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Kn=[new D,new D,new D,new D,new D,new D,new D,new D],Tn=new D,yo=new Te,Is=new D,Ps=new D,Ls=new D,vi=new D,Mi=new D,Ji=new D,Ir=new D,vo=new D,Mo=new D,Ki=new D;function dl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ki.fromArray(n,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=i.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var bg=new Te,Pr=new D,fl=new D,tr=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):bg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Pr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(fl)),this.expandByPoint(Pr.copy(t.center).sub(fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},jn=new D,pl=new D,bo=new D,bi=new D,ml=new D,So=new D,gl=new D,cs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){pl.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(pl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(bo),a=bi.dot(this.direction),l=-bi.dot(bo),c=bi.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pl).addScaledVector(bo,u),f}intersectSphere(t,e){jn.subVectors(t.center,this.origin);let i=jn.dot(this.direction),s=jn.dot(jn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,i,s,r){ml.subVectors(e,t),So.subVectors(i,t),gl.crossVectors(ml,So);let o=this.direction.dot(gl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,t);let l=a*this.direction.dot(So.crossVectors(bi,So));if(l<0)return null;let c=a*this.direction.dot(ml.cross(bi));if(c<0||l+c>o)return null;let h=-a*bi.dot(gl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class n{constructor(t,e,i,s,r,o,a,l,c,h,d,u,f,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,u,f,m,x,g)}set(t,e,i,s,r,o,a,l,c,h,d,u,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),o=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sg,t,Eg)}lookAt(t,e,i){let s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Si.crossVectors(i,hn),Si.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Si.crossVectors(i,hn)),Si.normalize(),Eo.crossVectors(hn,Si),s[0]=Si.x,s[4]=Eo.x,s[8]=hn.x,s[1]=Si.y,s[5]=Eo.y,s[9]=hn.y,s[2]=Si.z,s[6]=Eo.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],v=i[3],_=i[7],y=i[11],R=i[15],T=s[0],A=s[4],C=s[8],M=s[12],b=s[1],L=s[5],E=s[9],P=s[13],U=s[2],H=s[6],F=s[10],V=s[14],N=s[3],q=s[7],$=s[11],st=s[15];return r[0]=o*T+a*b+l*U+c*N,r[4]=o*A+a*L+l*H+c*q,r[8]=o*C+a*E+l*F+c*$,r[12]=o*M+a*P+l*V+c*st,r[1]=h*T+d*b+u*U+f*N,r[5]=h*A+d*L+u*H+f*q,r[9]=h*C+d*E+u*F+f*$,r[13]=h*M+d*P+u*V+f*st,r[2]=m*T+x*b+g*U+p*N,r[6]=m*A+x*L+g*H+p*q,r[10]=m*C+x*E+g*F+p*$,r[14]=m*M+x*P+g*V+p*st,r[3]=v*T+_*b+y*U+R*N,r[7]=v*A+_*L+y*H+R*q,r[11]=v*C+_*E+y*F+R*$,r[15]=v*M+_*P+y*V+R*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*d-s*c*d-r*a*u+i*c*u+s*a*f-i*l*f)+x*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+g*(+e*c*d-e*a*f-r*o*d+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*d+e*a*u+s*o*d-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],v=d*g*c-x*u*c+x*l*f-a*g*f-d*l*p+a*u*p,_=m*u*c-h*g*c-m*l*f+o*g*f+h*l*p-o*u*p,y=h*x*c-m*d*c+m*a*f-o*x*f-h*a*p+o*d*p,R=m*d*l-h*x*l-m*a*u+o*x*u+h*a*g-o*d*g,T=e*v+i*_+s*y+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=v*A,t[1]=(x*u*r-d*g*r-x*s*f+i*g*f+d*s*p-i*u*p)*A,t[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*A,t[3]=(d*l*r-a*u*r-d*s*c+i*u*c+a*s*f-i*l*f)*A,t[4]=_*A,t[5]=(h*g*r-m*u*r+m*s*f-e*g*f-h*s*p+e*u*p)*A,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*A,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*A,t[8]=y*A,t[9]=(m*d*r-h*x*r-m*i*f+e*x*f+h*i*p-e*d*p)*A,t[10]=(o*x*r-m*a*r+m*i*c-e*x*c-o*i*p+e*a*p)*A,t[11]=(h*a*r-o*d*r-h*i*c+e*d*c+o*i*f-e*a*f)*A,t[12]=R*A,t[13]=(h*x*s-m*d*s+m*i*u-e*x*u-h*i*g+e*d*g)*A,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*g-e*a*g)*A,t[15]=(o*d*s-h*a*s+h*i*l-e*d*l-o*i*u+e*a*u)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,x=o*h,g=o*d,p=a*d,v=l*c,_=l*h,y=l*d,R=i.x,T=i.y,A=i.z;return s[0]=(1-(x+p))*R,s[1]=(f+y)*R,s[2]=(m-_)*R,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(u+p))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(m+_)*A,s[9]=(g-v)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),a=Ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],An.copy(this);let c=1/r,h=1/o,d=1/a;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=d,An.elements[9]*=d,An.elements[10]*=d,e.setFromRotationMatrix(An),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=si){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),f,m;if(a===si)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ko)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=si){let l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(o-r),u=(e+t)*c,f=(i+s)*h,m,x;if(a===si)m=(o+r)*d,x=-2*d;else if(a===Ko)m=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ds=new D,An=new le,Sg=new D(0,0,0),Eg=new D(1,1,1),Si=new D,Eo=new D,hn=new D,id=new le,sd=new Pn,Vn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return id.makeRotationFromQuaternion(t),this.setFromRotationMatrix(id,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sd.setFromEuler(this),this.setFromQuaternion(sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wg=0,rd=new D,Us=new Pn,Qn=new le,wo=new D,Lr=new D,Tg=new D,Ag=new Pn,od=new D(1,0,0),ad=new D(0,1,0),ld=new D(0,0,1),cd={type:"added"},Rg={type:"removed"},Ns={type:"childadded",child:null},xl={type:"childremoved",child:null},Ve=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Vn,i=new Pn,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Bt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(od,t)}rotateY(t){return this.rotateOnAxis(ad,t)}rotateZ(t){return this.rotateOnAxis(ld,t)}translateOnAxis(t,e){return rd.copy(t).applyQuaternion(this.quaternion),this.position.add(rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(od,t)}translateY(t){return this.translateOnAxis(ad,t)}translateZ(t){return this.translateOnAxis(ld,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wo.copy(t):wo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Lr,wo,this.up):Qn.lookAt(wo,Lr,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(Qn),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cd),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rg),xl.child=t,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cd),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,Tg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Ag,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new D(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new D,ti=new D,_l=new D,ei=new D,Fs=new D,Os=new D,hd=new D,yl=new D,vl=new D,Ml=new D,bl=new re,Sl=new re,El=new re,ss=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Rn.subVectors(s,e),ti.subVectors(i,e),_l.subVectors(t,e);let o=Rn.dot(Rn),a=Rn.dot(ti),l=Rn.dot(_l),c=ti.dot(ti),h=ti.dot(_l),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ei.x),l.addScaledVector(o,ei.y),l.addScaledVector(a,ei.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return bl.setScalar(0),Sl.setScalar(0),El.setScalar(0),bl.fromBufferAttribute(t,e),Sl.fromBufferAttribute(t,i),El.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bl,r.x),o.addScaledVector(Sl,r.y),o.addScaledVector(El,r.z),o}static isFrontFacing(t,e,i,s){return Rn.subVectors(i,e),ti.subVectors(t,e),Rn.cross(ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Rn.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Fs.subVectors(s,i),Os.subVectors(r,i),yl.subVectors(t,i);let l=Fs.dot(yl),c=Os.dot(yl);if(l<=0&&c<=0)return e.copy(i);vl.subVectors(t,s);let h=Fs.dot(vl),d=Os.dot(vl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Fs,o);Ml.subVectors(t,r);let f=Fs.dot(Ml),m=Os.dot(Ml);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Os,a);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return hd.subVectors(r,s),a=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(hd,a);let p=1/(g+x+u);return o=x*p,a=u*p,e.copy(i).addScaledVector(Fs,o).addScaledVector(Os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},To={h:0,s:0,l:0};function wl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=uh(t,1),e=Je(e,0,1),i=Je(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=wl(o,r,t+1/3),this.g=wl(o,r,t),this.b=wl(o,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let i=_f[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return ee.fromWorkingColorSpace(ze.copy(this),t),Math.round(Je(ze.r*255,0,255))*65536+Math.round(Je(ze.g*255,0,255))*256+Math.round(Je(ze.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(ze.copy(this),e);let i=ze.r,s=ze.g,r=ze.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=$e){ee.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,i=ze.g,s=ze.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(To);let i=zr(Ei.h,To.h,e),s=zr(Ei.s,To.s,e),r=zr(Ei.l,To.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Xt;Xt.NAMES=_f;var Cg=0,Li=class extends Pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=ar(),this.name="",this.blending=Xs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=zl,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bl&&(i.blendSrc=this.blendSrc),this.blendDst!==zl&&(i.blendDst=this.blendDst),this.blendEquation!==is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},li=class extends Li{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Qd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var we=new D,Ao=new qt,ve=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Yu,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Vs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yu&&(t.usage=this.usage),t}};var ea=class extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var na=class extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ke=class extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ig=0,gn=new le,Tl=new Ve,Bs=new D,un=new Te,Dr=new Te,Le=new D,Re=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xf(t)?na:ea)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Bt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,i){return gn.makeTranslation(t,e,i),this.applyMatrix4(gn),this}scale(t,e,i){return gn.makeScale(t,e,i),this.applyMatrix4(gn),this}lookAt(t){return Tl.lookAt(t),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Te);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(un.min,Dr.min),un.expandByPoint(Le),Le.addVectors(un.max,Dr.max),un.expandByPoint(Le)):(un.expandByPoint(Dr.min),un.expandByPoint(Dr.max))}un.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Le.fromBufferAttribute(a,c),l&&(Bs.fromBufferAttribute(t,c),Le.add(Bs)),s=Math.max(s,i.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new D,l[C]=new D;let c=new D,h=new D,d=new D,u=new qt,f=new qt,m=new qt,x=new D,g=new D;function p(C,M,b){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,M),d.fromBufferAttribute(i,b),u.fromBufferAttribute(r,C),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),h.sub(c),d.sub(c),f.sub(u),m.sub(u);let L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(L),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),a[C].add(x),a[M].add(x),a[b].add(x),l[C].add(g),l[M].add(g),l[b].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,M=v.length;C<M;++C){let b=v[C],L=b.start,E=b.count;for(let P=L,U=L+E;P<U;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new D,y=new D,R=new D,T=new D;function A(C){R.fromBufferAttribute(s,C),T.copy(R);let M=a[C];_.copy(M),_.sub(R.multiplyScalar(R.dot(M))).normalize(),y.crossVectors(T,M);let L=y.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,L)}for(let C=0,M=v.length;C<M;++C){let b=v[C],L=b.start,E=b.count;for(let P=L,U=L+E;P<U;P+=3)A(t.getX(P+0)),A(t.getX(P+1)),A(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new ve(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ud=new le,ji=new cs,Ro=new tr,dd=new D,Co=new D,Io=new D,Po=new D,Al=new D,Lo=new D,fd=new D,Do=new D,$t=class extends Ve{constructor(t=new Re,e=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Al.fromBufferAttribute(d,t),o?Lo.addScaledVector(Al,h):Lo.addScaledVector(Al.sub(e),h))}e.add(Lo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(Ro.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Ro,dd)===null||ji.origin.distanceToSquared(dd)>(t.far-t.near)**2))&&(ud.copy(r).invert(),ji.copy(t.ray).applyMatrix4(ud),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,R=_;y<R;y+=3){let T=a.getX(y),A=a.getX(y+1),C=a.getX(y+2);s=Uo(this,p,t,i,c,h,d,T,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);s=Uo(this,o,t,i,c,h,d,v,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,R=_;y<R;y+=3){let T=y,A=y+1,C=y+2;s=Uo(this,p,t,i,c,h,d,T,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=g,_=g+1,y=g+2;s=Uo(this,o,t,i,c,h,d,v,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Pg(n,t,e,i,s,r,o,a){let l;if(t.side===He?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ii,a),l===null)return null;Do.copy(a),Do.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Do);return c<e.near||c>e.far?null:{distance:c,point:Do.clone(),object:n}}function Uo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Co),n.getVertexPosition(l,Io),n.getVertexPosition(c,Po);let h=Pg(n,t,e,i,Co,Io,Po,fd);if(h){let d=new D;ss.getBarycoord(fd,Co,Io,Po,d),s&&(h.uv=ss.getInterpolatedAttribute(s,a,l,c,d,new qt)),r&&(h.uv1=ss.getInterpolatedAttribute(r,a,l,c,d,new qt)),o&&(h.normal=ss.getInterpolatedAttribute(o,a,l,c,d,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};ss.getNormal(Co,Io,Po,u.normal),h.face=u,h.barycoord=d}return h}var hs=class n extends Re{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2));function m(x,g,p,v,_,y,R,T,A,C,M){let b=y/A,L=R/C,E=y/2,P=R/2,U=T/2,H=A+1,F=C+1,V=0,N=0,q=new D;for(let $=0;$<F;$++){let st=$*L-P;for(let nt=0;nt<H;nt++){let At=nt*b-E;q[x]=At*v,q[g]=st*_,q[p]=U,c.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[p]=T>0?1:-1,h.push(q.x,q.y,q.z),d.push(nt/A),d.push(1-$/C),V+=1}}for(let $=0;$<C;$++)for(let st=0;st<A;st++){let nt=u+st+H*$,At=u+st+H*($+1),Y=u+(st+1)+H*($+1),K=u+(st+1)+H*$;l.push(nt,At,K),l.push(At,Y,K),N+=6}a.addGroup(f,N,M),f+=N,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function er(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ze(n){let t={};for(let e=0;e<n.length;e++){let i=er(n[e]);for(let s in i)t[s]=i[s]}return t}function Lg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function yf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Dg={clone:er,merge:Ze},Ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends Li{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ug,this.fragmentShader=Ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=Lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ia=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new D,pd=new qt,md=new qt,De=class extends ia{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,pd,md),e.subVectors(md,pd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Br*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zs=-90,ks=1,Ac=class extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(zs,ks,t,e);s.layers=this.layers,this.add(s);let r=new De(zs,ks,t,e);r.layers=this.layers,this.add(r);let o=new De(zs,ks,t,e);o.layers=this.layers,this.add(o);let a=new De(zs,ks,t,e);a.layers=this.layers,this.add(a);let l=new De(zs,ks,t,e);l.layers=this.layers,this.add(l);let c=new De(zs,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},sa=class extends xn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Js,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rc=class extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new sa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:He,blending:Ri});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===as&&(e.minFilter=Hn),new Ac(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Rl=new D,Fg=new D,Og=new Bt,dn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Rl.subVectors(i,e).cross(Fg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Rl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Og.getNormalMatrix(t),s=this.coplanarPoint(Rl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new tr,No=new D,us=class{constructor(t=new dn,e=new dn,i=new dn,s=new dn,r=new dn,o=new dn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],m=s[9],x=s[10],g=s[11],p=s[12],v=s[13],_=s[14],y=s[15];if(i[0].setComponents(l-r,u-c,g-f,y-p).normalize(),i[1].setComponents(l+r,u+c,g+f,y+p).normalize(),i[2].setComponents(l+o,u+h,g+m,y+v).normalize(),i[3].setComponents(l-o,u-h,g-m,y-v).normalize(),i[4].setComponents(l-a,u-d,g-x,y-_).normalize(),e===si)i[5].setComponents(l+a,u+d,g+x,y+_).normalize();else if(e===Ko)i[5].setComponents(a,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function vf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Bg(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ra=class n extends Re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*u-o;for(let _=0;_<c;_++){let y=_*d-r;m.push(y,-v,0),x.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let _=v+c*p,y=v+c*(p+1),R=v+1+c*(p+1),T=v+1+c*p;f.push(_,y,T),f.push(y,R,T)}this.setIndex(f),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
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
#endif`,Hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xg=`#ifdef USE_AOMAP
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
#endif`,qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yg=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jg=`#ifdef USE_IRIDESCENCE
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
#endif`,Qg=`#ifdef USE_BUMPMAP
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,l0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,c0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,h0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m0="gl_FragColor = linearToOutputTexel( gl_FragColor );",g0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,b0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T0=`#ifdef USE_GRADIENTMAP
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
}`,A0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I0=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,P0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,L0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,O0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,B0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`#ifdef USE_MORPHTARGETS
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
#endif`,ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ax=`#ifdef USE_NORMALMAP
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
#endif`,lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Sx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lx=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zx=`uniform sampler2D t2D;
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`#include <common>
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
}`,Xx=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qx=`#define DISTANCE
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
}`,Yx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`uniform float scale;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,Qx=`uniform vec3 diffuse;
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
}`,t_=`#define LAMBERT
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
}`,e_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,n_=`#define MATCAP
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
}`,i_=`#define MATCAP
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
}`,s_=`#define NORMAL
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
}`,r_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,o_=`#define PHONG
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
}`,a_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,l_=`#define STANDARD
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
}`,c_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,h_=`#define TOON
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
}`,u_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,d_=`uniform float size;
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
}`,f_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,g_=`uniform float rotation;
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
}`,x_=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:zg,alphahash_pars_fragment:kg,alphamap_fragment:Hg,alphamap_pars_fragment:Vg,alphatest_fragment:Gg,alphatest_pars_fragment:Wg,aomap_fragment:Xg,aomap_pars_fragment:qg,batching_pars_vertex:Yg,batching_vertex:Zg,begin_vertex:$g,beginnormal_vertex:Jg,bsdfs:Kg,iridescence_fragment:jg,bumpmap_pars_fragment:Qg,clipping_planes_fragment:t0,clipping_planes_pars_fragment:e0,clipping_planes_pars_vertex:n0,clipping_planes_vertex:i0,color_fragment:s0,color_pars_fragment:r0,color_pars_vertex:o0,color_vertex:a0,common:l0,cube_uv_reflection_fragment:c0,defaultnormal_vertex:h0,displacementmap_pars_vertex:u0,displacementmap_vertex:d0,emissivemap_fragment:f0,emissivemap_pars_fragment:p0,colorspace_fragment:m0,colorspace_pars_fragment:g0,envmap_fragment:x0,envmap_common_pars_fragment:_0,envmap_pars_fragment:y0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:P0,envmap_vertex:M0,fog_vertex:b0,fog_pars_vertex:S0,fog_fragment:E0,fog_pars_fragment:w0,gradientmap_pars_fragment:T0,lightmap_pars_fragment:A0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:C0,lights_pars_begin:I0,lights_toon_fragment:L0,lights_toon_pars_fragment:D0,lights_phong_fragment:U0,lights_phong_pars_fragment:N0,lights_physical_fragment:F0,lights_physical_pars_fragment:O0,lights_fragment_begin:B0,lights_fragment_maps:z0,lights_fragment_end:k0,logdepthbuf_fragment:H0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:W0,map_fragment:X0,map_pars_fragment:q0,map_particle_fragment:Y0,map_particle_pars_fragment:Z0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:J0,morphinstance_vertex:K0,morphcolor_vertex:j0,morphnormal_vertex:Q0,morphtarget_pars_vertex:tx,morphtarget_vertex:ex,normal_fragment_begin:nx,normal_fragment_maps:ix,normal_pars_fragment:sx,normal_pars_vertex:rx,normal_vertex:ox,normalmap_pars_fragment:ax,clearcoat_normal_fragment_begin:lx,clearcoat_normal_fragment_maps:cx,clearcoat_pars_fragment:hx,iridescence_pars_fragment:ux,opaque_fragment:dx,packing:fx,premultiplied_alpha_fragment:px,project_vertex:mx,dithering_fragment:gx,dithering_pars_fragment:xx,roughnessmap_fragment:_x,roughnessmap_pars_fragment:yx,shadowmap_pars_fragment:vx,shadowmap_pars_vertex:Mx,shadowmap_vertex:bx,shadowmask_pars_fragment:Sx,skinbase_vertex:Ex,skinning_pars_vertex:wx,skinning_vertex:Tx,skinnormal_vertex:Ax,specularmap_fragment:Rx,specularmap_pars_fragment:Cx,tonemapping_fragment:Ix,tonemapping_pars_fragment:Px,transmission_fragment:Lx,transmission_pars_fragment:Dx,uv_pars_fragment:Ux,uv_pars_vertex:Nx,uv_vertex:Fx,worldpos_vertex:Ox,background_vert:Bx,background_frag:zx,backgroundCube_vert:kx,backgroundCube_frag:Hx,cube_vert:Vx,cube_frag:Gx,depth_vert:Wx,depth_frag:Xx,distanceRGBA_vert:qx,distanceRGBA_frag:Yx,equirect_vert:Zx,equirect_frag:$x,linedashed_vert:Jx,linedashed_frag:Kx,meshbasic_vert:jx,meshbasic_frag:Qx,meshlambert_vert:t_,meshlambert_frag:e_,meshmatcap_vert:n_,meshmatcap_frag:i_,meshnormal_vert:s_,meshnormal_frag:r_,meshphong_vert:o_,meshphong_frag:a_,meshphysical_vert:l_,meshphysical_frag:c_,meshtoon_vert:h_,meshtoon_frag:u_,points_vert:d_,points_frag:f_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:x_},ut={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},kn={basic:{uniforms:Ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ze([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ze([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ze([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ze([ut.points,ut.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ze([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ze([ut.common,ut.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ze([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ze([ut.sprite,ut.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ze([ut.common,ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ze([ut.lights,ut.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};kn.physical={uniforms:Ze([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Fo={r:0,b:0,g:0},ts=new Vn,__=new le;function y_(n,t,e,i,s,r,o){let a=new Xt(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,y=m(v);y===null?p(a,l):y&&y.isColor&&(p(y,1),_=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,_){let y=m(_);y&&(y.isCubeTexture||y.mapping===ma)?(h===void 0&&(h=new $t(new hs(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:er(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(_.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(ts)),h.material.toneMapped=ee.getTransfer(y.colorSpace)!==ce,(d!==y||u!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new $t(new ra(2,2),new Gn({name:"BackgroundMaterial",uniforms:er(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ee.getTransfer(y.colorSpace)!==ce,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(Fo,yf(n)),i.buffers.color.setClear(Fo.r,Fo.g,Fo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:g}}function v_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(b,L,E,P,U){let H=!1,F=d(P,E,L);r!==F&&(r=F,c(r.object)),H=f(b,P,E,U),H&&m(b,P,E,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(b,L,E,P),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function d(b,L,E){let P=E.wireframe===!0,U=i[b.id];U===void 0&&(U={},i[b.id]=U);let H=U[L.id];H===void 0&&(H={},U[L.id]=H);let F=H[P];return F===void 0&&(F=u(l()),H[P]=F),F}function u(b){let L=[],E=[],P=[];for(let U=0;U<e;U++)L[U]=0,E[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:E,attributeDivisors:P,object:b,attributes:{},index:null}}function f(b,L,E,P){let U=r.attributes,H=L.attributes,F=0,V=E.getAttributes();for(let N in V)if(V[N].location>=0){let $=U[N],st=H[N];if(st===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(st=b.instanceColor)),$===void 0||$.attribute!==st||st&&$.data!==st.data)return!0;F++}return r.attributesNum!==F||r.index!==P}function m(b,L,E,P){let U={},H=L.attributes,F=0,V=E.getAttributes();for(let N in V)if(V[N].location>=0){let $=H[N];$===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&($=b.instanceColor));let st={};st.attribute=$,$&&$.data&&(st.data=$.data),U[N]=st,F++}r.attributes=U,r.attributesNum=F,r.index=P}function x(){let b=r.newAttributes;for(let L=0,E=b.length;L<E;L++)b[L]=0}function g(b){p(b,0)}function p(b,L){let E=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;E[b]=1,P[b]===0&&(n.enableVertexAttribArray(b),P[b]=1),U[b]!==L&&(n.vertexAttribDivisor(b,L),U[b]=L)}function v(){let b=r.newAttributes,L=r.enabledAttributes;for(let E=0,P=L.length;E<P;E++)L[E]!==b[E]&&(n.disableVertexAttribArray(E),L[E]=0)}function _(b,L,E,P,U,H,F){F===!0?n.vertexAttribIPointer(b,L,E,U,H):n.vertexAttribPointer(b,L,E,P,U,H)}function y(b,L,E,P){x();let U=P.attributes,H=E.getAttributes(),F=L.defaultAttributeValues;for(let V in H){let N=H[V];if(N.location>=0){let q=U[V];if(q===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){let $=q.normalized,st=q.itemSize,nt=t.get(q);if(nt===void 0)continue;let At=nt.buffer,Y=nt.type,K=nt.bytesPerElement,dt=Y===n.INT||Y===n.UNSIGNED_INT||q.gpuType===rh;if(q.isInterleavedBufferAttribute){let ht=q.data,Rt=ht.stride,Ut=q.offset;if(ht.isInstancedInterleavedBuffer){for(let Nt=0;Nt<N.locationSize;Nt++)p(N.location+Nt,ht.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Nt=0;Nt<N.locationSize;Nt++)g(N.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,At);for(let Nt=0;Nt<N.locationSize;Nt++)_(N.location+Nt,st/N.locationSize,Y,$,Rt*K,(Ut+st/N.locationSize*Nt)*K,dt)}else{if(q.isInstancedBufferAttribute){for(let ht=0;ht<N.locationSize;ht++)p(N.location+ht,q.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ht=0;ht<N.locationSize;ht++)g(N.location+ht);n.bindBuffer(n.ARRAY_BUFFER,At);for(let ht=0;ht<N.locationSize;ht++)_(N.location+ht,st/N.locationSize,Y,$,st*K,st/N.locationSize*ht*K,dt)}}else if(F!==void 0){let $=F[V];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(N.location,$);break;case 3:n.vertexAttrib3fv(N.location,$);break;case 4:n.vertexAttrib4fv(N.location,$);break;default:n.vertexAttrib1fv(N.location,$)}}}}v()}function R(){C();for(let b in i){let L=i[b];for(let E in L){let P=L[E];for(let U in P)h(P[U].object),delete P[U];delete L[E]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;let L=i[b.id];for(let E in L){let P=L[E];for(let U in P)h(P[U].object),delete P[U];delete L[E]}delete i[b.id]}function A(b){for(let L in i){let E=i[L];if(E[b.id]===void 0)continue;let P=E[b.id];for(let U in P)h(P[U].object),delete P[U];delete E[b.id]}}function C(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function M_(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function b_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Cn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===$r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==oi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ii&&!C)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:R,maxSamples:T}}function S_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new dn,a=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,_=v*4,y=p.clippingState||null;l.value=y,y=h(m,u,_,f);for(let R=0;R!==_;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=f;_!==x;++_,y+=4)o.copy(d[_]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function E_(n){let t=new WeakMap;function e(o,a){return a===Yl?o.mapping=Js:a===Zl&&(o.mapping=Ks),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Yl||a===Zl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Rc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var nr=class extends ia{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gs=4,gd=[.125,.215,.35,.446,.526,.582],rs=20,Cl=new nr,xd=new Xt,Il=null,Pl=0,Ll=0,Dl=!1,ns=(1+Math.sqrt(5))/2,Hs=1/ns,_d=[new D(-ns,Hs,0),new D(ns,Hs,0),new D(-Hs,0,ns),new D(Hs,0,ns),new D(0,ns,-Hs),new D(0,ns,Hs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],ir=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Il=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Ll=this._renderer.getActiveMipmapLevel(),Dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Il,Pl,Ll),this._renderer.xr.enabled=Dl,t.scissorTest=!1,Oo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Il=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Ll=this._renderer.getActiveMipmapLevel(),Dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:$r,format:Cn,colorSpace:or,depthBuffer:!1},s=yd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w_(r)),this._blurMaterial=T_(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Cl)}_sceneToCubeUV(t,e,i,s){let a=new De(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(xd),h.toneMapping=Ci,h.autoClear=!1;let f=new li({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),m=new $t(new hs,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(xd),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;Oo(s,v*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Js||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Oo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Cl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_d[(s-r-1)%_d.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new $t(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*rs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):rs;g>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${rs}`);let p=[],v=0;for(let A=0;A<rs;++A){let C=A/x,M=Math.exp(-C*C/2);p.push(M),A===0?v+=M:A<g&&(v+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=m,u.mipInt.value=_-i;let y=this._sizeLods[s],R=3*y*(s>_-Gs?s-_+Gs:0),T=4*(this._cubeSize-y);Oo(e,R,T,3*y,2*y),l.setRenderTarget(e),l.render(d,Cl)}};function w_(n){let t=[],e=[],i=[],s=n,r=n-Gs+1+gd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Gs?l=gd[o-n+Gs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*f),_=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,C=T>2?0:-1,M=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];v.set(M,x*m*T),_.set(u,g*m*T);let b=[T,T,T,T,T,T];y.set(b,p*m*T)}let R=new Re;R.setAttribute("position",new ve(v,x)),R.setAttribute("uv",new ve(_,g)),R.setAttribute("faceIndex",new ve(y,p)),t.push(R),s>Gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function yd(n,t,e){let i=new ai(n,t,e);return i.texture.mapping=ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function T_(n,t,e){let i=new Float32Array(rs),s=new D(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function vd(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Md(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function dh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function A_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Yl||l===Zl,h=l===Js||l===Ks;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ir(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ir(n)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function R_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Fr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function C_(n,t,e,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let x=u.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],n.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,m=d.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,y=v.length;_<y;_+=3){let R=v[_+0],T=v[_+1],A=v[_+2];u.push(R,T,T,A,A,R)}}else if(m!==void 0){let v=m.array;x=m.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let R=_+0,T=_+1,A=_+2;u.push(R,T,T,A,A,R)}}else return;let g=new(xf(u)?na:ea)(u,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function I_(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,u*o,m),e.update(f,i,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function d(u,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*x[v];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function P_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function L_(n,t,e){let i=new WeakMap,s=new re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let M=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*R*4*d),A=new ta(T,y,R,d);A.type=ii,A.needsUpdate=!0;let C=_*4;for(let b=0;b<d;b++){let L=g[b],E=p[b],P=v[b],U=y*R*4*b;for(let H=0;H<L.count;H++){let F=H*C;f===!0&&(s.fromBufferAttribute(L,H),T[U+F+0]=s.x,T[U+F+1]=s.y,T[U+F+2]=s.z,T[U+F+3]=0),m===!0&&(s.fromBufferAttribute(E,H),T[U+F+4]=s.x,T[U+F+5]=s.y,T[U+F+6]=s.z,T[U+F+7]=0),x===!0&&(s.fromBufferAttribute(P,H),T[U+F+8]=s.x,T[U+F+9]=s.y,T[U+F+10]=s.z,T[U+F+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:A,size:new qt(y,R)},i.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function D_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var oa=class extends xn{constructor(t,e,i,s,r,o,a,l,c,h=qs){if(h!==qs&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===qs&&(i=ls),i===void 0&&h===Qs&&(i=js),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:In,this.minFilter=l!==void 0?l:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Mf=new xn,bd=new oa(1,1),bf=new ta,Sf=new Tc,Ef=new sa,Sd=[],Ed=[],wd=new Float32Array(16),Td=new Float32Array(9),Ad=new Float32Array(4);function lr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Sd[s];if(r===void 0&&(r=new Float32Array(s),Sd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ce(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ie(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function xa(n,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function U_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function N_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2fv(this.addr,t),Ie(e,t)}}function F_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;n.uniform3fv(this.addr,t),Ie(e,t)}}function O_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4fv(this.addr,t),Ie(e,t)}}function B_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,i))return;Ad.set(i),n.uniformMatrix2fv(this.addr,!1,Ad),Ie(e,i)}}function z_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,i))return;Td.set(i),n.uniformMatrix3fv(this.addr,!1,Td),Ie(e,i)}}function k_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,i))return;wd.set(i),n.uniformMatrix4fv(this.addr,!1,wd),Ie(e,i)}}function H_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function V_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2iv(this.addr,t),Ie(e,t)}}function G_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3iv(this.addr,t),Ie(e,t)}}function W_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4iv(this.addr,t),Ie(e,t)}}function X_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2uiv(this.addr,t),Ie(e,t)}}function Y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3uiv(this.addr,t),Ie(e,t)}}function Z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4uiv(this.addr,t),Ie(e,t)}}function $_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(bd.compareFunction=gf,r=bd):r=Mf,e.setTexture2D(t||r,s)}function J_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Sf,s)}function K_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ef,s)}function j_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||bf,s)}function Q_(n){switch(n){case 5126:return U_;case 35664:return N_;case 35665:return F_;case 35666:return O_;case 35674:return B_;case 35675:return z_;case 35676:return k_;case 5124:case 35670:return H_;case 35667:case 35671:return V_;case 35668:case 35672:return G_;case 35669:case 35673:return W_;case 5125:return X_;case 36294:return q_;case 36295:return Y_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return j_}}function ty(n,t){n.uniform1fv(this.addr,t)}function ey(n,t){let e=lr(t,this.size,2);n.uniform2fv(this.addr,e)}function ny(n,t){let e=lr(t,this.size,3);n.uniform3fv(this.addr,e)}function iy(n,t){let e=lr(t,this.size,4);n.uniform4fv(this.addr,e)}function sy(n,t){let e=lr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ry(n,t){let e=lr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function oy(n,t){let e=lr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ay(n,t){n.uniform1iv(this.addr,t)}function ly(n,t){n.uniform2iv(this.addr,t)}function cy(n,t){n.uniform3iv(this.addr,t)}function hy(n,t){n.uniform4iv(this.addr,t)}function uy(n,t){n.uniform1uiv(this.addr,t)}function dy(n,t){n.uniform2uiv(this.addr,t)}function fy(n,t){n.uniform3uiv(this.addr,t)}function py(n,t){n.uniform4uiv(this.addr,t)}function my(n,t,e){let i=this.cache,s=t.length,r=xa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Mf,r[o])}function gy(n,t,e){let i=this.cache,s=t.length,r=xa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sf,r[o])}function xy(n,t,e){let i=this.cache,s=t.length,r=xa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ef,r[o])}function _y(n,t,e){let i=this.cache,s=t.length,r=xa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bf,r[o])}function yy(n){switch(n){case 5126:return ty;case 35664:return ey;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return oy;case 5124:case 35670:return ay;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return _y}}var Cc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Q_(e.type)}},Ic=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yy(e.type)}},Pc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ul=/(\w+)(\])?(\[|\.)?/g;function Rd(n,t){n.seq.push(t),n.map[t.id]=t}function vy(n,t,e){let i=n.name,s=i.length;for(Ul.lastIndex=0;;){let r=Ul.exec(i),o=Ul.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rd(e,c===void 0?new Cc(a,n,t):new Ic(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Pc(a),Rd(e,d)),e=d}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);vy(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Cd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var My=37297,by=0;function Sy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Id=new Bt;function Ey(n){ee._getMatrix(Id,ee.workingColorSpace,n);let t=`mat3( ${Id.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case ga:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Pd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Sy(n.getShaderSource(t),o)}else return s}function wy(n,t){let e=Ey(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ty(n,t){let e;switch(t){case Om:e="Linear";break;case Bm:e="Reinhard";break;case zm:e="Cineon";break;case sh:e="ACESFilmic";break;case Hm:e="AgX";break;case Vm:e="Neutral";break;case km:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bo=new D;function Ay(){ee.getLuminanceCoefficients(Bo);let n=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ry(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Cy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Iy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Or(n){return n!==""}function Ld(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Py=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(n){return n.replace(Py,Dy)}var Ly=new Map;function Dy(n,t){let e=Wt[t];if(e===void 0){let i=Ly.get(t);if(i!==void 0)e=Wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Lc(e)}var Uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(n){return n.replace(Uy,Ny)}function Ny(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Fy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===jd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function Oy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Js:case Ks:t="ENVMAP_TYPE_CUBE";break;case ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function By(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ks:t="ENVMAP_MODE_REFRACTION";break}return t}function zy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qd:t="ENVMAP_BLENDING_MULTIPLY";break;case Nm:t="ENVMAP_BLENDING_MIX";break;case Fm:t="ENVMAP_BLENDING_ADD";break}return t}function ky(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Hy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Fy(e),c=Oy(e),h=By(e),d=zy(e),u=ky(e),f=Ry(e),m=Cy(r),x=s.createProgram(),g,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Or).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Or).join(`
`),p.length>0&&(p+=`
`)):(g=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),p=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Ci?Ty("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,wy("linearToOutputTexel",e.outputColorSpace),Ay(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),o=Lc(o),o=Ld(o,e),o=Dd(o,e),a=Lc(a),a=Ld(a,e),a=Dd(a,e),o=Ud(o),a=Ud(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+g+o,y=v+p+a,R=Cd(s,s.VERTEX_SHADER,_),T=Cd(s,s.FRAGMENT_SHADER,y);s.attachShader(x,R),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(L){if(n.debug.checkShaderErrors){let E=s.getProgramInfoLog(x).trim(),P=s.getShaderInfoLog(R).trim(),U=s.getShaderInfoLog(T).trim(),H=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,R,T);else{let V=Pd(s,R,"vertex"),N=Pd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+E+`
`+V+`
`+N)}else E!==""?console.warn("THREE.WebGLProgram: Program Info Log:",E):(P===""||U==="")&&(F=!1);F&&(L.diagnostics={runnable:H,programLog:E,vertexShader:{log:P,prefix:g},fragmentShader:{log:U,prefix:p}})}s.deleteShader(R),s.deleteShader(T),C=new Zs(s,x),M=Iy(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,My)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=by++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=T,this}var Vy=0,Dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Uc(t),e.set(t,i)),i}},Uc=class{constructor(t){this.id=Vy++,this.code=t,this.usedTimes=0}};function Gy(n,t,e,i,s,r,o){let a=new Gr,l=new Dc,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,b,L,E,P){let U=E.fog,H=P.geometry,F=M.isMeshStandardMaterial?E.environment:null,V=(M.isMeshStandardMaterial?e:t).get(M.envMap||F),N=V&&V.mapping===ma?V.image.height:null,q=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let $=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,st=$!==void 0?$.length:0,nt=0;H.morphAttributes.position!==void 0&&(nt=1),H.morphAttributes.normal!==void 0&&(nt=2),H.morphAttributes.color!==void 0&&(nt=3);let At,Y,K,dt;if(q){let ae=kn[q];At=ae.vertexShader,Y=ae.fragmentShader}else At=M.vertexShader,Y=M.fragmentShader,l.update(M),K=l.getVertexShaderID(M),dt=l.getFragmentShaderID(M);let ht=n.getRenderTarget(),Rt=n.state.buffers.depth.getReversed(),Ut=P.isInstancedMesh===!0,Nt=P.isBatchedMesh===!0,he=!!M.map,Yt=!!M.matcap,_e=!!V,z=!!M.aoMap,nn=!!M.lightMap,Zt=!!M.bumpMap,Kt=!!M.normalMap,Pt=!!M.displacementMap,fe=!!M.emissiveMap,Ct=!!M.metalnessMap,I=!!M.roughnessMap,S=M.anisotropy>0,G=M.clearcoat>0,j=M.dispersion>0,et=M.iridescence>0,J=M.sheen>0,wt=M.transmission>0,pt=S&&!!M.anisotropyMap,_t=G&&!!M.clearcoatMap,te=G&&!!M.clearcoatNormalMap,ot=G&&!!M.clearcoatRoughnessMap,yt=et&&!!M.iridescenceMap,Lt=et&&!!M.iridescenceThicknessMap,Ft=J&&!!M.sheenColorMap,vt=J&&!!M.sheenRoughnessMap,jt=!!M.specularMap,Gt=!!M.specularColorMap,ue=!!M.specularIntensityMap,O=wt&&!!M.transmissionMap,ft=wt&&!!M.thicknessMap,Z=!!M.gradientMap,Q=!!M.alphaMap,xt=M.alphaTest>0,mt=!!M.alphaHash,kt=!!M.extensions,be=Ci;M.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(be=n.toneMapping);let Oe={shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:At,fragmentShader:Y,defines:M.defines,customVertexShaderID:K,customFragmentShaderID:dt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Nt,batchingColor:Nt&&P._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&P.instanceColor!==null,instancingMorph:Ut&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:or,alphaToCoverage:!!M.alphaToCoverage,map:he,matcap:Yt,envMap:_e,envMapMode:_e&&V.mapping,envMapCubeUVHeight:N,aoMap:z,lightMap:nn,bumpMap:Zt,normalMap:Kt,displacementMap:u&&Pt,emissiveMap:fe,normalMapObjectSpace:Kt&&M.normalMapType===qm,normalMapTangentSpace:Kt&&M.normalMapType===df,metalnessMap:Ct,roughnessMap:I,anisotropy:S,anisotropyMap:pt,clearcoat:G,clearcoatMap:_t,clearcoatNormalMap:te,clearcoatRoughnessMap:ot,dispersion:j,iridescence:et,iridescenceMap:yt,iridescenceThicknessMap:Lt,sheen:J,sheenColorMap:Ft,sheenRoughnessMap:vt,specularMap:jt,specularColorMap:Gt,specularIntensityMap:ue,transmission:wt,transmissionMap:O,thicknessMap:ft,gradientMap:Z,opaque:M.transparent===!1&&M.blending===Xs&&M.alphaToCoverage===!1,alphaMap:Q,alphaTest:xt,alphaHash:mt,combine:M.combine,mapUv:he&&x(M.map.channel),aoMapUv:z&&x(M.aoMap.channel),lightMapUv:nn&&x(M.lightMap.channel),bumpMapUv:Zt&&x(M.bumpMap.channel),normalMapUv:Kt&&x(M.normalMap.channel),displacementMapUv:Pt&&x(M.displacementMap.channel),emissiveMapUv:fe&&x(M.emissiveMap.channel),metalnessMapUv:Ct&&x(M.metalnessMap.channel),roughnessMapUv:I&&x(M.roughnessMap.channel),anisotropyMapUv:pt&&x(M.anisotropyMap.channel),clearcoatMapUv:_t&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:vt&&x(M.sheenRoughnessMap.channel),specularMapUv:jt&&x(M.specularMap.channel),specularColorMapUv:Gt&&x(M.specularColorMap.channel),specularIntensityMapUv:ue&&x(M.specularIntensityMap.channel),transmissionMapUv:O&&x(M.transmissionMap.channel),thicknessMapUv:ft&&x(M.thicknessMap.channel),alphaMapUv:Q&&x(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Kt||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!H.attributes.uv&&(he||Q),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Rt,skinning:P.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:nt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:be,decodeVideoTexture:he&&M.map.isVideoTexture===!0&&ee.getTransfer(M.map.colorSpace)===ce,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&ee.getTransfer(M.emissiveMap.colorSpace)===ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ke,flipSided:M.side===He,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:kt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&M.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)b.push(L),b.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(v(b,M),_(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let b=m[M.type],L;if(b){let E=kn[b];L=Dg.clone(E.uniforms)}else L=M.uniforms;return L}function R(M,b){let L;for(let E=0,P=h.length;E<P;E++){let U=h[E];if(U.cacheKey===b){L=U,++L.usedTimes;break}}return L===void 0&&(L=new Hy(n,b,M,r),h.push(L)),L}function T(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:C}}function Wy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Xy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Fd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Od(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,u,f,m,x,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function a(d,u,f,m,x,g){let p=o(d,u,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,m,x,g){let p=o(d,u,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||Xy),i.length>1&&i.sort(u||Fd),s.length>1&&s.sort(u||Fd)}function h(){for(let d=t,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function qy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Od,n.set(i,[o])):s>=r.length?(o=new Od,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Yy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Xt};break;case"SpotLight":e={position:new D,direction:new D,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function Zy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var $y=0;function Jy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ky(n){let t=new Yy,e=Zy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new le,o=new le;function a(c){let h=0,d=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,v=0,_=0,y=0,R=0,T=0,A=0;c.sort(Jy);for(let M=0,b=c.length;M<b;M++){let L=c[M],E=L.color,P=L.intensity,U=L.distance,H=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=E.r*P,d+=E.g*P,u+=E.b*P;else if(L.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(L.sh.coefficients[F],P);A++}else if(L.isDirectionalLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,N=e.get(L);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,i.directionalShadow[f]=N,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=L.shadow.matrix,v++}i.directional[f]=F,f++}else if(L.isSpotLight){let F=t.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(E).multiplyScalar(P),F.distance=U,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,i.spot[x]=F;let V=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,V.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[x]=V.matrix,L.castShadow){let N=e.get(L);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=H,y++}x++}else if(L.isRectAreaLight){let F=t.get(L);F.color.copy(E).multiplyScalar(P),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=F,g++}else if(L.isPointLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let V=L.shadow,N=e.get(L);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,N.shadowCameraNear=V.camera.near,N.shadowCameraFar=V.camera.far,i.pointShadow[m]=N,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=L.shadow.matrix,_++}i.point[m]=F,m++}else if(L.isHemisphereLight){let F=t.get(L);F.skyColor.copy(L.color).multiplyScalar(P),F.groundColor.copy(L.groundColor).multiplyScalar(P),i.hemi[p]=F,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==R||C.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,C.directionalLength=f,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=R,C.numLightProbes=A,i.version=$y++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let _=c[p];if(_.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(_.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Bd(n){let t=new Ky(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function jy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Bd(n),t.set(s,[a])):r>=o.length?(a=new Bd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Nc=class extends Li{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fc=class extends Li{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ev(n,t,e){let i=new us,s=new qt,r=new qt,o=new re,a=new Nc({depthPacking:Xm}),l=new Fc,c={},h=e.maxTextureSize,d={[Ii]:He,[He]:Ii,[ke]:ke},u=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Qy,fragmentShader:tv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Re;m.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jd;let p=this.type;this.render=function(T,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),E=n.state;E.setBlending(Ri),E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let P=p!==ni&&this.type===ni,U=p===ni&&this.type!==ni;for(let H=0,F=T.length;H<F;H++){let V=T[H],N=V.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let q=N.getFrameExtents();if(s.multiply(q),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,N.mapSize.y=r.y)),N.map===null||P===!0||U===!0){let st=this.type!==ni?{minFilter:In,magFilter:In}:{};N.map!==null&&N.map.dispose(),N.map=new ai(s.x,s.y,st),N.map.texture.name=V.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let $=N.getViewportCount();for(let st=0;st<$;st++){let nt=N.getViewport(st);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),E.viewport(o),N.updateMatrices(V,st),i=N.getFrustum(),y(A,C,N.camera,V,this.type)}N.isPointLightShadow!==!0&&this.type===ni&&v(N,C),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,b,L)};function v(T,A){let C=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ai(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,C,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,C,f,x,null)}function _(T,A,C,M){let b=null,L=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)b=L;else if(b=C.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let E=b.uuid,P=A.uuid,U=c[E];U===void 0&&(U={},c[E]=U);let H=U[P];H===void 0&&(H=b.clone(),U[P]=H,A.addEventListener("dispose",R)),b=H}if(b.visible=A.visible,b.wireframe=A.wireframe,M===ni?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:d[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let E=n.properties.get(b);E.light=C}return b}function y(T,A,C,M,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===ni)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let P=t.update(T),U=T.material;if(Array.isArray(U)){let H=P.groups;for(let F=0,V=H.length;F<V;F++){let N=H[F],q=U[N.materialIndex];if(q&&q.visible){let $=_(T,q,M,b);T.onBeforeShadow(n,T,A,C,P,$,N),n.renderBufferDirect(C,null,P,$,T,N),T.onAfterShadow(n,T,A,C,P,$,N)}}}else if(U.visible){let H=_(T,U,M,b);T.onBeforeShadow(n,T,A,C,P,H,null),n.renderBufferDirect(C,null,P,H,T,null),T.onAfterShadow(n,T,A,C,P,H,null)}}let E=T.children;for(let P=0,U=E.length;P<U;P++)y(E[P],A,C,M,b)}function R(T){T.target.removeEventListener("dispose",R);for(let C in c){let M=c[C],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var nv={[kl]:Hl,[Vl]:Xl,[Gl]:ql,[$s]:Wl,[Hl]:kl,[Xl]:Vl,[ql]:Gl,[Wl]:$s};function iv(n,t){function e(){let O=!1,ft=new re,Z=null,Q=new re(0,0,0,0);return{setMask:function(xt){Z!==xt&&!O&&(n.colorMask(xt,xt,xt,xt),Z=xt)},setLocked:function(xt){O=xt},setClear:function(xt,mt,kt,be,Oe){Oe===!0&&(xt*=be,mt*=be,kt*=be),ft.set(xt,mt,kt,be),Q.equals(ft)===!1&&(n.clearColor(xt,mt,kt,be),Q.copy(ft))},reset:function(){O=!1,Z=null,Q.set(-1,0,0,0)}}}function i(){let O=!1,ft=!1,Z=null,Q=null,xt=null;return{setReversed:function(mt){if(ft!==mt){let kt=t.get("EXT_clip_control");ft?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);let be=xt;xt=null,this.setClear(be)}ft=mt},getReversed:function(){return ft},setTest:function(mt){mt?ht(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(mt){Z!==mt&&!O&&(n.depthMask(mt),Z=mt)},setFunc:function(mt){if(ft&&(mt=nv[mt]),Q!==mt){switch(mt){case kl:n.depthFunc(n.NEVER);break;case Hl:n.depthFunc(n.ALWAYS);break;case Vl:n.depthFunc(n.LESS);break;case $s:n.depthFunc(n.LEQUAL);break;case Gl:n.depthFunc(n.EQUAL);break;case Wl:n.depthFunc(n.GEQUAL);break;case Xl:n.depthFunc(n.GREATER);break;case ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=mt}},setLocked:function(mt){O=mt},setClear:function(mt){xt!==mt&&(ft&&(mt=1-mt),n.clearDepth(mt),xt=mt)},reset:function(){O=!1,Z=null,Q=null,xt=null,ft=!1}}}function s(){let O=!1,ft=null,Z=null,Q=null,xt=null,mt=null,kt=null,be=null,Oe=null;return{setTest:function(ae){O||(ae?ht(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(ae){ft!==ae&&!O&&(n.stencilMask(ae),ft=ae)},setFunc:function(ae,En,$n){(Z!==ae||Q!==En||xt!==$n)&&(n.stencilFunc(ae,En,$n),Z=ae,Q=En,xt=$n)},setOp:function(ae,En,$n){(mt!==ae||kt!==En||be!==$n)&&(n.stencilOp(ae,En,$n),mt=ae,kt=En,be=$n)},setLocked:function(ae){O=ae},setClear:function(ae){Oe!==ae&&(n.clearStencil(ae),Oe=ae)},reset:function(){O=!1,ft=null,Z=null,Q=null,xt=null,mt=null,kt=null,be=null,Oe=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,_=null,y=null,R=null,T=null,A=new Xt(0,0,0),C=0,M=!1,b=null,L=null,E=null,P=null,U=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(N)[1]),F=V>=1):N.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),F=V>=2);let q=null,$={},st=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),At=new re().fromArray(st),Y=new re().fromArray(nt);function K(O,ft,Z,Q){let xt=new Uint8Array(4),mt=n.createTexture();n.bindTexture(O,mt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<Z;kt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(ft+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return mt}let dt={};dt[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(n.DEPTH_TEST),o.setFunc($s),Zt(!1),Kt(ku),ht(n.CULL_FACE),z(Ri);function ht(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Rt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Ut(O,ft){return d[O]!==ft?(n.bindFramebuffer(O,ft),d[O]=ft,O===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ft),O===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function Nt(O,ft){let Z=f,Q=!1;if(O){Z=u.get(ft),Z===void 0&&(Z=[],u.set(ft,Z));let xt=O.textures;if(Z.length!==xt.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,kt=xt.length;mt<kt;mt++)Z[mt]=n.COLOR_ATTACHMENT0+mt;Z.length=xt.length,Q=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,Q=!0);Q&&n.drawBuffers(Z)}function he(O){return m!==O?(n.useProgram(O),m=O,!0):!1}let Yt={[is]:n.FUNC_ADD,[_m]:n.FUNC_SUBTRACT,[ym]:n.FUNC_REVERSE_SUBTRACT};Yt[vm]=n.MIN,Yt[Mm]=n.MAX;let _e={[bm]:n.ZERO,[Sm]:n.ONE,[Em]:n.SRC_COLOR,[Bl]:n.SRC_ALPHA,[Im]:n.SRC_ALPHA_SATURATE,[Rm]:n.DST_COLOR,[Tm]:n.DST_ALPHA,[wm]:n.ONE_MINUS_SRC_COLOR,[zl]:n.ONE_MINUS_SRC_ALPHA,[Cm]:n.ONE_MINUS_DST_COLOR,[Am]:n.ONE_MINUS_DST_ALPHA,[Pm]:n.CONSTANT_COLOR,[Lm]:n.ONE_MINUS_CONSTANT_COLOR,[Dm]:n.CONSTANT_ALPHA,[Um]:n.ONE_MINUS_CONSTANT_ALPHA};function z(O,ft,Z,Q,xt,mt,kt,be,Oe,ae){if(O===Ri){x===!0&&(Rt(n.BLEND),x=!1);return}if(x===!1&&(ht(n.BLEND),x=!0),O!==xm){if(O!==g||ae!==M){if((p!==is||y!==is)&&(n.blendEquation(n.FUNC_ADD),p=is,y=is),ae)switch(O){case Xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hu:n.blendFunc(n.ONE,n.ONE);break;case Vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,_=null,R=null,T=null,A.set(0,0,0),C=0,g=O,M=ae}return}xt=xt||ft,mt=mt||Z,kt=kt||Q,(ft!==p||xt!==y)&&(n.blendEquationSeparate(Yt[ft],Yt[xt]),p=ft,y=xt),(Z!==v||Q!==_||mt!==R||kt!==T)&&(n.blendFuncSeparate(_e[Z],_e[Q],_e[mt],_e[kt]),v=Z,_=Q,R=mt,T=kt),(be.equals(A)===!1||Oe!==C)&&(n.blendColor(be.r,be.g,be.b,Oe),A.copy(be),C=Oe),g=O,M=!1}function nn(O,ft){O.side===ke?Rt(n.CULL_FACE):ht(n.CULL_FACE);let Z=O.side===He;ft&&(Z=!Z),Zt(Z),O.blending===Xs&&O.transparent===!1?z(Ri):z(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Q=O.stencilWrite;a.setTest(Q),Q&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),fe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(O){b!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),b=O)}function Kt(O){O!==mm?(ht(n.CULL_FACE),O!==L&&(O===ku?n.cullFace(n.BACK):O===gm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),L=O}function Pt(O){O!==E&&(F&&n.lineWidth(O),E=O)}function fe(O,ft,Z){O?(ht(n.POLYGON_OFFSET_FILL),(P!==ft||U!==Z)&&(n.polygonOffset(ft,Z),P=ft,U=Z)):Rt(n.POLYGON_OFFSET_FILL)}function Ct(O){O?ht(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function I(O){O===void 0&&(O=n.TEXTURE0+H-1),q!==O&&(n.activeTexture(O),q=O)}function S(O,ft,Z){Z===void 0&&(q===null?Z=n.TEXTURE0+H-1:Z=q);let Q=$[Z];Q===void 0&&(Q={type:void 0,texture:void 0},$[Z]=Q),(Q.type!==O||Q.texture!==ft)&&(q!==Z&&(n.activeTexture(Z),q=Z),n.bindTexture(O,ft||dt[O]),Q.type=O,Q.texture=ft)}function G(){let O=$[q];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Lt(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(O){At.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),At.copy(O))}function vt(O){Y.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function jt(O,ft){let Z=c.get(ft);Z===void 0&&(Z=new WeakMap,c.set(ft,Z));let Q=Z.get(O);Q===void 0&&(Q=n.getUniformBlockIndex(ft,O.name),Z.set(O,Q))}function Gt(O,ft){let Q=c.get(ft).get(O);l.get(ft)!==Q&&(n.uniformBlockBinding(ft,Q,O.__bindingPointIndex),l.set(ft,Q))}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},q=null,$={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,_=null,y=null,R=null,T=null,A=new Xt(0,0,0),C=0,M=!1,b=null,L=null,E=null,P=null,U=null,At.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Rt,bindFramebuffer:Ut,drawBuffers:Nt,useProgram:he,setBlending:z,setMaterial:nn,setFlipSided:Zt,setCullFace:Kt,setLineWidth:Pt,setPolygonOffset:fe,setScissorTest:Ct,activeTexture:I,bindTexture:S,unbindTexture:G,compressedTexImage2D:j,compressedTexImage3D:et,texImage2D:yt,texImage3D:Lt,updateUBOMapping:jt,uniformBlockBinding:Gt,texStorage2D:te,texStorage3D:ot,texSubImage2D:J,texSubImage3D:wt,compressedTexSubImage2D:pt,compressedTexSubImage3D:_t,scissor:Ft,viewport:vt,reset:ue}}function zd(n,t,e,i){let s=sv(i);switch(e){case rf:return n*t;case af:return n*t;case lf:return n*t*2;case cf:return n*t/s.components*s.byteLength;case lh:return n*t/s.components*s.byteLength;case hf:return n*t*2/s.components*s.byteLength;case ch:return n*t*2/s.components*s.byteLength;case of:return n*t*3/s.components*s.byteLength;case Cn:return n*t*4/s.components*s.byteLength;case hh:return n*t*4/s.components*s.byteLength;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qo:case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jl:case tc:return Math.max(n,16)*Math.max(t,8)/4;case Kl:case Ql:return Math.max(n,8)*Math.max(t,8)/2;case ec:case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zo:case _c:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case uf:case vc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Mc:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sv(n){switch(n){case oi:case ef:return{byteLength:1,components:1};case Hr:case nf:case $r:return{byteLength:2,components:1};case oh:case ah:return{byteLength:2,components:4};case ls:case rh:case ii:return{byteLength:4,components:1};case sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function rv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,S){return f?new OffscreenCanvas(I,S):jo("canvas")}function x(I,S,G){let j=1,et=Ct(I);if((et.width>G||et.height>G)&&(j=G/Math.max(et.width,et.height)),j<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let J=Math.floor(j*et.width),wt=Math.floor(j*et.height);d===void 0&&(d=m(J,wt));let pt=S?m(J,wt):d;return pt.width=J,pt.height=wt,pt.getContext("2d").drawImage(I,0,0,J,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+J+"x"+wt+")."),pt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(I,S,G,j,et=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=S;if(S===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8)),S===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),S===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8)),S===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),S===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),S===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),S===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),S===n.RGBA){let wt=et?ga:ee.getTransfer(j);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=wt===ce?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(I,S){let G;return I?S===null||S===ls||S===js?G=n.DEPTH24_STENCIL8:S===ii?G=n.DEPTH32F_STENCIL8:S===Hr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ls||S===js?G=n.DEPTH_COMPONENT24:S===ii?G=n.DEPTH_COMPONENT32F:S===Hr&&(G=n.DEPTH_COMPONENT16),G}function R(I,S){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==In&&I.minFilter!==Hn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function T(I){let S=I.target;S.removeEventListener("dispose",T),C(S),S.isVideoTexture&&h.delete(S)}function A(I){let S=I.target;S.removeEventListener("dispose",A),b(S)}function C(I){let S=i.get(I);if(S.__webglInit===void 0)return;let G=I.source,j=u.get(G);if(j){let et=j[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&M(I),Object.keys(j).length===0&&u.delete(G)}i.remove(I)}function M(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let G=I.source,j=u.get(G);delete j[S.__cacheKey],o.memory.textures--}function b(I){let S=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let et=0;et<S.__webglFramebuffer[j].length;et++)n.deleteFramebuffer(S.__webglFramebuffer[j][et]);else n.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)n.deleteFramebuffer(S.__webglFramebuffer[j]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=I.textures;for(let j=0,et=G.length;j<et;j++){let J=i.get(G[j]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(G[j])}i.remove(I)}let L=0;function E(){L=0}function P(){let I=L;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),L+=1,I}function U(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function H(I,S){let G=i.get(I);if(I.isVideoTexture&&Pt(I),I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){let j=I.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,I,S);return}}e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+S)}function F(I,S){let G=i.get(I);if(I.version>0&&G.__version!==I.version){Y(G,I,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+S)}function V(I,S){let G=i.get(I);if(I.version>0&&G.__version!==I.version){Y(G,I,S);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+S)}function N(I,S){let G=i.get(I);if(I.version>0&&G.__version!==I.version){K(G,I,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+S)}let q={[$l]:n.REPEAT,[os]:n.CLAMP_TO_EDGE,[Jl]:n.MIRRORED_REPEAT},$={[In]:n.NEAREST,[Gm]:n.NEAREST_MIPMAP_NEAREST,[_o]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[al]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},st={[Ym]:n.NEVER,[Qm]:n.ALWAYS,[Zm]:n.LESS,[gf]:n.LEQUAL,[$m]:n.EQUAL,[jm]:n.GEQUAL,[Jm]:n.GREATER,[Km]:n.NOTEQUAL};function nt(I,S){if(S.type===ii&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Hn||S.magFilter===al||S.magFilter===_o||S.magFilter===as||S.minFilter===Hn||S.minFilter===al||S.minFilter===_o||S.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,q[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,q[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,q[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,$[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,$[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,st[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===In||S.minFilter!==_o&&S.minFilter!==as||S.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function At(I,S){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",T));let j=S.source,et=u.get(j);et===void 0&&(et={},u.set(j,et));let J=U(S);if(J!==I.__cacheKey){et[J]===void 0&&(et[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[J].usedTimes++;let wt=et[I.__cacheKey];wt!==void 0&&(et[I.__cacheKey].usedTimes--,wt.usedTimes===0&&M(S)),I.__cacheKey=J,I.__webglTexture=et[J].texture}return G}function Y(I,S,G){let j=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=n.TEXTURE_3D);let et=At(I,S),J=S.source;e.bindTexture(j,I.__webglTexture,n.TEXTURE0+G);let wt=i.get(J);if(J.version!==wt.__version||et===!0){e.activeTexture(n.TEXTURE0+G);let pt=ee.getPrimaries(ee.workingColorSpace),_t=S.colorSpace===Ti?null:ee.getPrimaries(S.colorSpace),te=S.colorSpace===Ti||pt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ot=x(S.image,!1,s.maxTextureSize);ot=fe(S,ot);let yt=r.convert(S.format,S.colorSpace),Lt=r.convert(S.type),Ft=_(S.internalFormat,yt,Lt,S.colorSpace,S.isVideoTexture);nt(j,S);let vt,jt=S.mipmaps,Gt=S.isVideoTexture!==!0,ue=wt.__version===void 0||et===!0,O=J.dataReady,ft=R(S,ot);if(S.isDepthTexture)Ft=y(S.format===Qs,S.type),ue&&(Gt?e.texStorage2D(n.TEXTURE_2D,1,Ft,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Ft,ot.width,ot.height,0,yt,Lt,null));else if(S.isDataTexture)if(jt.length>0){Gt&&ue&&e.texStorage2D(n.TEXTURE_2D,ft,Ft,jt[0].width,jt[0].height);for(let Z=0,Q=jt.length;Z<Q;Z++)vt=jt[Z],Gt?O&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,vt.width,vt.height,yt,Lt,vt.data):e.texImage2D(n.TEXTURE_2D,Z,Ft,vt.width,vt.height,0,yt,Lt,vt.data);S.generateMipmaps=!1}else Gt?(ue&&e.texStorage2D(n.TEXTURE_2D,ft,Ft,ot.width,ot.height),O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,yt,Lt,ot.data)):e.texImage2D(n.TEXTURE_2D,0,Ft,ot.width,ot.height,0,yt,Lt,ot.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Gt&&ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Ft,jt[0].width,jt[0].height,ot.depth);for(let Z=0,Q=jt.length;Z<Q;Z++)if(vt=jt[Z],S.format!==Cn)if(yt!==null)if(Gt){if(O)if(S.layerUpdates.size>0){let xt=zd(vt.width,vt.height,S.format,S.type);for(let mt of S.layerUpdates){let kt=vt.data.subarray(mt*xt/vt.data.BYTES_PER_ELEMENT,(mt+1)*xt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,mt,vt.width,vt.height,1,yt,kt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,vt.width,vt.height,ot.depth,yt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Ft,vt.width,vt.height,ot.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,vt.width,vt.height,ot.depth,yt,Lt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,Ft,vt.width,vt.height,ot.depth,0,yt,Lt,vt.data)}else{Gt&&ue&&e.texStorage2D(n.TEXTURE_2D,ft,Ft,jt[0].width,jt[0].height);for(let Z=0,Q=jt.length;Z<Q;Z++)vt=jt[Z],S.format!==Cn?yt!==null?Gt?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,vt.width,vt.height,yt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,Ft,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?O&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,vt.width,vt.height,yt,Lt,vt.data):e.texImage2D(n.TEXTURE_2D,Z,Ft,vt.width,vt.height,0,yt,Lt,vt.data)}else if(S.isDataArrayTexture)if(Gt){if(ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Ft,ot.width,ot.height,ot.depth),O)if(S.layerUpdates.size>0){let Z=zd(ot.width,ot.height,S.format,S.type);for(let Q of S.layerUpdates){let xt=ot.data.subarray(Q*Z/ot.data.BYTES_PER_ELEMENT,(Q+1)*Z/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,ot.width,ot.height,1,yt,Lt,xt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,yt,Lt,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,ot.width,ot.height,ot.depth,0,yt,Lt,ot.data);else if(S.isData3DTexture)Gt?(ue&&e.texStorage3D(n.TEXTURE_3D,ft,Ft,ot.width,ot.height,ot.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,yt,Lt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,ot.width,ot.height,ot.depth,0,yt,Lt,ot.data);else if(S.isFramebufferTexture){if(ue)if(Gt)e.texStorage2D(n.TEXTURE_2D,ft,Ft,ot.width,ot.height);else{let Z=ot.width,Q=ot.height;for(let xt=0;xt<ft;xt++)e.texImage2D(n.TEXTURE_2D,xt,Ft,Z,Q,0,yt,Lt,null),Z>>=1,Q>>=1}}else if(jt.length>0){if(Gt&&ue){let Z=Ct(jt[0]);e.texStorage2D(n.TEXTURE_2D,ft,Ft,Z.width,Z.height)}for(let Z=0,Q=jt.length;Z<Q;Z++)vt=jt[Z],Gt?O&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,yt,Lt,vt):e.texImage2D(n.TEXTURE_2D,Z,Ft,yt,Lt,vt);S.generateMipmaps=!1}else if(Gt){if(ue){let Z=Ct(ot);e.texStorage2D(n.TEXTURE_2D,ft,Ft,Z.width,Z.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Lt,ot)}else e.texImage2D(n.TEXTURE_2D,0,Ft,yt,Lt,ot);g(S)&&p(j),wt.__version=J.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function K(I,S,G){if(S.image.length!==6)return;let j=At(I,S),et=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let J=i.get(et);if(et.version!==J.__version||j===!0){e.activeTexture(n.TEXTURE0+G);let wt=ee.getPrimaries(ee.workingColorSpace),pt=S.colorSpace===Ti?null:ee.getPrimaries(S.colorSpace),_t=S.colorSpace===Ti||wt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let te=S.isCompressedTexture||S.image[0].isCompressedTexture,ot=S.image[0]&&S.image[0].isDataTexture,yt=[];for(let Q=0;Q<6;Q++)!te&&!ot?yt[Q]=x(S.image[Q],!0,s.maxCubemapSize):yt[Q]=ot?S.image[Q].image:S.image[Q],yt[Q]=fe(S,yt[Q]);let Lt=yt[0],Ft=r.convert(S.format,S.colorSpace),vt=r.convert(S.type),jt=_(S.internalFormat,Ft,vt,S.colorSpace),Gt=S.isVideoTexture!==!0,ue=J.__version===void 0||j===!0,O=et.dataReady,ft=R(S,Lt);nt(n.TEXTURE_CUBE_MAP,S);let Z;if(te){Gt&&ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,jt,Lt.width,Lt.height);for(let Q=0;Q<6;Q++){Z=yt[Q].mipmaps;for(let xt=0;xt<Z.length;xt++){let mt=Z[xt];S.format!==Cn?Ft!==null?Gt?O&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,0,0,mt.width,mt.height,Ft,mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,jt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,0,0,mt.width,mt.height,Ft,vt,mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,jt,mt.width,mt.height,0,Ft,vt,mt.data)}}}else{if(Z=S.mipmaps,Gt&&ue){Z.length>0&&ft++;let Q=Ct(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,jt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ot){Gt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,yt[Q].width,yt[Q].height,Ft,vt,yt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,yt[Q].width,yt[Q].height,0,Ft,vt,yt[Q].data);for(let xt=0;xt<Z.length;xt++){let kt=Z[xt].image[Q].image;Gt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,0,0,kt.width,kt.height,Ft,vt,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,jt,kt.width,kt.height,0,Ft,vt,kt.data)}}else{Gt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ft,vt,yt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,Ft,vt,yt[Q]);for(let xt=0;xt<Z.length;xt++){let mt=Z[xt];Gt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,0,0,Ft,vt,mt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,jt,Ft,vt,mt.image[Q])}}}g(S)&&p(n.TEXTURE_CUBE_MAP),J.__version=et.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function dt(I,S,G,j,et,J){let wt=r.convert(G.format,G.colorSpace),pt=r.convert(G.type),_t=_(G.internalFormat,wt,pt,G.colorSpace),te=i.get(S),ot=i.get(G);if(ot.__renderTarget=S,!te.__hasExternalTextures){let yt=Math.max(1,S.width>>J),Lt=Math.max(1,S.height>>J);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,J,_t,yt,Lt,S.depth,0,wt,pt,null):e.texImage2D(et,J,_t,yt,Lt,0,wt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Kt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,et,ot.__webglTexture,0,Zt(S)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,et,ot.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(I,S,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let j=S.depthTexture,et=j&&j.isDepthTexture?j.type:null,J=y(S.stencilBuffer,et),wt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=Zt(S);Kt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,J,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,I)}else{let j=S.textures;for(let et=0;et<j.length;et++){let J=j[et],wt=r.convert(J.format,J.colorSpace),pt=r.convert(J.type),_t=_(J.internalFormat,wt,pt,J.colorSpace),te=Zt(S);G&&Kt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,_t,S.width,S.height):Kt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,_t,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,_t,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);let et=j.__webglTexture,J=Zt(S);if(S.depthTexture.format===qs)Kt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(S.depthTexture.format===Qs)Kt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ut(I){let S=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let j=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){let et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",et)};j.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=j}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Rt(S.__webglFramebuffer,I)}else if(G){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=n.createRenderbuffer(),ht(S.__webglDepthbuffer[j],I,!1);else{let et=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,J)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ht(S.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(I,S,G){let j=i.get(I);S!==void 0&&dt(j.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ut(I)}function he(I){let S=I.texture,G=i.get(I),j=i.get(S);I.addEventListener("dispose",A);let et=I.textures,J=I.isWebGLCubeRenderTarget===!0,wt=et.length>1;if(wt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=S.version,o.memory.textures++),J){G.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[pt]=[];for(let _t=0;_t<S.mipmaps.length;_t++)G.__webglFramebuffer[pt][_t]=n.createFramebuffer()}else G.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)G.__webglFramebuffer[pt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(wt)for(let pt=0,_t=et.length;pt<_t;pt++){let te=i.get(et[pt]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Kt(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pt=0;pt<et.length;pt++){let _t=et[pt];G.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[pt]);let te=r.convert(_t.format,_t.colorSpace),ot=r.convert(_t.type),yt=_(_t.internalFormat,te,ot,_t.colorSpace,I.isXRRenderTarget===!0),Lt=Zt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,yt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,G.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ht(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),nt(n.TEXTURE_CUBE_MAP,S);for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)dt(G.__webglFramebuffer[pt][_t],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,_t);else dt(G.__webglFramebuffer[pt],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let pt=0,_t=et.length;pt<_t;pt++){let te=et[pt],ot=i.get(te);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),nt(n.TEXTURE_2D,te),dt(G.__webglFramebuffer,I,te,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,0),g(te)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,j.__webglTexture),nt(pt,S),S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)dt(G.__webglFramebuffer[_t],I,S,n.COLOR_ATTACHMENT0,pt,_t);else dt(G.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,pt,0);g(S)&&p(pt),e.unbindTexture()}I.depthBuffer&&Ut(I)}function Yt(I){let S=I.textures;for(let G=0,j=S.length;G<j;G++){let et=S[G];if(g(et)){let J=v(I),wt=i.get(et).__webglTexture;e.bindTexture(J,wt),p(J),e.unbindTexture()}}}let _e=[],z=[];function nn(I){if(I.samples>0){if(Kt(I)===!1){let S=I.textures,G=I.width,j=I.height,et=n.COLOR_BUFFER_BIT,J=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(I),pt=S.length>1;if(pt)for(let _t=0;_t<S.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let _t=0;_t<S.length;_t++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let te=i.get(S[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,G,j,0,0,G,j,et,n.NEAREST),l===!0&&(_e.length=0,z.length=0,_e.push(n.COLOR_ATTACHMENT0+_t),I.depthBuffer&&I.resolveDepthBuffer===!1&&(_e.push(J),z.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let _t=0;_t<S.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let te=i.get(S[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,te,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Zt(I){return Math.min(s.maxSamples,I.samples)}function Kt(I){let S=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Pt(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function fe(I,S){let G=I.colorSpace,j=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==or&&G!==Ti&&(ee.getTransfer(G)===ce?(j!==Cn||et!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Ct(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=E,this.setTexture2D=H,this.setTexture2DArray=F,this.setTexture3D=V,this.setTextureCube=N,this.rebindTextures=Nt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Kt}function ov(n,t){function e(i,s=Ti){let r,o=ee.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===oh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ah)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ef)return n.BYTE;if(i===nf)return n.SHORT;if(i===Hr)return n.UNSIGNED_SHORT;if(i===rh)return n.INT;if(i===ls)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===$r)return n.HALF_FLOAT;if(i===rf)return n.ALPHA;if(i===of)return n.RGB;if(i===Cn)return n.RGBA;if(i===af)return n.LUMINANCE;if(i===lf)return n.LUMINANCE_ALPHA;if(i===qs)return n.DEPTH_COMPONENT;if(i===Qs)return n.DEPTH_STENCIL;if(i===cf)return n.RED;if(i===lh)return n.RED_INTEGER;if(i===hf)return n.RG;if(i===ch)return n.RG_INTEGER;if(i===hh)return n.RGBA_INTEGER;if(i===Wo||i===Xo||i===qo||i===Yo)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kl||i===jl||i===Ql||i===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ec||i===nc||i===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ec||i===nc)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ic)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ac)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zo||i===_c||i===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zo)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uf||i===vc||i===Mc||i===bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Oc=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ai=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},av={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(av)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ai;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`,Bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Gn({vertexShader:lv,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new ra(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends Pi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=new Bc,g=e.getContextAttributes(),p=null,v=null,_=[],y=[],R=new qt,T=null,A=new De;A.viewport=new re;let C=new De;C.viewport=new re;let M=[A,C],b=new Oc,L=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=_[Y];return K===void 0&&(K=new kr,_[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=_[Y];return K===void 0&&(K=new kr,_[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=_[Y];return K===void 0&&(K=new kr,_[Y]=K),K.getHandSpace()};function P(Y){let K=y.indexOf(Y.inputSource);if(K===-1)return;let dt=_[K];dt!==void 0&&(dt.update(Y.inputSource,Y.frame,c||o),dt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let Y=0;Y<_.length;Y++){let K=y[Y];K!==null&&(y[Y]=null,_[Y].disconnect(K))}L=null,E=null,x.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,v=null,At.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let K={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ai(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let K=null,dt=null,ht=null;g.depth&&(ht=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=g.stencil?Qs:qs,dt=g.stencil?js:ls);let Rt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new ai(u.textureWidth,u.textureHeight,{format:Cn,type:oi,depthTexture:new oa(u.textureWidth,u.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(Y){for(let K=0;K<Y.removed.length;K++){let dt=Y.removed[K],ht=y.indexOf(dt);ht>=0&&(y[ht]=null,_[ht].disconnect(dt))}for(let K=0;K<Y.added.length;K++){let dt=Y.added[K],ht=y.indexOf(dt);if(ht===-1){for(let Ut=0;Ut<_.length;Ut++)if(Ut>=y.length){y.push(dt),ht=Ut;break}else if(y[Ut]===null){y[Ut]=dt,ht=Ut;break}if(ht===-1)break}let Rt=_[ht];Rt&&Rt.connect(dt)}}let F=new D,V=new D;function N(Y,K,dt){F.setFromMatrixPosition(K.matrixWorld),V.setFromMatrixPosition(dt.matrixWorld);let ht=F.distanceTo(V),Rt=K.projectionMatrix.elements,Ut=dt.projectionMatrix.elements,Nt=Rt[14]/(Rt[10]-1),he=Rt[14]/(Rt[10]+1),Yt=(Rt[9]+1)/Rt[5],_e=(Rt[9]-1)/Rt[5],z=(Rt[8]-1)/Rt[0],nn=(Ut[8]+1)/Ut[0],Zt=Nt*z,Kt=Nt*nn,Pt=ht/(-z+nn),fe=Pt*-z;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(fe),Y.translateZ(Pt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Rt[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Ct=Nt+Pt,I=he+Pt,S=Zt-fe,G=Kt+(ht-fe),j=Yt*he/I*Ct,et=_e*he/I*Ct;Y.projectionMatrix.makePerspective(S,G,j,et,Ct,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function q(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,dt=Y.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(dt=x.depthFar)),b.near=C.near=A.near=K,b.far=C.far=A.far=dt,(L!==b.near||E!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,E=b.far),A.layers.mask=Y.layers.mask|2,C.layers.mask=Y.layers.mask|4,b.layers.mask=A.layers.mask|C.layers.mask;let ht=Y.parent,Rt=b.cameras;q(b,ht);for(let Ut=0;Ut<Rt.length;Ut++)q(Rt[Ut],ht);Rt.length===2?N(b,A,C):b.projectionMatrix.copy(A.projectionMatrix),$(Y,b,ht)};function $(Y,K,dt){dt===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(dt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let st=null;function nt(Y,K){if(h=K.getViewerPose(c||o),m=K,h!==null){let dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let ht=!1;dt.length!==b.cameras.length&&(b.cameras.length=0,ht=!0);for(let Ut=0;Ut<dt.length;Ut++){let Nt=dt[Ut],he=null;if(f!==null)he=f.getViewport(Nt);else{let _e=d.getViewSubImage(u,Nt);he=_e.viewport,Ut===0&&(t.setRenderTargetTextures(v,_e.colorTexture,u.ignoreDepthValues?void 0:_e.depthStencilTexture),t.setRenderTarget(v))}let Yt=M[Ut];Yt===void 0&&(Yt=new De,Yt.layers.enable(Ut),Yt.viewport=new re,M[Ut]=Yt),Yt.matrix.fromArray(Nt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Nt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(he.x,he.y,he.width,he.height),Ut===0&&(b.matrix.copy(Yt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ht===!0&&b.cameras.push(Yt)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let Ut=d.getDepthInformation(dt[0]);Ut&&Ut.isValid&&Ut.texture&&x.init(t,Ut,s.renderState)}}for(let dt=0;dt<_.length;dt++){let ht=y[dt],Rt=_[dt];ht!==null&&Rt!==void 0&&Rt.update(ht,K,c||o)}st&&st(Y,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}let At=new vf;At.setAnimationLoop(nt),this.setAnimationLoop=function(Y){st=Y},this.dispose=function(){}}},es=new Vn,hv=new le;function uv(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,yf(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===He&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===He&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,es.copy(y),es.x*=-1,es.y*=-1,es.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),g.envMapRotation.value.setFromMatrix4(hv.makeRotationFromEuler(es)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dv(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function c(v,_){let y=s[v.id];y===void 0&&(m(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",g));let R=_.program;i.updateUBOMapping(v,R);let T=t.render.frame;r[v.id]!==T&&(u(v),r[v.id]=T)}function h(v){let _=d();v.__bindingPointIndex=_;let y=n.createBuffer(),R=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let _=s[v.id],y=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let T=0,A=y.length;T<A;T++){let C=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,b=C.length;M<b;M++){let L=C[M];if(f(L,T,M,R)===!0){let E=L.__offset,P=Array.isArray(L.value)?L.value:[L.value],U=0;for(let H=0;H<P.length;H++){let F=P[H],V=x(F);typeof F=="number"||typeof F=="boolean"?(L.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,E+U,L.__data)):F.isMatrix3?(L.__data[0]=F.elements[0],L.__data[1]=F.elements[1],L.__data[2]=F.elements[2],L.__data[3]=0,L.__data[4]=F.elements[3],L.__data[5]=F.elements[4],L.__data[6]=F.elements[5],L.__data[7]=0,L.__data[8]=F.elements[6],L.__data[9]=F.elements[7],L.__data[10]=F.elements[8],L.__data[11]=0):(F.toArray(L.__data,U),U+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,E,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,_,y,R){let T=v.value,A=_+"_"+y;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{let C=R[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return R[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function m(v){let _=v.uniforms,y=0,R=16;for(let A=0,C=_.length;A<C;A++){let M=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,L=M.length;b<L;b++){let E=M[b],P=Array.isArray(E.value)?E.value:[E.value];for(let U=0,H=P.length;U<H;U++){let F=P[U],V=x(F),N=y%R,q=N%V.boundary,$=N+q;y+=q,$!==0&&R-$<V.storage&&(y+=R-$),E.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=y,y+=V.storage}}}let T=y%R;return T>0&&(y+=R-T),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var aa=class{constructor(t={}){let{canvas:e=gg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=Ci,this.toneMappingExposure=1;let y=this,R=!1,T=0,A=0,C=null,M=-1,b=null,L=new re,E=new re,P=null,U=new Xt(0),H=0,F=e.width,V=e.height,N=1,q=null,$=null,st=new re(0,0,F,V),nt=new re(0,0,F,V),At=!1,Y=new us,K=!1,dt=!1,ht=new le,Rt=new le,Ut=new D,Nt=new re,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function _e(){return C===null?N:1}let z=i;function nn(w,B){return e.getContext(w,B)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nh}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),z===null){let B="webgl2";if(z=nn(B,w),z===null)throw nn(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Zt,Kt,Pt,fe,Ct,I,S,G,j,et,J,wt,pt,_t,te,ot,yt,Lt,Ft,vt,jt,Gt,ue,O;function ft(){Zt=new R_(z),Zt.init(),Gt=new ov(z,Zt),Kt=new b_(z,Zt,t,Gt),Pt=new iv(z,Zt),Kt.reverseDepthBuffer&&u&&Pt.buffers.depth.setReversed(!0),fe=new P_(z),Ct=new Wy,I=new rv(z,Zt,Pt,Ct,Kt,Gt,fe),S=new E_(y),G=new A_(y),j=new Bg(z),ue=new v_(z,j),et=new C_(z,j,fe,ue),J=new D_(z,et,j,fe),Ft=new L_(z,Kt,I),ot=new S_(Ct),wt=new Gy(y,S,G,Zt,Kt,ue,ot),pt=new uv(y,Ct),_t=new qy,te=new jy(Zt),Lt=new y_(y,S,G,Pt,J,f,l),yt=new ev(y,J,Kt),O=new dv(z,fe,Kt,Pt),vt=new M_(z,Zt,fe),jt=new I_(z,Zt,fe),fe.programs=wt.programs,y.capabilities=Kt,y.extensions=Zt,y.properties=Ct,y.renderLists=_t,y.shadowMap=yt,y.state=Pt,y.info=fe}ft();let Z=new zc(y,z);this.xr=Z,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=Zt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Zt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(w){w!==void 0&&(N=w,this.setSize(F,V,!1))},this.getSize=function(w){return w.set(F,V)},this.setSize=function(w,B,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=w,V=B,e.width=Math.floor(w*N),e.height=Math.floor(B*N),W===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(F*N,V*N).floor()},this.setDrawingBufferSize=function(w,B,W){F=w,V=B,N=W,e.width=Math.floor(w*W),e.height=Math.floor(B*W),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(st)},this.setViewport=function(w,B,W,X){w.isVector4?st.set(w.x,w.y,w.z,w.w):st.set(w,B,W,X),Pt.viewport(L.copy(st).multiplyScalar(N).round())},this.getScissor=function(w){return w.copy(nt)},this.setScissor=function(w,B,W,X){w.isVector4?nt.set(w.x,w.y,w.z,w.w):nt.set(w,B,W,X),Pt.scissor(E.copy(nt).multiplyScalar(N).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(w){Pt.setScissorTest(At=w)},this.setOpaqueSort=function(w){q=w},this.setTransparentSort=function(w){$=w},this.getClearColor=function(w){return w.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(w=!0,B=!0,W=!0){let X=0;if(w){let k=!1;if(C!==null){let lt=C.texture.format;k=lt===hh||lt===ch||lt===lh}if(k){let lt=C.texture.type,gt=lt===oi||lt===ls||lt===Hr||lt===js||lt===oh||lt===ah,bt=Lt.getClearColor(),St=Lt.getClearAlpha(),Ot=bt.r,Ht=bt.g,Et=bt.b;gt?(m[0]=Ot,m[1]=Ht,m[2]=Et,m[3]=St,z.clearBufferuiv(z.COLOR,0,m)):(x[0]=Ot,x[1]=Ht,x[2]=Et,x[3]=St,z.clearBufferiv(z.COLOR,0,x))}else X|=z.COLOR_BUFFER_BIT}B&&(X|=z.DEPTH_BUFFER_BIT),W&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),_t.dispose(),te.dispose(),Ct.dispose(),S.dispose(),G.dispose(),J.dispose(),ue.dispose(),O.dispose(),wt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Lu),Z.removeEventListener("sessionend",Du),$i.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let w=fe.autoReset,B=yt.enabled,W=yt.autoUpdate,X=yt.needsUpdate,k=yt.type;ft(),fe.autoReset=w,yt.enabled=B,yt.autoUpdate=W,yt.needsUpdate=X,yt.type=k}function mt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function kt(w){let B=w.target;B.removeEventListener("dispose",kt),be(B)}function be(w){Oe(w),Ct.remove(w)}function Oe(w){let B=Ct.get(w).programs;B!==void 0&&(B.forEach(function(W){wt.releaseProgram(W)}),w.isShaderMaterial&&wt.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,W,X,k,lt){B===null&&(B=he);let gt=k.isMesh&&k.matrixWorld.determinant()<0,bt=dm(w,B,W,X,k);Pt.setMaterial(X,gt);let St=W.index,Ot=1;if(X.wireframe===!0){if(St=et.getWireframeAttribute(W),St===void 0)return;Ot=2}let Ht=W.drawRange,Et=W.attributes.position,ne=Ht.start*Ot,de=(Ht.start+Ht.count)*Ot;lt!==null&&(ne=Math.max(ne,lt.start*Ot),de=Math.min(de,(lt.start+lt.count)*Ot)),St!==null?(ne=Math.max(ne,0),de=Math.min(de,St.count)):Et!=null&&(ne=Math.max(ne,0),de=Math.min(de,Et.count));let pe=de-ne;if(pe<0||pe===1/0)return;ue.setup(k,X,bt,W,St);let sn,ie=vt;if(St!==null&&(sn=j.get(St),ie=jt,ie.setIndex(sn)),k.isMesh)X.wireframe===!0?(Pt.setLineWidth(X.wireframeLinewidth*_e()),ie.setMode(z.LINES)):ie.setMode(z.TRIANGLES);else if(k.isLine){let Tt=X.linewidth;Tt===void 0&&(Tt=1),Pt.setLineWidth(Tt*_e()),k.isLineSegments?ie.setMode(z.LINES):k.isLineLoop?ie.setMode(z.LINE_LOOP):ie.setMode(z.LINE_STRIP)}else k.isPoints?ie.setMode(z.POINTS):k.isSprite&&ie.setMode(z.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ie.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))ie.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Tt=k._multiDrawStarts,Jn=k._multiDrawCounts,se=k._multiDrawCount,wn=St?j.get(St).bytesPerElement:1,As=Ct.get(X).currentProgram.getUniforms();for(let cn=0;cn<se;cn++)As.setValue(z,"_gl_DrawID",cn),ie.render(Tt[cn]/wn,Jn[cn])}else if(k.isInstancedMesh)ie.renderInstances(ne,pe,k.count);else if(W.isInstancedBufferGeometry){let Tt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Jn=Math.min(W.instanceCount,Tt);ie.renderInstances(ne,pe,Jn)}else ie.render(ne,pe)};function ae(w,B,W){w.transparent===!0&&w.side===ke&&w.forceSinglePass===!1?(w.side=He,w.needsUpdate=!0,xo(w,B,W),w.side=Ii,w.needsUpdate=!0,xo(w,B,W),w.side=ke):xo(w,B,W)}this.compile=function(w,B,W=null){W===null&&(W=w),p=te.get(W),p.init(B),_.push(p),W.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==W&&w.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let X=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let lt=k.material;if(lt)if(Array.isArray(lt))for(let gt=0;gt<lt.length;gt++){let bt=lt[gt];ae(bt,W,k),X.add(bt)}else ae(lt,W,k),X.add(lt)}),_.pop(),p=null,X},this.compileAsync=function(w,B,W=null){let X=this.compile(w,B,W);return new Promise(k=>{function lt(){if(X.forEach(function(gt){Ct.get(gt).currentProgram.isReady()&&X.delete(gt)}),X.size===0){k(w);return}setTimeout(lt,10)}Zt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let En=null;function $n(w){En&&En(w)}function Lu(){$i.stop()}function Du(){$i.start()}let $i=new vf;$i.setAnimationLoop($n),typeof self!="undefined"&&$i.setContext(self),this.setAnimationLoop=function(w){En=w,Z.setAnimationLoop(w),w===null?$i.stop():$i.start()},Z.addEventListener("sessionstart",Lu),Z.addEventListener("sessionend",Du),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,B,C),p=te.get(w,_.length),p.init(B),_.push(p),Rt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(Rt),dt=this.localClippingEnabled,K=ot.init(this.clippingPlanes,dt),g=_t.get(w,v.length),g.init(),v.push(g),Z.enabled===!0&&Z.isPresenting===!0){let lt=y.xr.getDepthSensingMesh();lt!==null&&ol(lt,B,-1/0,y.sortObjects)}ol(w,B,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(q,$),Yt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Yt&&Lt.addToRenderList(g,w),this.info.render.frame++,K===!0&&ot.beginShadows();let W=p.state.shadowsArray;yt.render(W,w,B),K===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,k=g.transmissive;if(p.setupLights(),B.isArrayCamera){let lt=B.cameras;if(k.length>0)for(let gt=0,bt=lt.length;gt<bt;gt++){let St=lt[gt];Nu(X,k,w,St)}Yt&&Lt.render(w);for(let gt=0,bt=lt.length;gt<bt;gt++){let St=lt[gt];Uu(g,w,St,St.viewport)}}else k.length>0&&Nu(X,k,w,B),Yt&&Lt.render(w),Uu(g,w,B);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(y,w,B),ue.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],K===!0&&ot.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function ol(w,B,W,X){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){X&&Nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Rt);let gt=J.update(w),bt=w.material;bt.visible&&g.push(w,gt,bt,W,Nt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){let gt=J.update(w),bt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Nt.copy(w.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Nt.copy(gt.boundingSphere.center)),Nt.applyMatrix4(w.matrixWorld).applyMatrix4(Rt)),Array.isArray(bt)){let St=gt.groups;for(let Ot=0,Ht=St.length;Ot<Ht;Ot++){let Et=St[Ot],ne=bt[Et.materialIndex];ne&&ne.visible&&g.push(w,gt,ne,W,Nt.z,Et)}}else bt.visible&&g.push(w,gt,bt,W,Nt.z,null)}}let lt=w.children;for(let gt=0,bt=lt.length;gt<bt;gt++)ol(lt[gt],B,W,X)}function Uu(w,B,W,X){let k=w.opaque,lt=w.transmissive,gt=w.transparent;p.setupLightsView(W),K===!0&&ot.setGlobalState(y.clippingPlanes,W),X&&Pt.viewport(L.copy(X)),k.length>0&&go(k,B,W),lt.length>0&&go(lt,B,W),gt.length>0&&go(gt,B,W),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Nu(w,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new ai(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?$r:oi,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let lt=p.state.transmissionRenderTarget[X.id],gt=X.viewport||L;lt.setSize(gt.z,gt.w);let bt=y.getRenderTarget();y.setRenderTarget(lt),y.getClearColor(U),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),Yt&&Lt.render(W);let St=y.toneMapping;y.toneMapping=Ci;let Ot=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),K===!0&&ot.setGlobalState(y.clippingPlanes,X),go(w,W,X),I.updateMultisampleRenderTarget(lt),I.updateRenderTargetMipmap(lt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Et=0,ne=B.length;Et<ne;Et++){let de=B[Et],pe=de.object,sn=de.geometry,ie=de.material,Tt=de.group;if(ie.side===ke&&pe.layers.test(X.layers)){let Jn=ie.side;ie.side=He,ie.needsUpdate=!0,Fu(pe,W,X,sn,ie,Tt),ie.side=Jn,ie.needsUpdate=!0,Ht=!0}}Ht===!0&&(I.updateMultisampleRenderTarget(lt),I.updateRenderTargetMipmap(lt))}y.setRenderTarget(bt),y.setClearColor(U,H),Ot!==void 0&&(X.viewport=Ot),y.toneMapping=St}function go(w,B,W){let X=B.isScene===!0?B.overrideMaterial:null;for(let k=0,lt=w.length;k<lt;k++){let gt=w[k],bt=gt.object,St=gt.geometry,Ot=X===null?gt.material:X,Ht=gt.group;bt.layers.test(W.layers)&&Fu(bt,B,W,St,Ot,Ht)}}function Fu(w,B,W,X,k,lt){w.onBeforeRender(y,B,W,X,k,lt),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(y,B,W,X,w,lt),k.transparent===!0&&k.side===ke&&k.forceSinglePass===!1?(k.side=He,k.needsUpdate=!0,y.renderBufferDirect(W,B,X,k,w,lt),k.side=Ii,k.needsUpdate=!0,y.renderBufferDirect(W,B,X,k,w,lt),k.side=ke):y.renderBufferDirect(W,B,X,k,w,lt),w.onAfterRender(y,B,W,X,k,lt)}function xo(w,B,W){B.isScene!==!0&&(B=he);let X=Ct.get(w),k=p.state.lights,lt=p.state.shadowsArray,gt=k.state.version,bt=wt.getParameters(w,k.state,lt,B,W),St=wt.getProgramCacheKey(bt),Ot=X.programs;X.environment=w.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(w.isMeshStandardMaterial?G:S).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ot===void 0&&(w.addEventListener("dispose",kt),Ot=new Map,X.programs=Ot);let Ht=Ot.get(St);if(Ht!==void 0){if(X.currentProgram===Ht&&X.lightsStateVersion===gt)return Bu(w,bt),Ht}else bt.uniforms=wt.getUniforms(w),w.onBeforeCompile(bt,y),Ht=wt.acquireProgram(bt,St),Ot.set(St,Ht),X.uniforms=bt.uniforms;let Et=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Et.clippingPlanes=ot.uniform),Bu(w,bt),X.needsLights=pm(w),X.lightsStateVersion=gt,X.needsLights&&(Et.ambientLightColor.value=k.state.ambient,Et.lightProbe.value=k.state.probe,Et.directionalLights.value=k.state.directional,Et.directionalLightShadows.value=k.state.directionalShadow,Et.spotLights.value=k.state.spot,Et.spotLightShadows.value=k.state.spotShadow,Et.rectAreaLights.value=k.state.rectArea,Et.ltc_1.value=k.state.rectAreaLTC1,Et.ltc_2.value=k.state.rectAreaLTC2,Et.pointLights.value=k.state.point,Et.pointLightShadows.value=k.state.pointShadow,Et.hemisphereLights.value=k.state.hemi,Et.directionalShadowMap.value=k.state.directionalShadowMap,Et.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Et.spotShadowMap.value=k.state.spotShadowMap,Et.spotLightMatrix.value=k.state.spotLightMatrix,Et.spotLightMap.value=k.state.spotLightMap,Et.pointShadowMap.value=k.state.pointShadowMap,Et.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Ht,X.uniformsList=null,Ht}function Ou(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Zs.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Bu(w,B){let W=Ct.get(w);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function dm(w,B,W,X,k){B.isScene!==!0&&(B=he),I.resetTextureUnits();let lt=B.fog,gt=X.isMeshStandardMaterial?B.environment:null,bt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:or,St=(X.isMeshStandardMaterial?G:S).get(X.envMap||gt),Ot=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ht=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Et=!!W.morphAttributes.position,ne=!!W.morphAttributes.normal,de=!!W.morphAttributes.color,pe=Ci;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(pe=y.toneMapping);let sn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ie=sn!==void 0?sn.length:0,Tt=Ct.get(X),Jn=p.state.lights;if(K===!0&&(dt===!0||w!==b)){let mn=w===b&&X.id===M;ot.setState(X,w,mn)}let se=!1;X.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==Jn.state.version||Tt.outputColorSpace!==bt||k.isBatchedMesh&&Tt.batching===!1||!k.isBatchedMesh&&Tt.batching===!0||k.isBatchedMesh&&Tt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Tt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Tt.instancing===!1||!k.isInstancedMesh&&Tt.instancing===!0||k.isSkinnedMesh&&Tt.skinning===!1||!k.isSkinnedMesh&&Tt.skinning===!0||k.isInstancedMesh&&Tt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Tt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Tt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Tt.instancingMorph===!1&&k.morphTexture!==null||Tt.envMap!==St||X.fog===!0&&Tt.fog!==lt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==ot.numPlanes||Tt.numIntersection!==ot.numIntersection)||Tt.vertexAlphas!==Ot||Tt.vertexTangents!==Ht||Tt.morphTargets!==Et||Tt.morphNormals!==ne||Tt.morphColors!==de||Tt.toneMapping!==pe||Tt.morphTargetsCount!==ie)&&(se=!0):(se=!0,Tt.__version=X.version);let wn=Tt.currentProgram;se===!0&&(wn=xo(X,B,k));let As=!1,cn=!1,Rr=!1,me=wn.getUniforms(),zn=Tt.uniforms;if(Pt.useProgram(wn.program)&&(As=!0,cn=!0,Rr=!0),X.id!==M&&(M=X.id,cn=!0),As||b!==w){Pt.buffers.depth.getReversed()?(ht.copy(w.projectionMatrix),_g(ht),yg(ht),me.setValue(z,"projectionMatrix",ht)):me.setValue(z,"projectionMatrix",w.projectionMatrix),me.setValue(z,"viewMatrix",w.matrixWorldInverse);let _i=me.map.cameraPosition;_i!==void 0&&_i.setValue(z,Ut.setFromMatrixPosition(w.matrixWorld)),Kt.logarithmicDepthBuffer&&me.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&me.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,cn=!0,Rr=!0)}if(k.isSkinnedMesh){me.setOptional(z,k,"bindMatrix"),me.setOptional(z,k,"bindMatrixInverse");let mn=k.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),me.setValue(z,"boneTexture",mn.boneTexture,I))}k.isBatchedMesh&&(me.setOptional(z,k,"batchingTexture"),me.setValue(z,"batchingTexture",k._matricesTexture,I),me.setOptional(z,k,"batchingIdTexture"),me.setValue(z,"batchingIdTexture",k._indirectTexture,I),me.setOptional(z,k,"batchingColorTexture"),k._colorsTexture!==null&&me.setValue(z,"batchingColorTexture",k._colorsTexture,I));let Cr=W.morphAttributes;if((Cr.position!==void 0||Cr.normal!==void 0||Cr.color!==void 0)&&Ft.update(k,W,wn),(cn||Tt.receiveShadow!==k.receiveShadow)&&(Tt.receiveShadow=k.receiveShadow,me.setValue(z,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(zn.envMap.value=St,zn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(zn.envMapIntensity.value=B.environmentIntensity),cn&&(me.setValue(z,"toneMappingExposure",y.toneMappingExposure),Tt.needsLights&&fm(zn,Rr),lt&&X.fog===!0&&pt.refreshFogUniforms(zn,lt),pt.refreshMaterialUniforms(zn,X,N,V,p.state.transmissionRenderTarget[w.id]),Zs.upload(z,Ou(Tt),zn,I)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Zs.upload(z,Ou(Tt),zn,I),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&me.setValue(z,"center",k.center),me.setValue(z,"modelViewMatrix",k.modelViewMatrix),me.setValue(z,"normalMatrix",k.normalMatrix),me.setValue(z,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let mn=X.uniformsGroups;for(let _i=0,yi=mn.length;_i<yi;_i++){let zu=mn[_i];O.update(zu,wn),O.bind(zu,wn)}}return wn}function fm(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function pm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,B,W){Ct.get(w.texture).__webglTexture=B,Ct.get(w.depthTexture).__webglTexture=W;let X=Ct.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){let W=Ct.get(w);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,W=0){C=w,T=B,A=W;let X=!0,k=null,lt=!1,gt=!1;if(w){let St=Ct.get(w);if(St.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(z.FRAMEBUFFER,null),X=!1;else if(St.__webglFramebuffer===void 0)I.setupRenderTarget(w);else if(St.__hasExternalTextures)I.rebindTextures(w,Ct.get(w.texture).__webglTexture,Ct.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Et=w.depthTexture;if(St.__boundDepthTexture!==Et){if(Et!==null&&Ct.has(Et)&&(w.width!==Et.image.width||w.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(w)}}let Ot=w.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(gt=!0);let Ht=Ct.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ht[B])?k=Ht[B][W]:k=Ht[B],lt=!0):w.samples>0&&I.useMultisampledRTT(w)===!1?k=Ct.get(w).__webglMultisampledFramebuffer:Array.isArray(Ht)?k=Ht[W]:k=Ht,L.copy(w.viewport),E.copy(w.scissor),P=w.scissorTest}else L.copy(st).multiplyScalar(N).floor(),E.copy(nt).multiplyScalar(N).floor(),P=At;if(Pt.bindFramebuffer(z.FRAMEBUFFER,k)&&X&&Pt.drawBuffers(w,k),Pt.viewport(L),Pt.scissor(E),Pt.setScissorTest(P),lt){let St=Ct.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,St.__webglTexture,W)}else if(gt){let St=Ct.get(w.texture),Ot=B||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.__webglTexture,W||0,Ot)}M=-1},this.readRenderTargetPixels=function(w,B,W,X,k,lt,gt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt){Pt.bindFramebuffer(z.FRAMEBUFFER,bt);try{let St=w.texture,Ot=St.format,Ht=St.type;if(!Kt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-X&&W>=0&&W<=w.height-k&&z.readPixels(B,W,X,k,Gt.convert(Ot),Gt.convert(Ht),lt)}finally{let St=C!==null?Ct.get(C).__webglFramebuffer:null;Pt.bindFramebuffer(z.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(w,B,W,X,k,lt,gt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt){let St=w.texture,Ot=St.format,Ht=St.type;if(!Kt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-X&&W>=0&&W<=w.height-k){Pt.bindFramebuffer(z.FRAMEBUFFER,bt);let Et=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Et),z.bufferData(z.PIXEL_PACK_BUFFER,lt.byteLength,z.STREAM_READ),z.readPixels(B,W,X,k,Gt.convert(Ot),Gt.convert(Ht),0);let ne=C!==null?Ct.get(C).__webglFramebuffer:null;Pt.bindFramebuffer(z.FRAMEBUFFER,ne);let de=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await xg(z,de,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Et),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,lt),z.deleteBuffer(Et),z.deleteSync(de),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,W=0){w.isTexture!==!0&&(Fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);let X=Math.pow(2,-W),k=Math.floor(w.image.width*X),lt=Math.floor(w.image.height*X),gt=B!==null?B.x:0,bt=B!==null?B.y:0;I.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,W,0,0,gt,bt,k,lt),Pt.unbindTexture()},this.copyTextureToTexture=function(w,B,W=null,X=null,k=0){w.isTexture!==!0&&(Fr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],B=arguments[2],k=arguments[3]||0,W=null);let lt,gt,bt,St,Ot,Ht,Et,ne,de,pe=w.isCompressedTexture?w.mipmaps[k]:w.image;W!==null?(lt=W.max.x-W.min.x,gt=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,St=W.min.x,Ot=W.min.y,Ht=W.isBox3?W.min.z:0):(lt=pe.width,gt=pe.height,bt=pe.depth||1,St=0,Ot=0,Ht=0),X!==null?(Et=X.x,ne=X.y,de=X.z):(Et=0,ne=0,de=0);let sn=Gt.convert(B.format),ie=Gt.convert(B.type),Tt;B.isData3DTexture?(I.setTexture3D(B,0),Tt=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(I.setTexture2DArray(B,0),Tt=z.TEXTURE_2D_ARRAY):(I.setTexture2D(B,0),Tt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let Jn=z.getParameter(z.UNPACK_ROW_LENGTH),se=z.getParameter(z.UNPACK_IMAGE_HEIGHT),wn=z.getParameter(z.UNPACK_SKIP_PIXELS),As=z.getParameter(z.UNPACK_SKIP_ROWS),cn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,pe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,St),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ot),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ht);let Rr=w.isDataArrayTexture||w.isData3DTexture,me=B.isDataArrayTexture||B.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let zn=Ct.get(w),Cr=Ct.get(B),mn=Ct.get(zn.__renderTarget),_i=Ct.get(Cr.__renderTarget);Pt.bindFramebuffer(z.READ_FRAMEBUFFER,mn.__webglFramebuffer),Pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,_i.__webglFramebuffer);for(let yi=0;yi<bt;yi++)Rr&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ct.get(w).__webglTexture,k,Ht+yi),w.isDepthTexture?(me&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ct.get(B).__webglTexture,k,de+yi),z.blitFramebuffer(St,Ot,lt,gt,Et,ne,lt,gt,z.DEPTH_BUFFER_BIT,z.NEAREST)):me?z.copyTexSubImage3D(Tt,k,Et,ne,de+yi,St,Ot,lt,gt):z.copyTexSubImage2D(Tt,k,Et,ne,de+yi,St,Ot,lt,gt);Pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else me?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Tt,k,Et,ne,de,lt,gt,bt,sn,ie,pe.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Tt,k,Et,ne,de,lt,gt,bt,sn,pe.data):z.texSubImage3D(Tt,k,Et,ne,de,lt,gt,bt,sn,ie,pe):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,k,Et,ne,lt,gt,sn,ie,pe.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,k,Et,ne,pe.width,pe.height,sn,pe.data):z.texSubImage2D(z.TEXTURE_2D,k,Et,ne,lt,gt,sn,ie,pe);z.pixelStorei(z.UNPACK_ROW_LENGTH,Jn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,se),z.pixelStorei(z.UNPACK_SKIP_PIXELS,wn),z.pixelStorei(z.UNPACK_SKIP_ROWS,As),z.pixelStorei(z.UNPACK_SKIP_IMAGES,cn),k===0&&B.generateMipmaps&&z.generateMipmap(Tt),Pt.unbindTexture()},this.copyTextureToTexture3D=function(w,B,W=null,X=null,k=0){return w.isTexture!==!0&&(Fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,w=arguments[2],B=arguments[3],k=arguments[4]||0),Fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,W,X,k)},this.initRenderTarget=function(w){Ct.get(w).__webglFramebuffer===void 0&&I.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?I.setTextureCube(w,0):w.isData3DTexture?I.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?I.setTexture2DArray(w,0):I.setTexture2D(w,0),Pt.unbindTexture()},this.resetState=function(){T=0,A=0,C=null,Pt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var sr=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Di=class extends Li{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},la=new D,ca=new D,kd=new le,Ur=new cs,zo=new tr,Nl=new D,Hd=new D,kc=class extends Ve{constructor(t=new Re,e=new Di){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)la.fromBufferAttribute(e,s-1),ca.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=la.distanceTo(ca);t.setAttribute("lineDistance",new Ke(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,t.ray.intersectsSphere(zo)===!1)return;kd.copy(s).invert(),Ur.copy(t.ray).applyMatrix4(kd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=h.getX(x),v=h.getX(x+1),_=ko(this,t,Ur,l,p,v);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=ko(this,t,Ur,l,x,g);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=ko(this,t,Ur,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=ko(this,t,Ur,l,m-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ko(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(la.fromBufferAttribute(o,s),ca.fromBufferAttribute(o,r),e.distanceSqToSegment(la,ca,Nl,Hd)>i)return;Nl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Nl);if(!(l<t.near||l>t.far))return{distance:l,point:Hd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Vd=new D,Gd=new D,Wr=class extends kc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Vd.fromBufferAttribute(e,s),Gd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Vd.distanceTo(Gd);t.setAttribute("lineDistance",new Ke(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fv={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=wf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(i&&(r=_v(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let m=e;m<s;m+=e)d=n[m],u=n[m+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Xr(r,o,e,a,l,f,0),o}};function wf(n,t,e,i,s){let r,o;if(s===Cv(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Wd(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Wd(r,n[r],n[r+1],o);return o&&_a(o,o.next)&&(Yr(o),o=o.next),o}function ds(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(_a(e,e.next)||ye(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Xr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Sv(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?mv(n,i,s,r):pv(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Yr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=gv(ds(n),t,e),Xr(n,t,e,i,s,r,2)):o===2&&xv(n,t,e,i,s,r):Xr(ds(n),t,e,i,s,r,1);break}}}function pv(n){let t=n.prev,e=n,i=n.next;if(ye(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Ws(s,a,r,l,o,c,m.x,m.y)&&ye(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function mv(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<d?h<u?h:u:d<u?d:u,x=a>l?a>c?a:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,p=Hc(f,m,t,e,i),v=Hc(x,g,t,e,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=p&&y&&y.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ws(a,h,l,d,c,u,_.x,_.y)&&ye(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Ws(a,h,l,d,c,u,y.x,y.y)&&ye(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ws(a,h,l,d,c,u,_.x,_.y)&&ye(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Ws(a,h,l,d,c,u,y.x,y.y)&&ye(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function gv(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!_a(s,r)&&Tf(s,i,i.next,r)&&qr(s,r)&&qr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Yr(i),Yr(i.next),i=n=r),i=i.next}while(i!==n);return ds(i)}function xv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Tv(o,a)){let l=Af(o,a);o=ds(o,o.next),l=ds(l,l.next),Xr(o,t,e,i,s,r,0),Xr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function _v(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=wf(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(wv(c));for(s.sort(yv),r=0;r<s.length;r++)e=vv(s[r],e);return e}function yv(n,t){return n.x-t.x}function vv(n,t){let e=Mv(n,t);if(!e)return t;let i=Af(e,n);return ds(i,i.next),ds(e,e.next)}function Mv(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ws(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),qr(e,n)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&bv(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function bv(n,t){return ye(n.prev,n,t.prev)<0&&ye(t.next,n,n.next)<0}function Sv(n,t,e,i){let s=n;do s.z===0&&(s.z=Hc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ev(s)}function Ev(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Hc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function wv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ws(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Tv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Av(n,t)&&(qr(n,t)&&qr(t,n)&&Rv(n,t)&&(ye(n.prev,n,t.prev)||ye(n,t.prev,t))||_a(n,t)&&ye(n.prev,n,n.next)>0&&ye(t.prev,t,t.next)>0)}function ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function _a(n,t){return n.x===t.x&&n.y===t.y}function Tf(n,t,e,i){let s=Vo(ye(n,t,e)),r=Vo(ye(n,t,i)),o=Vo(ye(e,i,n)),a=Vo(ye(e,i,t));return!!(s!==r&&o!==a||s===0&&Ho(n,e,t)||r===0&&Ho(n,i,t)||o===0&&Ho(e,n,i)||a===0&&Ho(e,t,i))}function Ho(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Vo(n){return n>0?1:n<0?-1:0}function Av(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Tf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function qr(n,t){return ye(n.prev,n,n.next)<0?ye(n,t,n.next)>=0&&ye(n,n.prev,t)>=0:ye(n,t,n.prev)<0||ye(n,n.next,t)<0}function Rv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Af(n,t){let e=new Vc(n.i,n.x,n.y),i=new Vc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Wd(n,t,e,i){let s=new Vc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Yr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Wn=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Xd(t),qd(i,t);let o=t.length;e.forEach(Xd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,qd(i,e[l]);let a=fv.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Xd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function qd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ue=class extends Li{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=df,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Go(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Iv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var rr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gc=class extends rr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wu,endingEnd:Wu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xu:r=t,a=2*e-i;break;case qu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xu:o=t,l=2*i-e;break;case qu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,_=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+v*o[c+R]+_*o[l+R]+y*o[d+R];return r}},Wc=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Xc=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Go(e,this.TimeBufferType),this.values=Go(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Go(t.times,Array),values:Go(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $o:e=this.InterpolantFactoryMethodDiscrete;break;case Sc:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return Sc;case this.InterpolantFactoryMethodSmooth:return ll}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Iv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ll,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Sc;var fs=class extends Ln{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=$o;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends Ln{};qc.prototype.ValueTypeName="color";var Yc=class extends Ln{};Yc.prototype.ValueTypeName="number";var Zc=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ha=class extends Ln{InterpolantFactoryMethodLinear(t){return new Zc(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Ln{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=$o;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends Ln{};$c.prototype.ValueTypeName="vector";var Jc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Pv=new Jc,Kc=class{constructor(t){this.manager=t!==void 0?t:Pv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ua=class extends Zr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Fl=new le,Yd=new D,Zd=new D,da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Yd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yd),Zd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zd),e.updateMatrixWorld(),Fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $d=new le,Nr=new D,Ol=new D,jc=class extends da{constructor(){super(new De(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qt(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Nr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Nr),Ol.copy(i.position),Ol.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ol),i.updateMatrixWorld(),s.makeTranslation(-Nr.x,-Nr.y,-Nr.z),$d.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix($d)}},fa=class extends Zr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new jc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Qc=class extends da{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends Zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Qc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var fh="\\[\\]\\.:\\/",Lv=new RegExp("["+fh+"]","g"),ph="[^"+fh+"]",Dv="[^"+fh.replace("\\.","")+"]",Uv=/((?:WC+[\/:])*)/.source.replace("WC",ph),Nv=/(WCOD+)?/.source.replace("WCOD",Dv),Fv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),Ov=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),Bv=new RegExp("^"+Uv+Nv+Fv+Ov+"$"),zv=["material","materials","bones","map"],th=class{constructor(t,e,i){let s=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lv,"")}static parseTrackName(t){let e=Bv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);zv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=th;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bb=new Float32Array(1);var Jd=new le,ms=class{constructor(t,e,i=0,s=1/0){this.ray=new cs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jd),this}intersectObject(t,e=!0,i=[]){return eh(t,this,i,e),i.sort(Kd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)eh(t[s],this,i,e);return i.sort(Kd),i}};function Kd(n,t){return n.distance-t.distance}function eh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)eh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nh}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nh);var va=class extends sr{constructor(){super();let t=new hs;t.deleteAttribute("uv");let e=new Ue({side:He}),i=new Ue,s=new fa(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new $t(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new $t(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new $t(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new $t(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new $t(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new $t(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new $t(t,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let u=new $t(t,cr(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let f=new $t(t,cr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let m=new $t(t,cr(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let x=new $t(t,cr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let g=new $t(t,cr(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let p=new $t(t,cr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function cr(n){let t=new li;return t.color.setScalar(n),t}var mh=.001,Ui=(n,t)=>{let e=n.length||64;for(;e<t;)e*=2;let i=new n.constructor(e);return i.set(n),i},Ni=class{constructor(t=256){this.P=new Float32Array(t*3),this.N=new Float32Array(t*3),this.I=new Uint32Array(t*2),this.E=new Float32Array(t*3),this.nv=0,this.ni=0,this.ne=0,this.ranges=[],this.eranges=[]}reset(){return this.nv=this.ni=this.ne=0,this.ranges=[],this.eranges=[],this}get vcount(){return this.nv}begin(){return[this.ni,this.ne]}end(t,e){this.ni>t[0]&&this.ranges.push([t[0],this.ni,e]),this.ne>t[1]&&this.eranges.push([t[1]/3,this.ne/3,e])}vert(t,e){let i=this.nv*3;return i+3>this.P.length&&(this.P=Ui(this.P,i+3),this.N=Ui(this.N,i+3)),this.P[i]=t[0],this.P[i+1]=t[1],this.P[i+2]=t[2],this.N[i]=e[0],this.N[i+1]=e[1],this.N[i+2]=e[2],this.nv++}index(t,e,i){this.ni+3>this.I.length&&(this.I=Ui(this.I,this.ni+3)),this.I[this.ni++]=t,this.I[this.ni++]=e,this.I[this.ni++]=i}quad(t,e,i,s,r){let o=this.vert(t,r);this.vert(e,r),this.vert(i,r),this.vert(s,r),this.index(o,o+1,o+2),this.index(o,o+2,o+3)}tri(t,e,i,s){let r=this.vert(t,s);this.vert(e,s),this.vert(i,s),this.index(r,r+1,r+2)}line(t,e){let i=this.ne;i+6>this.E.length&&(this.E=Ui(this.E,i+6)),this.E[i]=t[0],this.E[i+1]=t[1],this.E[i+2]=t[2],this.E[i+3]=e[0],this.E[i+4]=e[1],this.E[i+5]=e[2],this.ne+=6}append(t,e,i,s,r){var p;let o=this.nv,a=this.ni,l=this.ne,c=t.nv*3;(o+t.nv)*3>this.P.length&&(this.P=Ui(this.P,(o+t.nv)*3),this.N=Ui(this.N,(o+t.nv)*3)),a+t.ni>this.I.length&&(this.I=Ui(this.I,a+t.ni)),l+t.ne>this.E.length&&(this.E=Ui(this.E,l+t.ne));let h=this.P,d=t.P,u=o*3;for(let v=0;v<c;v+=3)h[u++]=d[v]+e,h[u++]=d[v+1]+i,h[u++]=d[v+2]+s;this.N.set(t.N.subarray(0,c),o*3);let f=this.I,m=t.I;for(let v=0,_=a;v<t.ni;v++)f[_++]=m[v]+o;let x=this.E,g=t.E;u=l;for(let v=0;v<t.ne;v+=3)x[u++]=g[v]+e,x[u++]=g[v+1]+i,x[u++]=g[v+2]+s;this.nv+=t.nv,this.ni+=t.ni,this.ne+=t.ne;for(let v of t.ranges)this.ranges.push([v[0]+a,v[1]+a,r,((p=v[2])==null?void 0:p.op)||null]);for(let v of t.eranges)this.eranges.push([v[0]+l/3,v[1]+l/3,r])}refine(t,e){e.reset();let i=this.P,s=this.N,r=this.I,o=t*t,a=(d,u)=>(d[0]-u[0])**2+(d[2]-u[2])**2,l=(d,u)=>[(d[0]+u[0])/2,(d[1]+u[1])/2,(d[2]+u[2])/2],c=(d,u,f,m,x)=>{let g=a(d,u)>o,p=a(u,f)>o,v=a(f,d)>o;if(x>9||!(g||p||v)){e.tri(d,u,f,m);return}if(x++,g&&p&&v){let _=l(d,u),y=l(u,f),R=l(f,d);c(d,_,R,m,x),c(_,u,y,m,x),c(R,y,f,m,x),c(_,y,R,m,x);return}if(g&&p){let _=l(d,u),y=l(u,f);c(_,u,y,m,x),c(d,_,y,m,x),c(d,y,f,m,x);return}if(p&&v){c(u,f,d,m,x-1);return}if(v&&g){c(f,d,u,m,x-1);return}if(g){let _=l(d,u);c(d,_,f,m,x),c(_,u,f,m,x);return}p?c(u,f,d,m,x-1):c(f,d,u,m,x-1)},h=d=>[i[d*3],i[d*3+1],i[d*3+2]];for(let d of this.ranges){let u=e.begin();for(let f=d[0];f<d[1];f+=3){let m=r[f];c(h(m),h(r[f+1]),h(r[f+2]),[s[m*3],s[m*3+1],s[m*3+2]],0)}e.end(u,d[2])}for(let d of this.eranges){let u=e.begin(),f=this.E;for(let m=d[0]*3;m<d[1]*3;m+=6){let x=[f[m],f[m+1],f[m+2]],g=[f[m+3],f[m+4],f[m+5]],p=Math.max(1,Math.ceil(Math.hypot(g[0]-x[0],g[2]-x[2])/t)),v=x;for(let _=1;_<=p;_++){let y=_/p,R=_===p?g:[x[0]+(g[0]-x[0])*y,x[1]+(g[1]-x[1])*y,x[2]+(g[2]-x[2])*y];e.line(v,R),v=R}}e.end(u,d[2])}return e}lift(t){let e=this.P,i=this.E;for(let s=0;s<this.nv*3;s+=3)e[s+1]+=t(e[s],e[s+2]);for(let s=0;s<this.ne;s+=3)i[s+1]+=t(i[s],i[s+2])}expandBox(t){let e=this.P;for(let i=0;i<this.nv*3;i+=3){let s=e[i],r=e[i+1],o=e[i+2];s<t.min.x&&(t.min.x=s),s>t.max.x&&(t.max.x=s),r<t.min.y&&(t.min.y=r),r>t.max.y&&(t.max.y=r),o<t.min.z&&(t.min.z=o),o>t.max.z&&(t.max.z=o)}return t}toGeometry(){if(!this.ni)return null;let t=new Re;t.setAttribute("position",new ve(this.P.slice(0,this.nv*3),3)),t.setAttribute("normal",new ve(this.N.slice(0,this.nv*3),3));let e=this.I.subarray(0,this.ni);return t.setIndex(new ve(this.nv>65535?e.slice():new Uint16Array(e),1)),t.computeBoundingSphere(),t.computeBoundingBox(),this.P=this.N=this.I=null,t}},Jt=(n,t,e)=>[n*mh,e*mh,-t*mh];function Rf(n,t,e,i,s=!0){let r=t.map(([a,l])=>Jt(a,l,e)),o=t.map(([a,l])=>Jt(a,l,i));for(let a=0;a<4;a++){let l=(a+1)%4,[c,h]=t[a],[d,u]=t[l],f=Math.hypot(d-c,u-h)||1,m=[(u-h)/f,0,(d-c)/f];n.quad(r[a],r[l],o[l],o[a],m)}if(n.quad(o[0],o[1],o[2],o[3],[0,1,0]),n.quad(r[3],r[2],r[1],r[0],[0,-1,0]),s)for(let a=0;a<4;a++){let l=(a+1)%4;n.line(r[a],r[l]),n.line(o[a],o[l]),n.line(r[a],o[a])}}function Cf(n,t,e,i,s,r,o,a=!0){e-t<1e-6||s-i<1e-6||o-r<1e-6||Rf(n,[[t,i],[e,i],[e,s],[t,s]],r,o,a)}function Ge(n,t,e,i,s,r,o=0,a=null,l=0,c=!0){let h=e[0]-t[0],d=e[1]-t[1],u=Math.hypot(h,d);if(u<1e-6||(a===null&&(a=u),a-o<1e-6||r-s<1e-6))return;let f=h/u,m=d/u,x=-m,g=f,p=(y,R)=>[t[0]+f*y+x*R,t[1]+m*y+g*R],v=l-i/2,_=l+i/2;Rf(n,[p(o,v),p(a,v),p(a,_),p(o,_)],s,r,c)}function If(n,t,e,i,s,r,o=!0){let a=e[0]-t[0],l=e[1]-t[1],c=Math.hypot(a,l);if(c<1e-6||i.length<3||Math.abs(r)<1e-6)return;let h=a/c,d=l/c,u=-d,f=h,m=(T,A,C)=>Jt(t[0]+h*T+u*A,t[1]+d*T+f*A,C),x=i.map(T=>new qt(T[0],T[1]));Wn.isClockWise(x)&&(x=x.reverse());let g=s,p=s+r,v=Math.sign(r),_=[u*v,0,-f*v],y=[-_[0],0,-_[2]],R=Wn.triangulateShape(x,[]);for(let[T,A,C]of R){let M=x[T],b=x[A],L=x[C];v>0?(n.tri(m(L.x,p,L.y),m(b.x,p,b.y),m(M.x,p,M.y),_),n.tri(m(M.x,g,M.y),m(b.x,g,b.y),m(L.x,g,L.y),y)):(n.tri(m(M.x,p,M.y),m(b.x,p,b.y),m(L.x,p,L.y),_),n.tri(m(L.x,g,L.y),m(b.x,g,b.y),m(M.x,g,M.y),y))}for(let T=0;T<x.length;T++){let A=x[T],C=x[(T+1)%x.length],M=C.x-A.x,b=C.y-A.y,L=Math.hypot(M,b)||1,E=b/L,P=-M/L,U=[h*E,P,-d*E];v>0?n.quad(m(A.x,p,A.y),m(C.x,p,C.y),m(C.x,g,C.y),m(A.x,g,A.y),U):n.quad(m(A.x,g,A.y),m(C.x,g,C.y),m(C.x,p,C.y),m(A.x,p,A.y),U),o&&n.line(m(A.x,p,A.y),m(C.x,p,C.y))}}function Pf(n,t,e,i,s,r=!0){if(t.length<3||s-i<1e-6)return;let o=t.map(d=>new qt(d[0],d[1]));Wn.isClockWise(o)&&(o=o.reverse());let a=(e||[]).filter(d=>d.length>=3).map(d=>{let u=d.map(f=>new qt(f[0],f[1]));return Wn.isClockWise(u)||(u=u.reverse()),u}),l=Wn.triangulateShape(o,a),c=o.concat(...a);for(let[d,u,f]of l){let m=c[d],x=c[u],g=c[f];n.tri(Jt(m.x,m.y,s),Jt(x.x,x.y,s),Jt(g.x,g.y,s),[0,1,0]),n.tri(Jt(g.x,g.y,i),Jt(x.x,x.y,i),Jt(m.x,m.y,i),[0,-1,0])}let h=d=>{for(let u=0;u<d.length;u++){let f=d[u],m=d[(u+1)%d.length],x=Math.hypot(m.x-f.x,m.y-f.y)||1,g=[(m.y-f.y)/x,0,(m.x-f.x)/x];if(n.quad(Jt(f.x,f.y,i),Jt(m.x,m.y,i),Jt(m.x,m.y,s),Jt(f.x,f.y,s),g),r){n.line(Jt(f.x,f.y,i),Jt(m.x,m.y,i)),n.line(Jt(f.x,f.y,s),Jt(m.x,m.y,s));let p=d[(u-1+d.length)%d.length],v=Math.atan2(f.y-p.y,f.x-p.x),_=Math.atan2(m.y-f.y,m.x-f.x),y=Math.abs(_-v);y>Math.PI&&(y=2*Math.PI-y),y>.35&&n.line(Jt(f.x,f.y,i),Jt(f.x,f.y,s))}}};h(o);for(let d of a)h(d)}function Lf(n,t,e,i,s,r,o=20,a=!0,l=i){let c=[],h=[],d=Math.hypot(r-s,i-l)||1,u=(r-s)/d,f=(i-l)/d;for(let m=0;m<o;m++){let x=m/o*Math.PI*2,g=Math.cos(x),p=Math.sin(x);c.push([t+i*g,e+i*p]),h.push([t+l*g,e+l*p])}for(let m=0;m<o;m++){let x=c[m],g=c[(m+1)%o],p=h[m],v=h[(m+1)%o],_=(m+.5)/o*Math.PI*2,y=[Math.cos(_)*u,f,-Math.sin(_)*u];n.quad(Jt(x[0],x[1],s),Jt(g[0],g[1],s),Jt(v[0],v[1],r),Jt(p[0],p[1],r),y),n.tri(Jt(t,e,r),Jt(p[0],p[1],r),Jt(v[0],v[1],r),[0,1,0]),n.tri(Jt(t,e,s),Jt(g[0],g[1],s),Jt(x[0],x[1],s),[0,-1,0]),a&&(n.line(Jt(p[0],p[1],r),Jt(v[0],v[1],r)),n.line(Jt(x[0],x[1],s),Jt(g[0],g[1],s)))}}function Df(n,t,e,i){let[s,r]=t.p,o=t.t||t.w||200,[a,l]=t.z,c=Math.hypot(r[0]-s[0],r[1]-s[1]),h=n.wall,d=(t.open||[]).slice().sort((m,x)=>m.o-x.o),u=0,f=h.begin();for(let m of d){let x=Math.max(0,m.o),g=Math.min(c,m.o+m.w),p=Math.max(0,m.s||0),v=Math.min(l-a,(m.s||0)+m.h);x>u&&Ge(h,s,r,o,a,l,u,x),p>0&&Ge(h,s,r,o,a,a+p,x,g),v<l-a&&Ge(h,s,r,o,a+v,l,x,g),u=Math.max(u,g)}u<c&&Ge(h,s,r,o,a,l,u,c),h.end(f,i);for(let m of d){let x=e[m.type]||{kind:"window"},g=x.kind||"window",p=x.style||"",v=Math.max(0,m.o),_=Math.min(c,m.o+m.w),y=a+(m.s||0),R=Math.min(l,y+m.h),T={...i,op:{type:m.type||"",note:x.note||"",kind:g,w:Math.round(m.w),h:Math.round(m.h)}},A=60,C=0,M=n.frame,b=M.begin();Ge(M,s,r,90,R-A,R,v,_,C,!0),Ge(M,s,r,90,y,R,v,v+A,C,!0),Ge(M,s,r,90,y,R,_-A,_,C,!0),g!=="door"&&Ge(M,s,r,90,y,y+A,v,_,C,!0),M.end(b,T);let L=v+A,E=_-A,P=g==="door"?y:y+A,U=R-A;if(!(E<=L||U<=P))if(g==="window"){let H=n.glass,F=H.begin();if(Ge(H,s,r,24,P,U,L,E,C,!1),H.end(F,T),m.w>1500){let V=(v+_)/2,N=M.begin();Ge(M,s,r,70,P,U,V-30,V+30,C,!0),M.end(N,T)}}else if(g==="louver"){let H=n.louver,F=H.begin(),V=Math.max(2,Math.round((U-P)/120));for(let N=0;N<V;N++){let q=P+(N+.5)*(U-P)/V;Ge(H,s,r,70,q-25,q+25,L,E,C,!1)}Ge(H,s,r,20,P,U,L,E,C-40,!1),H.end(F,T)}else{let H=p.includes("roll")||p.includes("shutter")||m.w>=2800,F=p.includes("glass"),V=H?n.rollup:F?n.glass:n.door,N=V.begin();if(Ge(V,s,r,50,P,U,L,E,C,!0),H){let q=Math.max(4,Math.round((U-P)/300));for(let $=1;$<q;$++){let st=P+$*(U-P)/q;V.line(...hr(s,r,L,E,C-26,st)),V.line(...hr(s,r,L,E,C+26,st))}}else if(m.w>1300){let q=(L+E)/2,$=hr(s,r,q,q,C-26,P),st=hr(s,r,q,q,C-26,U);V.line($[0],st[0]);let nt=hr(s,r,q,q,C+26,P),At=hr(s,r,q,q,C+26,U);V.line(nt[0],At[0])}V.end(N,T)}}}function hr(n,t,e,i,s,r){let o=t[0]-n[0],a=t[1]-n[1],l=Math.hypot(o,a)||1,c=o/l,h=a/l,d=-h,u=c;return[Jt(n[0]+c*e+d*s,n[1]+h*e+u*s,r),Jt(n[0]+c*i+d*s,n[1]+h*i+u*s,r)]}var Uf=new Set(["tcover","col","stair","ramp","rail","blind","light","lamp","post","fence","gate","rod","cam","hyd","sign","tsign","frame","glass","door","louver","rollup","cont","tank","equip","roof","canopy","cladding","kerb"]),Nf=new Set(["tcover","blind","gbeam","beam","col","ramp","stair","kerb","rwall","wall","roof","cladding"]),Jr=new Set(["trench","drain","pit","ffc"]),Ea=new Set(["road","yard","gravel","green","paving","parking","marking"]),kv=new Set([...Ea,"light","lamp","post","fence","gate","rod","cam","hyd","sign","tsign","frame","glass","door","louver","rollup","cont","rail"]),ba=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length];t+=i[0]*s[1]-s[0]*i[1]}return t},gh=n=>ba(n)<0?n.slice().reverse():n;function yh(n,t,e){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let o=n[s],a=n[r];o[1]>e!=a[1]>e&&t<(a[0]-o[0])*(e-o[1])/(a[1]-o[1])+o[0]&&(i=!i)}return i}var Fi=(n,t,e)=>t>=n.bb[0]&&t<=n.bb[2]&&e>=n.bb[1]&&e<=n.bb[3]&&yh(n.pts,t,e)&&!(n.holes&&n.holes.some(i=>yh(i,t,e)));function xh(n,t,e,i,s=0,r=null){let o=t[0]-n[0],a=t[1]-n[1],l=Math.hypot(o,a)||1,c=o/l,h=a/l;r===null&&(r=l);let d=(u,f)=>[n[0]+c*u-h*f,n[1]+h*u+c*f];return[d(s,e),d(r,e),d(r,i),d(s,i)]}function Hv(n){var t;if(n.k==="box")return[{pts:[[n.x[0],n.y[0]],[n.x[1],n.y[0]],[n.x[1],n.y[1]],[n.x[0],n.y[1]]],z:n.z}];if(n.k==="bar"||n.k==="wall"){let e=(n.w||n.t||200)/2;return[{pts:xh(n.p[0],n.p[1],-e,e),z:n.z}]}if(n.k==="pline"){let e=[];for(let i=0;i+1<n.p.length;i++)e.push({pts:xh(n.p[i],n.p[i+1],-n.w/2,n.w/2),z:n.z});return e}if(n.k==="poly")return[{pts:n.pts,holes:(t=n.holes)==null?void 0:t.filter(e=>e.length>2),z:n.z}];if(n.k==="cyl"){let e=[];for(let i=0;i<16;i++){let s=i/8*Math.PI;e.push([n.x+n.r*Math.cos(s),n.y+n.r*Math.sin(s)])}return[{pts:e,z:n.z}]}if(n.k==="vpanel"){let e=n.prof.map(s=>s[0]),i=n.prof.map(s=>s[1]);return[{pts:xh(n.p[0],n.p[1],Math.min(n.off||0,(n.off||0)+n.t),Math.max(n.off||0,(n.off||0)+n.t),Math.min(...e),Math.max(...e)),z:[Math.min(...i),Math.max(...i)],th:vh(n.prof,e),prof:n.prof}]}return[]}function vh(n,t){let e=(Math.min(...t)+Math.max(...t))/2+.5,i=[];for(let s=0;s<n.length;s++){let r=n[s],o=n[(s+1)%n.length];r[0]>e!=o[0]>e&&i.push(r[1]+(o[1]-r[1])*(e-r[0])/(o[0]-r[0]))}return i.length>1?Math.max(...i)-Math.min(...i):1/0}function _h(n,t){let e=-1/0;for(let i=0;i<n.length;i++){let s=n[i],r=n[(i+1)%n.length];s[0]>t!=r[0]>t&&(e=Math.max(e,s[1]+(r[1]-s[1])*(t-s[0])/(r[0]-s[0])))}return e}function Vv(n,t){let e=n.map(l=>l[0]),i=Math.min(...e)+1,s=Math.max(...e)-1,r=_h(n,i),o=_h(n,s);if(!(s>i)||r<t==o<t)return null;let a=o<t;for(let l=0;l<24;l++){let c=(i+s)/2;_h(n,c)<t===a?s=c:i=c}return{f:((i+s)/2-Math.min(...e))/(Math.max(...e)-Math.min(...e)),down:a,low:Math.min(r,o)}}var Sa=class{constructor(){this.list=[]}add(t,e,i,s,r,o){var a,l;if(!(kv.has(e)||!t.z&&t.k!=="vpanel"))for(let c of Hv(t)){let h=Wv(gh(c.pts.map(M=>[M[0]+s,M[1]+r])));if(h.length<3)continue;let d=[1/0,1/0,-1/0,-1/0];for(let M of h)d[0]=Math.min(d[0],M[0]),d[1]=Math.min(d[1],M[1]),d[2]=Math.max(d[2],M[0]),d[3]=Math.max(d[3],M[1]);let u=o?o((d[0]+d[2])/2,(d[1]+d[3])/2):0,f=c.z[0]+u,m=c.z[1]+u,x=f>-60;if(x&&!(t.hole===!1&&Jr.has(e)))continue;let g={id:i,cat:e,pts:h,holes:(a=c.holes)!=null&&a.length?c.holes.map(M=>M.map(b=>[b[0]+s,b[1]+r])):null,za:f,zb:m,th:(l=c.th)!=null?l:m-f,bb:d,force:t.hole,top:x,n:t.n||""},p=c.prof&&Jr.has(e)&&!Nf.has(e)&&m>=-120&&g.th<=1e3&&t.prof[0].length===2&&h.length===4?Vv(c.prof,-60-u):null;if(!p||p.low+u>=-120){this.list.push(g);continue}let v=c.pts.map(M=>[M[0]+s,M[1]+r]),_=(M,b)=>[v[M][0]+(v[b][0]-v[M][0])*p.f,v[M][1]+(v[b][1]-v[M][1])*p.f],y=_(0,1),R=_(3,2),T=(M,b)=>{let L=gh(M),E=[1/0,1/0,-1/0,-1/0];for(let P of L)E[0]=Math.min(E[0],P[0]),E[1]=Math.min(E[1],P[1]),E[2]=Math.max(E[2],P[0]),E[3]=Math.max(E[3],P[1]);this.list.push({...g,pts:L,bb:E,...b})},A=[v[0],y,R,v[3]],C=[y,v[1],v[2],R];T(p.down?C:A,{zb:p.low+u}),T(p.down?A:C,{})}}near(t,e){return this.grid.get(Math.floor(t/4e3)*1e5+Math.floor(e/4e3))||[]}cand(t,e,i){let s=t[0]-e,r=t[1]-e,o=t[2]+e,a=t[3]+e,l=[],c=Math.floor(s/4e3),h=Math.floor(o/4e3),d=Math.floor(r/4e3),u=Math.floor(a/4e3),f=c===h&&d===u;this.tick=(this.tick||0)+1;for(let m=c;m<=h;m++)for(let x=d;x<=u;x++){let g=this.grid.get(m*1e5+x);if(g)for(let p of g){if(!f){if(p.tick===this.tick)continue;p.tick=this.tick}p.bb[0]<=o&&p.bb[2]>=s&&p.bb[1]<=a&&p.bb[3]>=r&&i(p)&&l.push(p)}}return l}hit(t,e,i){for(let s of this.near(t,e))if(i(s)&&Fi(s,t,e))return s;return null}run(){let t=this.list,e=[];if(this.grid=new Map,!t.length)return e;for(let o of t)for(let a=Math.floor(o.bb[0]/4e3);a<=Math.floor(o.bb[2]/4e3);a++)for(let l=Math.floor(o.bb[1]/4e3);l<=Math.floor(o.bb[3]/4e3);l++){let c=a*1e5+l,h=this.grid.get(c);h||this.grid.set(c,h=[]),h.push(o)}let i=o=>!o.top&&o.zb>=-350&&!Uf.has(o.cat)&&o.zb-o.za>=100,s=t.filter(o=>o.zb<-120&&o.th<=1e3&&!Nf.has(o.cat)&&Math.min(o.bb[2]-o.bb[0],o.bb[3]-o.bb[1])>=200&&o.force!==!1);s=s.flatMap(o=>o.force===!0||!Jr.has(o.cat)?[o]:this.split(o));let r=new Set;for(let o of s)this.edges(o,i);for(let o of s)(o.force===!0||o.cover>=.45&&!this.buried(o))&&r.add(o);for(let o=0;o<12;o++){let a=s.filter(l=>!r.has(l)&&Jr.has(l.cat)&&!this.buried(l)&&this.follows(l,r));if(!a.length)break;for(let l of a)r.add(l)}for(let o of r){let a=o.edge.map(c=>c.cov?c.off:this.neighbor(o,c,r)?-200:0),l=Of(o.pts,a);l&&(o.force===!0||!this.filled(o,l,i))&&e.push({id:o.id,pts:l})}for(let o of t)if(!(!o.holes||o.force===!1||o.zb<-350||o.cat==="tcover"))for(let a of o.holes){let l=gh(a),c=[l.reduce((h,d)=>h+d[0],0)/l.length,l.reduce((h,d)=>h+d[1],0)/l.length];if(o.force===!0||Jr.has(o.cat)&&o.za<=-500||this.hit(...c,h=>h!==o&&h.zb<o.za+200&&h.zb<-120)){let h=Of(l,l.map(()=>-50));h&&e.push({id:o.id,pts:h})}}for(let o of s)!r.has(o)&&!this.buried(o)&&this.shafts(o,i,e);return e}follows(t,e){let i=0,s=0,r=!1;for(let o of t.edge)s+=o.len,o.cov?i+=o.len:this.neighbor(t,o,e)&&(i+=o.len,r=!0);return r&&i>=s*.5}neighbor(t,e,i){return e.outer.some(([s,r])=>this.hit(s,r,o=>o!==t&&i.has(o)&&Math.abs(o.zb-t.zb)<700))}rises(t,e,i,s){return t.za<=e.zb+400||!!this.hit(i,s,r=>r!==e&&r!==t&&r.za<=e.zb+400&&r.zb>=t.za-50&&!Uf.has(r.cat))}filled(t,e,i){let s=[1/0,1/0,-1/0,-1/0];for(let l of e)s[0]=Math.min(s[0],l[0]),s[1]=Math.min(s[1],l[1]),s[2]=Math.max(s[2],l[0]),s[3]=Math.max(s[3],l[1]);let r=this.cand(s,0,l=>l!==t&&i(l)&&l.zb>t.zb+150),o=0,a=0;for(let l of[6,24]){o=a=0;for(let c=0;c<l;c++)for(let h=0;h<l;h++){let d=s[0]+(s[2]-s[0])*(c+.5)/l,u=s[1]+(s[3]-s[1])*(h+.5)/l;yh(e,d,u)&&(o++,r.some(f=>Fi(f,d,u))&&a++)}if(o>=12)break}return!o||a/o>.6}split(t,e=!1){var v;let i=this.cand(t.bb,0,_=>_!==t&&_.id!==t.id&&_.za>t.zb+100&&(_.zb<-60||_.force===!1)&&_.th<700);if(!i.length)return t.bur=!1,[t];let[s,r,o,a]=t.bb,l=o-s>=a-r!==e?0:1,c=t.bb[l],h=t.bb[l+2],d=t.bb[1-l],u=t.bb[3-l],f=Math.min(60,Math.max(8,Math.ceil((h-c)/250))),m=_=>{let y=0,R=0;for(let T of[.2,.35,.5,.65,.8]){let A=d+(u-d)*T,C=l?A:_,M=l?_:A;Fi(t,C,M)&&(y++,i.some(b=>Fi(b,C,M))&&R++)}return y?R/y>.6:null},x=[],g=[];for(let _=0;_<f;_++){let y=c+(h-c)*(_+.5)/f,R=m(y);R!==null&&x.push([y,R])}if(!x.some(_=>_[1])||x.every(_=>_[1]))return!e&&i.some(_=>_.top)?this.split(t,!0):(t.bur=x.length>0&&x[0][1],[t]);let p=c;for(let _=1;_<=x.length;_++){if(_<x.length&&x[_][1]===x[_-1][1])continue;let y=h;if(_<x.length){let A=x[_-1][0],C=x[_][0];for(;C-A>5;){let M=(A+C)/2;((v=m(M))!=null?v:x[_][1])===x[_][1]?C=M:A=M}y=(A+C)/2}let R=Ff(Ff(t.pts,l,p,1),l,y,-1),T=t.bb.slice();T[l]=p,T[l+2]=y,y-p>60&&R.length>2&&g.push({...t,pts:R,bb:T,bur:x[_-1][1]}),p=y}for(let _ of g)for(let y=Math.floor(_.bb[0]/4e3);y<=Math.floor(_.bb[2]/4e3);y++)for(let R=Math.floor(_.bb[1]/4e3);R<=Math.floor(_.bb[3]/4e3);R++){let T=this.grid.get(y*1e5+R);if(T){let A=T.indexOf(t);A>=0&&T.splice(A,1),T.push(_)}}return g}buried(t){if(t.bur!==void 0)return t.bur;let e=this.cand(t.bb,0,c=>c!==t&&c.za>t.zb+100&&(c.zb<-60||c.force===!1)&&c.zb-c.za<700);if(!e.length)return t.bur=!1;let i=0,s=0,[r,o,a,l]=t.bb;for(let c=0;c<7;c++)for(let h=0;h<7;h++){let d=r+(a-r)*(c+.5)/7,u=o+(l-o)*(h+.5)/7;Fi(t,d,u)&&(i++,e.some(f=>Fi(f,d,u))&&s++)}return t.bur=i>0&&s/i>.6}edges(t,e){let i=t.pts,s=i.length,r=0,o=0;t.edge=[];let a=this.cand(t.bb,100,l=>l!==t&&e(l)&&l.zb>t.zb+150);for(let l=0;l<s;l++){let c=i[l],h=i[(l+1)%s],d=h[0]-c[0],u=h[1]-c[1],f=Math.hypot(d,u);if(f<1){t.edge.push({len:0,cov:!1,off:0,outer:[]});continue}let m=-u/f,x=d/f,g=Math.min(24,Math.max(1,Math.round(f/700))),p=[],v=[],_=Math.min(700,.35*Gv(i,l,(c[0]+h[0])/2,(c[1]+h[1])/2,m,x)),y=Math.min(c[0],h[0])-60+Math.min(0,m*_),R=Math.max(c[0],h[0])+60+Math.max(0,m*_),T=Math.min(c[1],h[1])-60+Math.min(0,x*_),A=Math.max(c[1],h[1])+60+Math.max(0,x*_),C=a.filter(M=>M.bb[0]<=R&&M.bb[2]>=y&&M.bb[1]<=A&&M.bb[3]>=T);for(let M=0;M<g;M++){let b=(M+.5)/g,L=c[0]+d*b,E=c[1]+u*b,P=null,U=null;if(C.length)for(let H=-60;H<=_;H+=40){let F=L+m*H,V=E+x*H,N=C.find(q=>Fi(q,F,V));if(N&&this.rises(N,t,F,V))P===null&&(P=H),U=H;else if(P!==null)break}P!==null?p.push(P+Math.max(10,Math.min((U-P)/2,80))):v.push([L-m*100,E-x*100],[L-m*250,E-x*250])}o+=f,r+=f*p.length/g,p.sort((M,b)=>M-b),t.edge.push({len:f,cov:p.length>=g*.5,off:p.length?p[p.length>>1]:0,outer:v})}t.cover=o?r/o:0}shafts(t,e,i){let[s,r,o,a]=t.bb,l=o-s,c=a-r;if(l>4e4||c>4e4)return;let h=new Set;for(let _=s;_<=o+3999;_+=4e3)for(let y=r;y<=a+3999;y+=4e3)for(let R of this.near(Math.min(_,o),Math.min(y,a)))R!==t&&e(R)&&R.zb>t.zb+150&&this.rises(R,t,(R.bb[0]+R.bb[2])/2,(R.bb[1]+R.bb[3])/2)&&h.add(R);if(h.size<3&&![...h].some(_=>_.holes))return;let d=Math.max(50,Math.max(l,c)/300),u=Math.ceil(l/d)+2,f=Math.ceil(c/d)+2,m=new Uint8Array(u*f);for(let _ of h)for(let y=Math.max(0,Math.floor((_.bb[1]-r)/d));y<=Math.min(f-1,Math.ceil((_.bb[3]-r)/d)+1);y++)for(let R=Math.max(0,Math.floor((_.bb[0]-s)/d));R<=Math.min(u-1,Math.ceil((_.bb[2]-s)/d)+1);R++)Fi(_,s+(R-.5)*d,r+(y-.5)*d)&&(m[y*u+R]=1);let x=[],g=(_,y)=>{_>=0&&y>=0&&_<u&&y<f&&!m[y*u+_]&&(m[y*u+_]=2,x.push(_,y))};for(let _=0;_<u;_++)g(_,0),g(_,f-1);for(let _=0;_<f;_++)g(0,_),g(u-1,_);for(;x.length;){let _=x.pop(),y=x.pop();g(y+1,_),g(y-1,_),g(y,_+1),g(y,_-1)}let p=new Map,v=_=>{_.i1-_.i0>=3&&i.push({id:t.id,pts:[[_.i0-1.6,_.j0-1.6],[_.i1+.6,_.j0-1.6],[_.i1+.6,_.j1+.6],[_.i0-1.6,_.j1+.6]].map(([y,R])=>[s+y*d,r+R*d])})};for(let _=0;_<=f;_++){let y=new Set;if(_<f)for(let R=0;R<u;R++){if(m[_*u+R])continue;let T=R;for(;T<u&&!m[_*u+T];)T++;let A=R+","+T;y.add(A);let C=p.get(A);C?C.j1=_+1:p.set(A,{i0:R,i1:T,j0:_,j1:_+1}),R=T}for(let[R,T]of p)y.has(R)||(v(T),p.delete(R))}}};function Gv(n,t,e,i,s,r){let o=1/0;for(let a=0;a<n.length;a++){if(a===t)continue;let l=n[a],c=n[(a+1)%n.length],h=c[0]-l[0],d=c[1]-l[1],u=s*d-r*h;if(Math.abs(u)<1e-9)continue;let f=((l[0]-e)*d-(l[1]-i)*h)/u,m=((l[0]-e)*r-(l[1]-i)*s)/u;f>1&&m>=0&&m<=1&&(o=Math.min(o,f))}return o}function Ff(n,t,e,i){let s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],l=(o[t]-e)*i,c=(a[t]-e)*i;if(l>=0&&s.push(o),l>=0!=c>=0){let h=l/(l-c);s.push([o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h])}}return s}function Wv(n){let t=[];for(let e of n){let i=t[t.length-1];i&&Math.hypot(e[0]-i[0],e[1]-i[1])<30||t.push(e)}for(;t.length>3&&Math.hypot(t[0][0]-t[t.length-1][0],t[0][1]-t[t.length-1][1])<30;)t.pop();return t.length>2?t:n}var Ma=(n,t,e)=>(t[0]-n[0])*(e[1]-n[1])-(t[1]-n[1])*(e[0]-n[0]);function Xv(n){let t=n.length;for(let e=0;e<t;e++)for(let i=e+2;i<t;i++){if(e===0&&i===t-1)continue;let s=n[e],r=n[e+1],o=n[i],a=n[(i+1)%t];if(Ma(s,r,o)*Ma(s,r,a)<-1&&Ma(o,a,s)*Ma(o,a,r)<-1)return!0}return!1}function Of(n,t){let e=n.length,i=[];for(let o=0;o<e;o++){let a=n[o],l=n[(o+1)%e],c=Math.hypot(l[0]-a[0],l[1]-a[1]);if(c<1)continue;let h=[(l[0]-a[0])/c,(l[1]-a[1])/c],d=t[o];i.push({u:h,o:d,a:[a[0]-h[1]*d,a[1]+h[0]*d],b:[l[0]-h[1]*d,l[1]+h[0]*d]})}let s=i.length;if(s<3)return null;let r=[];for(let o=0;o<s;o++){let a=i[(o+s-1)%s],l=i[o],c=a.u[0]*l.u[1]-a.u[1]*l.u[0],h=()=>{r.push(a.b),Math.hypot(a.b[0]-l.a[0],a.b[1]-l.a[1])>1&&r.push(l.a)};if(Math.abs(c)<.05){Math.abs(a.o-l.o)<45?r.push([(a.b[0]+l.a[0])/2,(a.b[1]+l.a[1])/2]):h();continue}let d=((l.a[0]-a.a[0])*l.u[1]-(l.a[1]-a.a[1])*l.u[0])/c,u=[a.a[0]+a.u[0]*d,a.a[1]+a.u[1]*d],f=3*Math.max(Math.abs(a.o),Math.abs(l.o))+50;Math.hypot(u[0]-a.b[0],u[1]-a.b[1])>f?h():r.push(u)}return ba(r)>2e4&&!Xv(r)?r:ba(n)>2e4&&ba(r)>0?n:null}var qv={tcover:["tcover","\u6C9F\u3001\u4E95\u76D6\u677F","#9E9A92","Trench / manhole cover"],fill:["yard","\u586B\u571F","#C4AF86","Fill / embankment"],cam:["light","\u6444\u50CF\u673A/\u70ED\u6210\u50CF\u6746","#7F8B95","CCTV / thermal camera"],cont:["equip","\u96C6\u88C5\u7BB1\u8231\u4F53","#E3E6E7","Container"],tank:["equip","\u6C34\u7BB1/\u6CB9\u7F50","#C6CDD1","Tank"]},Yv={tcover:["tcover","Trench & manhole covers","\u6C9F\u3001\u4E95\u76D6\u677F","#9e9a92"],light:["light","Lighting & cameras","\u706F\u6746\u4E0E\u76D1\u63A7","#f2dc8a"],yard:["yard","Site ground & gravel","\u573A\u5730\u5730\u9762\u3001\u788E\u77F3","#d3bd93"]},Zv={title:["BESS Site Layout 3D Model","\u50A8\u80FD\u603B\u5E73\u4E09\u7EF4\u6A21\u578B"],docTitle:["Masdar BESS \xB7 Site Layout 3D Model","\u9A6C\u65AF\u8FBE\u5C14\u50A8\u80FD \xB7 \u603B\u5E73\u4E09\u7EF4\u6A21\u578B"],wholeSite:["BESS site layout","\u50A8\u80FD\u603B\u5E73"],cutNamePh:["Example: Row A containers E\u2013W","\u4F8B\u5982\uFF1AA \u6392\u7535\u6C60\u8231\u4E1C\u897F\u5256"],cutInfo:["Normal {0}, position {1}; {2}. X and Y are measured from the site origin, Z from \xB10.000 (EL. +29.50). Saved sections are kept only while this page is open.","\u6CD5\u5411 {0}\uFF0C\u4F4D\u7F6E {1}\uFF1B{2}\u3002X\u3001Y \u4ECE\u573A\u5730\u539F\u70B9\u8D77\u7B97\uFF0CZ \u4ECE \xB10.000\uFF08EL. +29.50\uFF09\u8D77\u7B97\u3002\u5256\u5207\u56FE\u4EC5\u5728\u672C\u6B21\u6253\u5F00\u671F\u95F4\u4FDD\u7559\u3002"],o_labels:["Building names & row labels","\u5355\u4F53\u540D\u79F0\u3001\u6392\u53F7"],scope1:["X runs east and Y north along the site grid. Origin E 251228.080 / N 2675787.809 (UTM WGS84 zone 40N, south-west corner of the fence). Model Z = 0 is +29.50 m; everything follows the design ground levels (EL. {0} to {1} m inside the fence, falling to the north).","X \u6CBF\u573A\u5730\u8F74\u7F51\u5411\u4E1C\uFF0CY \u5411\u5317\u3002\u539F\u70B9 E 251228.080 / N 2675787.809\uFF08UTM WGS84 40N\uFF0C\u56F4\u5899\u897F\u5357\u89D2\uFF09\u3002\u6A21\u578B Z = 0 \u4E3A\u7EDD\u5BF9\u6807\u9AD8 +29.50 m\uFF1B\u5168\u90E8\u6784\u4EF6\u6309\u8BBE\u8BA1\u5730\u9762\u6807\u9AD8\u62AC\u653E\uFF08\u56F4\u5899\u5185 EL. {0} ~ {1} m\uFF0C\u5357\u9AD8\u5317\u4F4E\uFF09\u3002"],scope2:["Concrete outlines and simplified exteriors, based on GAD-0001 Rev06, GAD-0003, GAD-0006 Rev04, GAD-0007 Rev04 and the latest drawings of each structure. Equipment, containers and lighting are indicative.","\u53EA\u505A\u6DF7\u51DD\u571F\u8F6E\u5ED3\u548C\u7B80\u5316\u5916\u89C2\uFF0C\u4F9D\u636E GAD-0001 Rev06\u3001GAD-0003\u3001GAD-0006 Rev04\u3001GAD-0007 Rev04 \u548C\u5404\u5355\u4F53\u6700\u65B0\u56FE\u7EB8\u3002\u96C6\u88C5\u7BB1\u3001\u8BBE\u5907\u3001\u706F\u6746\u5916\u5F62\u4E3A\u793A\u610F\u3002"]};function $v({baseGround:n}){return{baseGround:n,groundAbs:n,groundForRecord:()=>n,corners:[],omitCell:()=>!1,addGround:()=>{}}}var Mh={categories:qv,layers:Yv,words:Zv,terrainFor:$v,origin:{E0:251228.08,N0:2675787809e-3,rotDeg:0},fence:{x0:0,y0:0,x1:396500,y1:707500},datum:29.5,terrainGrid:!0,adaptiveShadows:!0,equipmentRows:!0,elevationDetails:!0,compass:!0,indexedPick:!0,resizeLabels:!0,imageTitleHeight:52,nearDivisor:80,groundColors:["#dcc79a","#5a4f3c"],outlined:["trench","tcover","kerb","bwall","drain","ffc","hyd","ped","found","cont","equip","tank","sign","cam"],surfaceLift:{marking:.012,parking:.004,road:-.004,paving:-.012,green:-.03,gravel:-.03,yard:-.036},buildingNames:{},partNames:{},treeGroups:(n,t)=>[["grpBld",n],["grpSite",t]],measureHint:()=>""};function Jv({SITE:n,O:t,siteXZ:e,baseGround:i}){let s=n.pss||null,r=s&&(()=>{let[d,u]=e(s.E,s.N),f=ci.degToRad(s.rotDeg-(t.rotDeg||0));return{X:d*1e3,Y:-u*1e3,c:Math.cos(f),s:Math.sin(f)}})(),o=(d,u)=>[r.X+d*r.c-u*r.s,r.Y+d*r.s+u*r.c];function a(d,u){let f=d-r.X,m=u-r.Y,x=f*r.c+m*r.s,g=-f*r.s+m*r.c,p=Math.max(s.x0-x,x-s.x1),v=Math.max(s.y0-g,g-s.y1);return p>0&&v>0?Math.hypot(p,v):Math.max(p,v)}function l(d,u){let f=i(d,u);if(!s)return f;let m=a(d,u);return m<=s.flat?s.z0Abs:m<s.toe?s.z0Abs+(f-s.z0Abs)*(m-s.flat)/(s.toe-s.flat):f}let c=s?[[s.x0,s.y0],[s.x1,s.y0],[s.x1,s.y1],[s.x0,s.y1]].map(d=>o(...d)):[];function h(d,u,f){if(s){let m=[],x=[],g=(C,M,b)=>(m.push(C/1e3,b-f,-M/1e3),m.length/3-1),p=s.flat,v=[[s.x0-p,s.y0-p],[s.x1+p,s.y0-p],[s.x1+p,s.y1+p],[s.x0-p,s.y1+p]],_=s.toe,y=[[s.x0-_,s.y0-_],[s.x1+_,s.y0-_],[s.x1+_,s.y1+_],[s.x0-_,s.y1+_]],R=v.map(C=>g(...o(...C),s.z0Abs));x.push(R[0],R[1],R[2],R[0],R[2],R[3]);for(let C=0;C<4;C++){let b=-1,L=-1;for(let E=0;E<=60;E++){let P=N=>[N[C][0]+(N[(C+1)%4][0]-N[C][0])*E/60,N[C][1]+(N[(C+1)%4][1]-N[C][1])*E/60],U=o(...P(v)),H=o(...P(y)),F=g(...U,s.z0Abs),V=g(...H,i(...H));E&&x.push(b,L,V,b,V,F),b=F,L=V}}let T=new Re;T.setAttribute("position",new Ke(m,3)),T.setIndex(x),T.computeVertexNormals();let A=new $t(T,u);A.receiveShadow=!0,d.add(A)}}return{baseGround:i,groundAbs:l,groundForRecord:d=>d.pss?()=>s.z0Abs:i,corners:c,omitCell:(d,u,f,m)=>s&&[[f,m],[f+1,m],[f,m+1],[f+1,m+1]].every(([x,g])=>a(d[x],u[g])<0),addGround:h}}var rt={...Mh,terrainFor:Jv,words:{...Mh.words,title:["Overall Site Layout 3D Model","\u5168\u573A\u603B\u5E73\u4E09\u7EF4\u6A21\u578B"],docTitle:["Masdar \xB7 Overall Site Layout 3D Model","\u9A6C\u65AF\u8FBE\u5C14 \xB7 \u5168\u573A\u603B\u5E73\u4E09\u7EF4\u6A21\u578B"],wholeSite:["Overall site layout","\u5168\u573A\u603B\u5E73"],scope2:["Concrete outlines and simplified exteriors, based on GAD-0001 Rev06, GAD-0003, GAD-0006 Rev04, GAD-0007 Rev04 and the latest drawings of each structure. Equipment, containers and lighting are indicative. Substation: GAD-0001 Rev04, DET-0018 Rev.06, DET-0026 Rev.02, placed by its own UTM origin (E 251150 / N 2675640, \u22120.86\xB0). The slope around the substation fence is indicative. Linear distances and section cuts follow the BESS grid, which is 0.86\xB0 off the substation grid.","\u53EA\u505A\u6DF7\u51DD\u571F\u8F6E\u5ED3\u548C\u7B80\u5316\u5916\u89C2\uFF0C\u4F9D\u636E GAD-0001 Rev06\u3001GAD-0003\u3001GAD-0006 Rev04\u3001GAD-0007 Rev04 \u548C\u5404\u5355\u4F53\u6700\u65B0\u56FE\u7EB8\u3002\u96C6\u88C5\u7BB1\u3001\u8BBE\u5907\u3001\u706F\u6746\u5916\u5F62\u4E3A\u793A\u610F\u3002\u5347\u538B\u7AD9\uFF1AGAD-0001 Rev04\u3001DET-0018 Rev.06\u3001DET-0026 Rev.02\uFF0C\u6309\u5B83\u81EA\u5DF1\u7684 UTM \u539F\u70B9\uFF08E 251150 / N 2675640\uFF0C\u22120.86\xB0\uFF09\u6446\u653E\uFF1B\u5347\u538B\u7AD9\u56F4\u5899\u5916\u7684\u5761\u9762\u662F\u793A\u610F\u3002\u7EBF\u6027\u8DDD\u79BB\u548C\u5256\u5207\u6309\u50A8\u80FD\u8F74\u7F51\u65B9\u5411\uFF0C\u4E0E\u5347\u538B\u7AD9\u8F74\u7F51\u5DEE 0.86\xB0\u3002"],grpBess:["BESS \xB7 buildings & equipment","\u50A8\u80FD \xB7 \u5355\u4F53"],grpBessSite:["BESS \xB7 site parts","\u50A8\u80FD \xB7 \u603B\u5E73\u90E8\u4EF6"],grpPss:["PSS \xB7 buildings & equipment","\u5347\u538B\u7AD9 \xB7 \u5355\u4F53"],grpPssSite:["PSS \xB7 site parts","\u5347\u538B\u7AD9 \xB7 \u603B\u5E73\u90E8\u4EF6"]},treeGroups:(n,t)=>[["grpBess",n,!1],["grpBessSite",t,!1],["grpPss",n,!0],["grpPssSite",t,!0]].map(([e,i,s])=>[e,i.filter(r=>!!r.data.pss===s)]),measureHint(n,t,e){return n!=null&&n.axis&&n.axis!=="Z"&&(!t||t.startsWith("pss-"))?e==="zh"?"\uFF08\u6309\u50A8\u80FD\u8F74\u7F51\uFF1B\u91CF\u5347\u538B\u7AD9\u8BF7\u7528\u201C\u5BF9\u9F50\u8DDD\u79BB\u201D\uFF09":" (BESS grid; use Aligned distance for the substation)":""}};var Kv={...rt.words,summary:["{0} buildings \xB7 {1} site parts \xB7 {2} elements","{0} \u4E2A\u5355\u4F53 \xB7 {1} \u4E2A\u603B\u5E73\u90E8\u4EF6 \xB7 {2} \u4E2A\u6784\u4EF6"],language:["Language","\u8BED\u8A00\u5207\u6362"],languageAria:["Interface language / \u754C\u9762\u8BED\u8A00","\u754C\u9762\u8BED\u8A00 / Interface language"],areaAria:["Area","\u533A\u57DF"],variantAria:["Building","\u5355\u4F53"],light:["Light","\u4EAE\u8272"],dark:["Dark","\u6DF1\u8272"],saveImage:["Save image","\u4FDD\u5B58\u56FE\u7247"],sceneAria:["Interactive 3D model","\u53EF\u65CB\u8F6C\u4E09\u7EF4\u6A21\u578B"],canvasAria:["Site model. Use arrow keys to rotate, + and \u2212 to zoom, and Home to fit the current view.","\u603B\u5E73\u6A21\u578B\u3002\u65B9\u5411\u952E\u65CB\u8F6C\uFF0C\u52A0\u51CF\u952E\u7F29\u653E\uFF0CHome \u5F53\u524D\u89C6\u56FE\u590D\u4F4D\u3002"],iso:["Isometric","\u8F74\u6D4B"],plan:["Plan","\u4FEF\u89C6"],direction:["View direction","\u65B9\u5411\u89C6\u56FE"],v_front:["Front (south) \xB7 Along +Y","\u524D\u89C6\uFF08\u5357\uFF09\xB7 \u6CBF +Y"],v_back:["Rear (north) \xB7 Along \u2212Y","\u540E\u89C6\uFF08\u5317\uFF09\xB7 \u6CBF \u2212Y"],v_left:["Left (west) \xB7 Along +X","\u5DE6\u89C6\uFF08\u897F\uFF09\xB7 \u6CBF +X"],v_right:["Right (east) \xB7 Along \u2212X","\u53F3\u89C6\uFF08\u4E1C\uFF09\xB7 \u6CBF \u2212X"],v_top:["Plan \xB7 Along \u2212Z","\u4FEF\u89C6 \xB7 \u6CBF \u2212Z"],v_bottom:["Underside \xB7 Along +Z","\u4EF0\u89C6 \xB7 \u6CBF +Z"],st_iso:["Isometric \xB7 X east / Y north / Z elevation","\u8F74\u6D4B \xB7 X \u4E1C / Y \u5317 / Z \u6807\u9AD8"],st_top:["Plan \xB7 X east / Y north","\u4FEF\u89C6 \xB7 X \u4E1C / Y \u5317"],st_cut:[" \xB7 Section {0}={1} mm"," \xB7 \u5256\u5207 {0}={1} mm"],zoomOut:["Zoom out","\u7F29\u5C0F"],zoomIn:["Zoom in","\u653E\u5927"],reset:["Reset","\u590D\u4F4D"],bestAngle:["Best angle","\u6700\u4F73\u89D2\u5EA6"],bestAngleTitle:["Best angle \xB7 Rotate to the best view of the selection","\u6700\u4F73\u89D2\u5EA6 \xB7 \u628A\u9009\u4E2D\u7684\u90E8\u5206\u8F6C\u5230\u6700\u4F73\u89C2\u5BDF\u89D2\u5EA6"],measureAria:["Planar measurement","\u5E73\u9762\u6D4B\u91CF"],m_off:["Measure \xB7 Off","\u6D4B\u91CF \xB7 \u5173\u95ED"],m_linear:["Linear distance","\u7EBF\u6027\u8DDD\u79BB"],m_aligned:["Aligned distance","\u5BF9\u9F50\u8DDD\u79BB"],m_angle:["Angle","\u89D2\u5EA6"],m_disabled:["Measurement unavailable in the isometric view. Switch to Plan, a direction view or a faced section.","\u4E09\u7EF4\u8F74\u6D4B\u89C6\u56FE\u4E0D\u53EF\u6D4B\u91CF\uFF0C\u8BF7\u5207\u6362\u5230\u4FEF\u89C6\u3001\u65B9\u5411\u89C6\u56FE\u6216\u6B63\u5BF9\u5256\u9762"],m_enabled:["Pick points in the current plane; snaps to visible ends, then edges","\u5728\u5F53\u524D\u753B\u9762\u5E73\u9762\u53D6\u70B9\u6D4B\u91CF\uFF0C\u4F18\u5148\u5438\u9644\u7AEF\u70B9\uFF0C\u5176\u6B21\u8FB9\u7EBF"],m_hint2:["Pick two points in the view. A square marks a snap.","\u5728\u5F53\u524D\u753B\u9762\u53D6\u4E24\u4E2A\u70B9\uFF0C\u65B9\u6846\u8868\u793A\u5DF2\u5438\u9644\u3002"],m_hintLinear:["Pick two points. The horizontal or vertical component is measured.","\u53D6\u4E24\u4E2A\u70B9\uFF0C\u91CF\u53D6\u6C34\u5E73\u6216\u7AD6\u76F4\u6295\u5F71\u5206\u91CF\u3002"],m_hintAngle:["Pick the first leg, the vertex, then the second leg.","\u4F9D\u6B21\u70B9\u7B2C\u4E00\u6761\u8FB9\u3001\u89D2\u9876\u70B9\u3001\u7B2C\u4E8C\u6761\u8FB9\u3002"],m_picked:["{0} point(s) picked. Pick the next point.","\u5DF2\u53D6 {0} \u70B9\uFF0C\u8BF7\u53D6\u4E0B\u4E00\u70B9\u3002"],m_bad:["These points cannot be measured. Pick again.","\u53D6\u70B9\u65E0\u6CD5\u786E\u5B9A\u5C3A\u5BF8\uFF0C\u8BF7\u91CD\u65B0\u53D6\u70B9\u3002"],m_switch:["Switch to an orthographic view.","\u8BF7\u5207\u6362\u5230\u6B63\u6295\u5F71\u89C6\u56FE\u3002"],measureClear:["Clear measurement","\u6E05\u9664\u6D4B\u91CF"],done:["Done","\u5B8C\u6210"],instructions:["Click to select a whole building \xB7 Left-drag to box select buildings \xB7 Middle-drag to pan \xB7 Shift + middle-drag to orbit in 3D \xB7 Scroll to zoom at the pointer","\u70B9\u4E00\u4E0B\u9009\u4E2D\u6574\u4E2A\u5355\u4F53 \xB7 \u5DE6\u952E\u62D6\u52A8\u6846\u9009\u5355\u4F53 \xB7 \u4E2D\u952E\u62D6\u52A8\u5E73\u79FB \xB7 Shift + \u4E2D\u952E\u5728\u4E09\u7EF4\u4E2D\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u4EE5\u6307\u9488\u4E3A\u4E2D\u5FC3\u7F29\u653E"],instructionsOne:["Click to select an element \xB7 Left-drag to box select \xB7 Middle-drag to pan \xB7 Shift + middle-drag to orbit in 3D \xB7 Scroll to zoom at the pointer","\u70B9\u4E00\u4E0B\u9009\u4E2D\u6784\u4EF6 \xB7 \u5DE6\u952E\u62D6\u52A8\u6846\u9009 \xB7 \u4E2D\u952E\u62D6\u52A8\u5E73\u79FB \xB7 Shift + \u4E2D\u952E\u5728\u4E09\u7EF4\u4E2D\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u4EE5\u6307\u9488\u4E3A\u4E2D\u5FC3\u7F29\u653E"],frameAria:["Box selection mode","\u6846\u9009\u65B9\u5F0F"],f_replace:["Replace","\u65B0\u9009"],f_add:["Add","\u52A0\u9009"],f_remove:["Remove","\u51CF\u9009"],frameNote:["Drag with one finger to select every building the box touches.","\u5355\u6307\u62D6\u6846\uFF0C\u78B0\u5230\u7684\u5355\u4F53\u90FD\u9009\u4E2D\u3002"],frameNoteOne:["Drag with one finger. Rightward selects enclosed elements, leftward includes crossing elements.","\u5355\u6307\u62D6\u6846\u3002\u5411\u53F3\u53EA\u9009\u6846\u5185\uFF0C\u5411\u5DE6\u5305\u542B\u76F8\u4EA4\u3002"],toolsAria:["Model tools","\u6A21\u578B\u5DE5\u5177"],d_views:["Views","\u89C6\u56FE"],d_layers:["Layers","\u56FE\u5C42"],d_frame:["Box select","\u6846\u9009"],d_measure:["Measure","\u6D4B\u91CF"],d_measureOff:["Switch to Plan or a direction view.","\u8BF7\u5148\u5207\u6362\u5230\u4FEF\u89C6\u6216\u65B9\u5411\u89C6\u56FE"],back:["Back to previous view","\u8FD4\u56DE\u4E0A\u4E00\u89C6\u56FE"],collapse:["Collapse","\u6536\u8D77"],sidebarAria:["Layers","\u663E\u793A\u56FE\u5C42"],layersHead:["Layers & buildings","\u56FE\u5C42\u4E0E\u5355\u4F53"],search:["Search","\u641C\u7D22"],clear:["Clear","\u6E05\u9664"],concrete:["Concrete outline","\u6DF7\u51DD\u571F\u8F6E\u5ED3"],selectAll:["Select all","\u5168\u9009"],selectNone:["Select none","\u5168\u4E0D\u9009"],invert:["Invert","\u53CD\u9009"],byType:["Show / hide by type","\u6309\u7C7B\u578B\u663E\u793A / \u9690\u85CF"],solo:["Solo","\u5355\u770B"],showLayer:["Show {0}","\u663E\u793A {0}"],showBuilding:["Show {0}","\u663E\u793A {0}"],expand:["Expand and select","\u5C55\u5F00\u5E76\u9009\u4E2D"],expandOnly:["Expand","\u5C55\u5F00"],pickWhole:["Selects the whole building. To select single elements, view the building alone.","\u9009\u4E2D\u6574\u4E2A\u5355\u4F53\uFF1B\u8981\u9009\u5355\u4E2A\u6784\u4EF6\uFF0C\u5148\u5355\u72EC\u67E5\u770B\u8FD9\u4E2A\u5355\u4F53"],selectOnly:["Select and locate (stays collapsed)","\u53EA\u9009\u4E2D\u5E76\u5B9A\u4F4D\uFF08\u4E0D\u5C55\u5F00\uFF09"],partCount:["{0} categories \xB7 {1} elements","{0} \u7C7B \xB7 {1} \u4E2A\u6784\u4EF6"],catCount:["{0} elements","{0} \u4E2A\u6784\u4EF6"],more:["+{0} more \u2014 use search to narrow","\u53E6\u6709 {0} \u4E2A\uFF0C\u53EF\u7528\u641C\u7D22\u7F29\u5C0F\u8303\u56F4"],noMatch:["No match","\u6CA1\u6709\u5339\u914D\u9879"],noMatchAll:["Nothing found. Try another name, number or size.","\u6CA1\u6709\u627E\u5230\u3002\u6362\u4E2A\u540D\u79F0\u3001\u7F16\u53F7\u6216\u5C3A\u5BF8\u518D\u8BD5\u3002"],selHead:["Selection","\u9009\u62E9"],clearSel:["Clear selection \xB7 Esc","\u53D6\u6D88\u9009\u62E9 \xB7 Esc"],restoreHidden:["Restore hidden items","\u6062\u590D\u9690\u85CF\u7684\u5185\u5BB9"],restoreHiddenN:["Restore hidden items ({0})","\u6062\u590D\u9690\u85CF\u7684\u5185\u5BB9\uFF08{0} \u5904\uFF09"],selNote:['With the whole site shown, a click selects a whole building, or a whole site part such as the roads or the cable trenches. Dragging a box selects every building it touches. Ctrl adds, Shift removes, and Esc or right-clicking empty space clears. To select single elements, choose one building in the list at the top or press "View this building alone". Right-click a building to hide it.',"\u663E\u793A\u6574\u573A\u65F6\uFF0C\u70B9\u4E00\u4E0B\u9009\u4E2D\u6574\u4E2A\u5355\u4F53\uFF1B\u70B9\u5230\u9053\u8DEF\u3001\u7535\u7F06\u6C9F\u3001\u56F4\u680F\uFF0C\u5C31\u9009\u4E2D\u8FD9\u4E00\u6574\u4E2A\u90E8\u4EF6\u3002\u62D6\u6846\u9009\u4E2D\u78B0\u5230\u7684\u6240\u6709\u5355\u4F53\u3002Ctrl \u52A0\u9009\uFF0CShift \u51CF\u9009\uFF0CEsc \u6216\u53F3\u952E\u70B9\u7A7A\u767D\u53D6\u6D88\u3002\u8981\u9009\u5355\u4E2A\u6784\u4EF6\uFF0C\u5148\u5728\u4E0A\u9762\u7684\u4E0B\u62C9\u6846\u91CC\u9009\u4E00\u4E2A\u5355\u4F53\uFF0C\u6216\u8005\u6309\u201C\u5355\u72EC\u67E5\u770B\u8FD9\u4E2A\u5355\u4F53\u201D\u3002\u53F3\u952E\u70B9\u5355\u4F53\u53EF\u4EE5\u9690\u85CF\u3002"],selNoteOne:["Click an element to select it. Drag left to right to select enclosed elements or right to left to include crossing elements. Ctrl adds, Shift removes, and Esc or right-clicking empty space clears. Right-click an element to hide it or change its colour.","\u70B9\u51FB\u6784\u4EF6\u9009\u4E2D\u3002\u5DE6\u952E\u4ECE\u5DE6\u5F80\u53F3\u5168\u5305\u56F4\u6846\u9009\uFF0C\u4ECE\u53F3\u5F80\u5DE6\u4EA4\u53C9\u6846\u9009\u3002Ctrl \u52A0\u9009\uFF0CShift \u51CF\u9009\uFF0CEsc \u6216\u7A7A\u767D\u5904\u53F3\u952E\u53D6\u6D88\u3002\u53F3\u952E\u70B9\u6784\u4EF6\u53EF\u9690\u85CF\u6216\u6539\u8272\u3002"],displayMode:["Display mode","\u663E\u793A\u65B9\u5F0F"],fm_dim:["Show all, dim what is not selected","\u5168\u90E8\u663E\u793A\uFF0C\u6CA1\u9009\u4E2D\u7684\u53D8\u6DE1"],fm_only:["Selection only","\u53EA\u663E\u793A\u9009\u4E2D"],cutHead:["Custom section \xB7 mm","\u81EA\u5B9A\u4E49\u5256\u5207 \xB7 mm"],cutEnable:["Enable section","\u542F\u7528\u5256\u5207"],cutAxis:["Normal axis","\u6CD5\u5411\u8F74"],ax_x:["X \xB7 North\u2013south section","X \xB7 \u5357\u5317\u5411\u5256"],ax_y:["Y \xB7 East\u2013west section","Y \xB7 \u4E1C\u897F\u5411\u5256"],ax_z:["Z \xB7 Horizontal section","Z \xB7 \u6C34\u5E73\u5256"],cutSide:["Section extent","\u663E\u793A\u8303\u56F4"],cs_slice:["Slice","\u8584\u5C42\u5256\u5207"],cs_less:["Keep \u2264 position","\u4FDD\u7559 \u2264 \u4F4D\u7F6E"],cs_more:["Keep \u2265 position","\u4FDD\u7559 \u2265 \u4F4D\u7F6E"],cutPos:["Position","\u4F4D\u7F6E"],cutThick:["Slice thickness","\u8584\u5C42\u539A\u5EA6"],cutPosAria:["Section position","\u5256\u5207\u4F4D\u7F6E"],cutFace:["Face section","\u6B63\u5BF9\u5256\u9762"],cutClear:["Clear section","\u53D6\u6D88\u5256\u5207"],cutName:["Section name","\u5256\u5207\u56FE\u540D\u79F0"],cutSave:["Save section","\u65B0\u589E\u5256\u5207\u56FE"],savedAria:["Saved sections","\u5DF2\u4FDD\u5B58\u5256\u5207\u56FE"],savedPick:["Select a saved section","\u9009\u62E9\u5DF2\u4FDD\u5B58\u5256\u5207\u56FE"],del:["Delete","\u5220\u9664"],cutSlice:["slice thickness {0} mm","\u8584\u5C42\u539A {0} mm"],cutHalf:["half-space kept","\u4FDD\u7559\u534A\u7A7A\u95F4"],dispHead:["Display","\u663E\u793A"],o_edges:["Element edges","\u6784\u4EF6\u8FB9\u7EBF"],o_shadow:["Shadows","\u9634\u5F71"],o_under:["Translucent ground (see below grade)","\u5730\u9762\u534A\u900F\u660E\uFF08\u770B\u5730\u4E0B\uFF09"],stats:["Draw calls {0} \xB7 Triangles {1}k \xB7 Built in {2} ms","\u7ED8\u5236\u6279\u6B21 {0} \xB7 \u4E09\u89D2\u9762 {1}k \xB7 \u751F\u6210 {2} ms"],scopeHead:["Scope and datum","\u6A21\u578B\u8303\u56F4\u4E0E\u57FA\u51C6"],pickedNone:["Nothing selected. Click in the model or in the list.","\u8FD8\u6CA1\u6709\u9009\u4E2D\u3002\u5728\u6A21\u578B\u6216\u5217\u8868\u91CC\u70B9\u9009\u3002"],menuAria:["Element actions","\u6784\u4EF6\u64CD\u4F5C"],hideEl:["Hide element","\u9690\u85CF\u8BE5\u6784\u4EF6"],hideRec:["Hide this whole item","\u9690\u85CF\u6574\u4E2A\u5355\u4F53"],soloThis:["View this building alone","\u5355\u72EC\u67E5\u770B\u8FD9\u4E2A\u5355\u4F53"],soloPart:["View this part alone","\u5355\u72EC\u67E5\u770B\u8FD9\u4E2A\u90E8\u4EF6"],changeColor:["Change color","\u4FEE\u6539\u989C\u8272"],colorAria:["Element color","\u6784\u4EF6\u989C\u8272"],resetColor:["Restore default color","\u6062\u590D\u9ED8\u8BA4\u989C\u8272"],dims:["Dimensions","\u5C3A\u5BF8"],details:["Details","\u8BE6\u60C5"],selClear:["Clear","\u53D6\u6D88\u9009\u62E9"],nSel:["{0} elements selected","\u5DF2\u9009 {0} \u4E2A\u6784\u4EF6"],nSelB:["{0} elements selected \xB7 {1} buildings","\u5DF2\u9009 {0} \u4E2A\u6784\u4EF6 \xB7 {1} \u4E2A\u5355\u4F53"],wholeBld:["{0} \xB7 {1} elements","{0} \xB7 {1} \u4E2A\u6784\u4EF6"],nBld:["{0} items selected \xB7 {1} elements","\u5DF2\u9009 {0} \u4E2A\u5355\u4F53 \xB7 {1} \u4E2A\u6784\u4EF6"],andMore:["and {0} more","\u53E6\u6709 {0} \u4E2A"],extent:["Plan extent {0} m (E\u2013W) \xD7 {1} m (N\u2013S)","\u5E73\u9762\u8303\u56F4 \u4E1C\u897F {0} m \xD7 \u5357\u5317 {1} m"],zeroAt:["\xB10.000 = EL. {0} m","\xB10.000 = \u7EDD\u5BF9\u6807\u9AD8 {0} m"],drawings:["Drawings: {0}","\u56FE\u7EB8\uFF1A{0}"],drawingsN:["Drawings: {0} and others ({1} in total)","\u56FE\u7EB8\uFF1A{0} \u7B49 {1} \u5F20"],grpBld:["Buildings & equipment","\u5355\u4F53"],grpSite:["Site parts","\u603B\u5E73\u90E8\u4EF6"],size:["Size {0} mm","\u5C3A\u5BF8 {0} mm"],elev:["Elevation {0} ~ {1} m","\u6807\u9AD8 {0} ~ {1} m"],elevAbs:["EL. {0} ~ {1} m","\u7EDD\u5BF9\u6807\u9AD8 EL. {0} ~ {1} m"],elevRel:["Above ground here {0} ~ {1} m (ground EL. {2})","\u76F8\u5BF9\u8BE5\u5904\u5730\u9762 {0} ~ {1} m\uFF08\u5730\u9762 EL. {2}\uFF09"],elevOwn:["Drawing level {0} ~ {1} m (\xB10.000 = EL. {2})","\u56FE\u7EB8\u6807\u9AD8 {0} ~ {1} m\uFF08\xB10.000 = EL. {2}\uFF09"],assumed:[", assumed","\uFF0C\u6682\u5B9A"],aboveG:[" (above ground {0})","\uFF08\u8DDD\u5730\u9762 {0}\uFF09"],gndAt:["ground EL. {0} m","\u8BE5\u5904\u5730\u9762 EL. {0} m"],nEl:["{0} elements","{0} \u4E2A\u6784\u4EF6"],rowName:["Row {0}","{0} \u6392"],openings:["Openings: {0}","\u6D1E\u53E3\uFF1A{0}"],clicked:["Clicked opening: {0}","\u70B9\u5230\u7684\u6D1E\u53E3\uFF1A{0}"],layerOf:["Layer: {0}","\u56FE\u5C42\uFF1A{0}"],sources:["Sources","\u4F9D\u636E\u56FE\u7EB8"],d_len:["L","\u957F"],d_wid:["W","\u5BBD"],d_hgt:["H","\u9AD8"],d_thk:["T","\u539A"],d_dia:["\xD8","\u76F4\u5F84"],d_polyT:["thickness {0}","\u539A {0}"],d_polyH:["height {0}","\u9AD8 {0}"],d_plineL:["run {0} \xD7 W {1} \xD7 H {2}","\u603B\u957F {0} \xD7 \u5BBD {1} \xD7 \u9AD8 {2}"],noteCopied:["Image saved","\u56FE\u7247\u5DF2\u4FDD\u5B58"],noteSaveFail:["Image could not be saved","\u65E0\u6CD5\u4FDD\u5B58\u56FE\u7247"],axisX:["X","X"],axisY:["Y","Y"],axisZ:["Z","Z"]},Kr="en",ur=()=>Kr,_n=()=>Kr==="zh";function Sh(n){Kr=n==="zh"?"zh":"en",document.documentElement.lang=Kr==="zh"?"zh-CN":"en"}function it(n,...t){let e=Kv[n],i=e?e[Kr==="zh"?1:0]:n;return t.forEach((s,r)=>{i=i.split("{"+r+"}").join(s)}),i}function Bf(n=document){for(let t of n.querySelectorAll("[data-i18n]")){let e=it(t.dataset.i18n);t.textContent!==e&&(t.textContent=e)}for(let t of n.querySelectorAll("[data-i18n-title]"))t.title=it(t.dataset.i18nTitle);for(let t of n.querySelectorAll("[data-i18n-aria]"))t.setAttribute("aria-label",it(t.dataset.i18nAria));for(let t of n.querySelectorAll("[data-i18n-ph]"))t.placeholder=it(t.dataset.i18nPh)}var bh=new Map;function Dt(n,t=0){let e=t;return bh.has(e)||bh.set(e,new Intl.NumberFormat("en-US",{maximumFractionDigits:t,minimumFractionDigits:t})),bh.get(e).format(n)}function hi(n){let t=n/1e3;return Math.abs(t)<5e-4?"\xB10.000":(t>0?"+":"\u2212")+Math.abs(t).toFixed(3)}var jv=[{id:"all",site:"masdar-site-overall",name:["All areas","\u5168\u573A\uFF08\u50A8\u80FD\uFF0B\u5347\u538B\u7AD9\uFF09"]},{id:"bess",site:"bess-site-layout",name:["BESS only","\u53EA\u770B\u50A8\u80FD"]},{id:"pss",site:"pss-site-layout",name:["Substation only","\u53EA\u770B\u5347\u538B\u7AD9"]}],zf="../{site}/",Qv=[[/^(localhost|127\.0\.0\.1)$|(^|\.)github\.io$/,zf],[/\.chatgpt\.site$/,"https://{site}.yangjh2019.chatgpt.site/"]];function tM(){let n=window.AREA_LINKS;if(n&&typeof n=="object")return e=>typeof n[e.id]=="string"?n[e.id]:"";let t=location.protocol==="file:"?zf+"index.html":(Qv.find(([e])=>e.test(location.hostname))||[])[1];return e=>t?t.replace("{site}",e.site):""}function kf(n,t,e){let i=n.dataset.area,s=tM(),r=jv.filter(l=>l.id===i||s(l)),o=r.length>1;n.hidden=!o,n.closest(".chrome-header-controls").classList.toggle("has-area",o);let a=()=>{n.replaceChildren(...r.map(l=>{let c=document.createElement("option");return c.value=l.id,c.textContent=l.name[t()==="zh"?1:0],c})),n.value=i};return n.onchange=()=>{let l=r.find(d=>d.id===n.value);if(!l||l.id===i)return;let c=s(l),h=c+(c.includes("?")?"&":"?")+`lang=${t()}&theme=${e()?"light":"dark"}`;if(window.self===window.top){location.href=h;return}window.open(h,"_blank"),n.value=i},addEventListener("pageshow",()=>{n.value=i}),a}var wa=(n,t,e=0)=>n[0]<t[2]+e&&t[0]<n[2]+e&&n[1]<t[3]+e&&t[1]<n[3]+e,eM=(n,t,e,i=0)=>t>n[0]-i&&t<n[2]+i&&e>n[1]-i&&e<n[3]+i,Ta=(n,t,e)=>Math.min(Math.max(n,t),e);function Eh([n,t,e,i],s){let r=0,o=1;for(let[a,l,c,h]of[[n,e-n,s[0],s[2]],[t,i-t,s[1],s[3]]]){if(Math.abs(l)<1e-9){if(a<c||a>h)return!1;continue}let d=(c-a)/l,u=(h-a)/l;if(r=Math.max(r,Math.min(d,u)),o=Math.min(o,Math.max(d,u)),r>o)return!1}return!0}function nM([n,t,e,i],[s,r,o,a]){let l=(e-n)*(a-r)-(o-s)*(i-t);if(Math.abs(l)<1e-9)return!1;let c=((a-r)*(o-n)+(s-o)*(a-t))/l,h=((t-i)*(o-n)+(e-n)*(a-t))/l;return c>0&&c<1&&h>0&&h<1}var Hf=new Map;function iM(n,t,e){let i=n+"|"+t+"|"+e,s=Hf.get(i);if(s)return s;s=[];let r=(t+3)/2,o=Math.ceil((e+t/2)/r),a=n/2,l=[0,-a/2,a/2];for(let c of[8,24,44,68,96,128,164])c<=e&&l.push(-a-c,a+c);for(let c=-o;c<=o;c++)for(let h of l){let d=c*r,u=Math.hypot(Math.max(0,Math.abs(h)-a),Math.max(0,Math.abs(d)-t/2));u>e||s.push([h,d,u+Math.hypot(h,d)*.15+(d>0?2:0),u])}return s.sort((c,h)=>c[2]-h[2]),Hf.set(i,s),s}function Vf(n,{W:t,H:e,h:i,ui:s,reach:r,stay:o=18}){let a=t<700?r:Math.min(r,60),l=[],c=n.filter(_=>_.kind===2),h=n.filter(_=>_.kind!==2);h.sort((_,y)=>(y.sel?1:0)-(_.sel?1:0)||_.kind-y.kind||y.size-_.size);let d=(_,y,R)=>[_-R/2,y-i/2,_+R/2,y+i/2],u=_=>_[0]>=0&&_[2]<=t&&_[1]>=0&&_[3]<=e&&s.every(y=>!wa(_,y,1)),f=(_,y=3)=>l.every(R=>!wa(_,R.r,y)),m=h.filter(_=>_.kind===0).map(_=>[_,_.anchors[0]]),x=c.map(_=>d(_.anchors[0][0],_.anchors[0][1],_.w));for(let _ of h){let y=null;_.anchors.forEach(([R,T,A],C)=>{let M=iM(_.w,i,_.kind?a:r),b=_.prev&&_.prev[2]===A?M.find(L=>Math.abs(_.prev[0]-L[0])<1&&Math.abs(_.prev[1]-L[1])<1):null;for(let L of b?[b,...M]:M){let[E,P,U,H]=L,F=L===b,V=U+C*6-(F?o:0);if(y&&V>=y.c){if(F)continue;break}let N=R+E,q=T+P,$=d(N,q,_.w);if(!u($)||!f($))continue;let st=H>5?[R,T,Ta(R,$[0],$[2]),Ta(T,$[1],$[3])]:null;st&&s.some(nt=>Eh(st,nt))&&(V+=60);for(let[nt,At]of m)nt!==_&&eM($,At[0],At[1],9)&&(V+=16);for(let nt of x)wa($,nt)&&(V+=12);for(let nt of l)nt.lead&&Eh(nt.lead,$)&&(V+=70),st&&Eh(st,nt.r)&&(V+=70),st&&nt.lead&&nM(st,nt.lead)&&(V+=45);(!y||V<y.c)&&(y={it:_,c:V,x:N,y:q,w:_.w,r:$,lead:st,short:!1,stay:[E,P,A]})}}),y&&l.push(y)}c.sort((_,y)=>(y.sel?1:0)-(_.sel?1:0)||y.near-_.near);let g=_=>{let y=[];for(let R of c){let T=_&&!R.sel&&R.sw?R.sw:R.w,[A,C]=R.anchors[0];for(let[M,b]of[[A,C],[Ta(A,T/2,t-T/2),Ta(C,i/2,e-i/2)],[A,C+8],[A,C-8]]){if(Math.abs(M-A)>T/2||Math.abs(b-C)>8)continue;let L=d(M,b,T);if(!(!u(L)||!f(L,1)||y.some(E=>wa(L,E.r,1)))){y.push({it:R,x:M,y:b,w:T,r:L,lead:null,short:T!==R.w,stay:null});break}}}return y},p=g(!1);if(p.length===c.length)return[...l,...p];let v=g(!0);return[...l,...v.length>p.length?v:p]}function Gf(n){let t=n.ground;if(t&&t.nx>1&&t.ny>1&&Array.isArray(t.z)&&t.z.length>=t.ny){let e=new Float64Array(t.nx*t.ny);for(let i=0;i<t.ny;i++)for(let s=0;s<t.nx;s++)e[i*t.nx+s]=+t.z[i][s];if(e.every(Number.isFinite))return{...t,f:e}}return console.warn("\u573A\u5730\u6570\u636E\u91CC\u6CA1\u6709\u53EF\u7528\u7684\u5730\u9762\u6807\u9AD8\u7F51\u683C\uFF0C\u6682\u7528 +29.60\uFF08\u5357\uFF09\u2192 +27.50\uFF08\u5317\uFF09\u7684\u659C\u9762"),{x0:0,y0:0,dx:396500,dy:707500,nx:2,ny:2,f:new Float64Array([29.6,29.6,27.5,27.5]),fallback:!0}}function Wf(n,t,e){let i=n,s=Math.min(Math.max((t-i.x0)/i.dx,0),i.nx-1),r=Math.min(Math.max((e-i.y0)/i.dy,0),i.ny-1),o=Math.min(Math.floor(s),i.nx-2),a=Math.min(Math.floor(r),i.ny-2),l=s-o,c=r-a,h=a*i.nx+o;return(i.f[h]*(1-l)+i.f[h+1]*l)*(1-c)+(i.f[h+i.nx]*(1-l)+i.f[h+i.nx+1]*l)*c}function Xf({FENCE:n,GRID:t,GROUND_OUT:e,DATUM:i,groundMat:s,terrain:r}){let o=r.corners,a=Math.min(n.x0,...o.map(T=>T[0]))-e,l=Math.max(n.x1,...o.map(T=>T[0]))+e,c=Math.min(n.y0,...o.map(T=>T[1]))-e,h=Math.max(n.y1,...o.map(T=>T[1]))+e,d=t.x0+(t.nx-1)*t.dx,u=t.y0+(t.ny-1)*t.dy,f=(T,A,C,M,b)=>{let L=[T,A];for(let P=0;P<b;P++){let U=C+P*M;U>T+1&&U<A-1&&L.push(U)}L.sort((P,U)=>P-U);let E=[L[0]];for(let P=1;P<L.length;P++){let U=Math.max(1,Math.ceil((L[P]-L[P-1])/1e4));for(let H=1;H<=U;H++)E.push(L[P-1]+(L[P]-L[P-1])*H/U)}return E},m=f(Math.min(a,t.x0),Math.max(l,d),t.x0,t.dx,t.nx),x=f(Math.min(c,t.y0),Math.max(h,u),t.y0,t.dy,t.ny),g=m.length,p=x.length,v=new Float32Array(g*p*3),_=new Uint32Array((g-1)*(p-1)*6),y=0;for(let T of x)for(let A of m)v[y++]=A/1e3,v[y++]=r.baseGround(A,T)-i,v[y++]=-T/1e3;y=0;for(let T=0;T+1<p;T++)for(let A=0;A+1<g;A++){if(r.omitCell(m,x,A,T))continue;let C=T*g+A;_[y++]=C,_[y++]=C+1,_[y++]=C+g+1,_[y++]=C,_[y++]=C+g+1,_[y++]=C+g}let R=new Re;return R.setAttribute("position",new ve(v,3)),R.setIndex(new ve(_,1)),R.computeVertexNormals(),new $t(R,s)}var Vi=n=>document.querySelector(n),tt=n=>document.getElementById(n),xr=document.documentElement,oM={found:["struct","\u57FA\u7840","#A8A49B","Foundation"],gbeam:["struct","\u5730\u6881","#B3AFA6","Ground beam"],col:["struct","\u67F1","#C9C6BF","Column"],beam:["struct","\u6881","#C4C1BA","Beam"],slab:["struct","\u677F","#CFCCC5","Slab"],rwall:["struct","\u6DF7\u51DD\u571F\u5899","#BDB9B1","Concrete wall"],pit:["struct","\u5939\u5C42/\u5751","#A5A196","Pit / basement"],stair:["struct","\u697C\u68AF","#C8C4BC","Stair"],ped:["struct","\u8BBE\u5907\u57FA\u7840","#B9B5AC","Plinth / base"],blind:["struct","\u57AB\u5C42","#9F9A90","Blinding"],wall:["arch","\u5916\u5899","#E6D9BF","External wall"],iwall:["arch","\u5185\u5899","#EDE6D8","Internal wall"],parapet:["arch","\u5973\u513F\u5899","#E6D9BF","Parapet"],coping:["arch","\u538B\u9876","#DCD6CB","Coping"],canopy:["arch","\u96E8\u7BF7","#D7D3CB","Canopy"],roof:["arch","\u5C4B\u9762","#CFC9BE","Roof"],ramp:["arch","\u5761\u9053\u53F0\u9636","#BDB6A9","Ramp / steps"],rail:["arch","\u680F\u6746","#8E959C","Railing"],cladding:["arch","\u91D1\u5C5E\u677F","#DADDDF","Metal cladding"],frame:["arch","\u95E8\u7A97\u6846","#7E858C","Frame"],glass:["arch","\u73BB\u7483","#4F6F86","Glazing"],door:["arch","\u95E8","#6C747C","Door"],louver:["arch","\u767E\u53F6","#8B9298","Louvre"],rollup:["arch","\u5377\u5E18\u95E8","#A9AFB4","Roller shutter"],equip:["equip","\u8BBE\u5907","#8F9AA3","Equipment"],trench:["trench","\u7535\u7F06\u6C9F","#B8B4AB","Cable trench"],road:["road","\u9053\u8DEF","#3D4044","Road"],kerb:["road","\u8DEF\u7F18\u77F3","#D3D1CC","Kerb"],marking:["road","\u6807\u7EBF","#F2F2F2","Road marking"],paving:["road","\u94FA\u88C5","#B9A68C","Paving"],parking:["road","\u505C\u8F66\u4F4D","#5A5E63","Parking bay"],yard:["yard","\u573A\u5730","#C9BFAE","Yard"],gravel:["yard","\u788E\u77F3","#AFA79A","Gravel"],pebble:["yard","\u9E45\u5375\u77F3","#B4AA9A","Pebbles (washed gravel)"],green:["yard","\u7EFF\u5316","#7E9A62","Landscaping"],fence:["fence","\u56F4\u680F\u7F51","#9AA3A9","Fence mesh"],post:["fence","\u56F4\u680F\u67F1","#7D858C","Fence post"],gate:["fence","\u5927\u95E8","#6F7A84","Gate"],bwall:["fence","\u56F4\u5899","#D8CDB6","Boundary wall"],light:["light","\u8DEF\u706F","#B7BEC4","Street light"],lamp:["light","\u706F\u5177","#FFF4C8","Luminaire"],rod:["rod","\u907F\u96F7\u9488","#9EA6AD","Lightning rod"],drain:["drain","\u6392\u6C34\u6DF7\u51DD\u571F","#A8ABA4","Drainage"],ffc:["fire","\u6D88\u9632\u571F\u5EFA","#B7A298","Fire-fighting civil"],hyd:["fire","\u6D88\u9632\u7BA1/\u6D88\u706B\u6813/\u6C34\u70AE","#C23B2E","Fire pipe / hydrant / monitor"],sign:["fire","\u6807\u5FD7/\u8F66\u6321","#E2B23C","Sign / wheel stop"],tsign:["road","\u4EA4\u901A\u6807\u5FD7\u3001\u8F66\u6321","#C9CED2","Traffic sign / wheel stop"]},an={...oM,...rt.categories},aM=["found","gbeam","col","beam","slab","rwall","pit","stair","ped","blind","wall","iwall","parapet","coping","canopy","roof","ramp","rail","cladding","frame","glass","door","louver","rollup","equip","trench","tcover","road","kerb","marking","parking","tsign","paving","yard","fill","gravel","pebble","green","fence","post","gate","bwall","light","lamp","cam","rod","cont","tank","drain","ffc","hyd","sign"],lM=["found","gbeam","col","beam","slab","rwall","pit","stair","ped","blind","wall","iwall","parapet","coping","canopy","roof","ramp","rail","cladding","frame","glass","door","louver","rollup","equip","trench","tcover","drain","ffc","hyd","sign","road","kerb","marking","parking","tsign","paving","yard","gravel","pebble","green","fence","post","gate","bwall","light","lamp","rod"],qf=(rt.terrainGrid?aM:lM).filter(n=>an[n]),mr=n=>_n()?an[n][1]:an[n][3],cM={arch:["arch","Architecture (walls, openings)","\u5EFA\u7B51\u5916\u89C2\uFF08\u5899\u3001\u95E8\u7A97\uFF09","#e6d9bf"],equip:["equip","Equipment (indicative)","\u8BBE\u5907\uFF08\u793A\u610F\uFF09","#8f9aa3"],trench:["trench","Cable trenches","\u7535\u7F06\u6C9F","#b8b4ab"],road:["road","Roads & kerbs","\u9053\u8DEF","#6b7179"],drain:["drain","Drainage","\u6392\u6C34","#8fa79c"],fire:["fire","Fire-fighting","\u6D88\u9632\u8BBE\u65BD","#c23b2e"],fence:["fence","Fence & gates","\u56F4\u5899/\u5927\u95E8","#9aa3a9"],rod:["rod","Lightning rods","\u907F\u96F7\u9488","#c0c8cf"]},hM=["arch","equip","trench","tcover","road","drain","fire","light","fence","rod","yard"],lo=hM.map(n=>rt.layers[n]||cM[n]).filter(([n])=>{var t;return!rt.hideEmptyDrainage||n!=="drain"||(((t=window.SITE)==null?void 0:t.parts)||[]).concat(window.BUILDINGS||[]).some(e=>(e.items||[]).some(i=>{var s;return((s=an[i.c])==null?void 0:s[0])===n}))}),Hh=n=>n==="struct"?it("concrete"):(lo.find(t=>t[0]===n)||[n,n,n])[_n()?2:1],uM=["frame","glass","door","louver","rollup"],su=n=>/[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/.test(n||"");function Fe(n){if(_n())return n.name||n.id;let t=(n.isSite?rt.partNames[n.id]:rt.buildingNames[n.id])||n.nameEn;return t&&!su(t)?t:n.id}function Mp(n){if(!n)return"";let t=n.search(/[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/),e=(t<0?n:n.slice(0,t)).trim();return e=e.replace(/[\s(·,:;\-–~=]+$/,"").trim(),(e.match(/\(/g)||[]).length>(e.match(/\)/g)||[]).length&&(e=e.replace(/\s*\([^)]*$/,"").trim()),e}var _r=n=>_n()?n.uid:n.uidEn||(su(n.uid)?"":n.uid);function no(n){let t=rt.equipmentRows&&_r(n)?_r(n)+" \xB7 ":"";if(_n())return t+(n.n||mr(n.cat));if(n.nEn)return t+n.nEn;let e=Mp(n.n);return t+(e?mr(n.cat)+" \xB7 "+e:mr(n.cat))}function Vh(n){let t=n.dims;if(!t)return"";let e=it("d_len"),i=it("d_wid"),s=it("d_hgt");return t.k==="box"?`${Dt(t.a)} \xD7 ${Dt(t.b)} \xD7 ${Dt(t.h)}`:t.k==="bar"?`${e} ${Dt(t.L)} \xD7 ${i} ${Dt(t.w)} \xD7 ${s} ${Dt(t.h)}`:t.k==="wall"?`${e} ${Dt(t.L)} \xD7 ${it("d_thk")} ${Dt(t.t)} \xD7 ${s} ${Dt(t.h)}`:rt.elevationDetails&&t.k==="slab"?`${e} ${Dt(t.L)} \xD7 ${i} ${Dt(t.w)} \xD7 ${it("d_thk")} ${Dt(t.h)}`:t.k==="poly"?it(rt.elevationDetails&&t.tall?"d_polyH":"d_polyT",Dt(t.h)):t.k==="cyl"?`${it("d_dia")} ${Dt(t.d)}${rt.elevationDetails&&t.dt?" \u2192 "+Dt(t.dt):""} \xD7 ${s} ${Dt(t.h)}`:t.k==="pline"?it("d_plineL",Dt(t.L),Dt(t.w),Dt(t.h)):""}function dM(n,t,e){let i=l=>{let c=0,h=0,d=0,u=0;return l.forEach((f,m)=>{let x=l[(m+1)%l.length],g=Math.hypot(x[0]-f[0],x[1]-f[1]);c+=f[0]*x[1]-x[0]*f[1],h+=g,g>d&&(d=g,u=m)}),{a:Math.abs(c)/2,l:h,m:d,k:u}},s=i(n),r=(t||[]).map(i);if(!r.length&&s.m>0){let l=n[s.k],c=n[(s.k+1)%n.length],h=(c[0]-l[0])/s.m,d=(c[1]-l[1])/s.m,u=1/0,f=-1/0,m=1/0,x=-1/0;for(let _ of n){let y=_[0]*h+_[1]*d,R=_[1]*h-_[0]*d;u=Math.min(u,y),f=Math.max(f,y),m=Math.min(m,R),x=Math.max(x,R)}let g=f-u,p=x-m,v=s.a/(g*p||1);if(v>.97||g>p*4&&v>.9)return e>p?{k:"wall",L:g,t:p,h:e}:{k:"slab",L:Math.max(g,p),w:Math.min(g,p),h:e}}let o=r.reduce((l,c)=>l-c.a,s.a),a=r.reduce((l,c)=>l+c.l,s.l);return{k:"poly",h:e,tall:e>2*o/(a||1)}}function fM(n,t){let e=n.map(a=>a[0]),i=n.map(a=>a[1]),s=Math.max(...e)-Math.min(...e),r=Math.max(...i)-Math.min(...i),o=vh(n,e);return n.length===4&&o>0&&r-o<s?o>t?{k:"wall",L:s,t,h:o}:{k:"slab",L:Math.max(s,t),w:Math.min(s,t),h:o}:{k:"box",a:s,b:t,h:r}}var on=n=>(n<0?"\u2212":"+")+Math.abs(n).toFixed(2);function pM(n){if(!n.z)return[];let t=n.base+n.z[0]/1e3,e=n.base+n.z[1]/1e3,i=r=>hi(Math.round((r-n.gnd)*1e3)),s=[it("elevAbs",on(t),on(e)),it("elevRel",i(t),i(e),on(n.gnd))];return n.rec.drape||s.push(it("elevOwn",hi(n.z[0]),hi(n.z[1]),on(n.rec.z0Abs)+(n.rec.levelAssumed?it("assumed"):""))),s}var Yf={door:["Door","\u95E8"],window:["Window","\u7A97"],louver:["Louvre","\u767E\u53F6"]};function mM(n){let t=Yf[n.kind]||Yf.window,e=_n()?n.note||t[1]:t[0];return`${n.type?n.type+" ":""}${e} ${Dt(n.w)} \xD7 ${Dt(n.h)} mm`}var Na=new URLSearchParams(location.search);Sh(Na.get("lang")==="zh"?"zh":"en");var bp;try{bp=localStorage.getItem("rebar-viewer-theme")}catch{}xr.dataset.theme=Na.get("theme")==="light"||!Na.has("theme")&&bp==="light"?"light":"dark";var Qe=()=>xr.dataset.theme==="light",Sp=matchMedia("(pointer: coarse)").matches,oe=tt("view"),Fa=tt("overlay"),fr=Fa.getContext("2d"),Zf=Vi(".model-viewport"),vs=Vi(".scene"),xe=new aa({canvas:oe,antialias:!0,alpha:!0,stencil:rt.terrainGrid});xe.setPixelRatio(Math.min(devicePixelRatio||1,Sp?1.5:2));xe.outputColorSpace=$e;xe.toneMapping=sh;xe.toneMappingExposure=1;xe.shadowMap.enabled=!Sp;xe.shadowMap.type=ih;xe.localClippingEnabled=!0;xe.setClearColor(0,0);var ru=document.createElement("div");ru.className="labels";Fa.after(ru);var Fn=new sr,gM=new ir(xe);Fn.environment=gM.fromScene(new va,.04).texture;Fn.environmentIntensity=.45;var Qt=new De(38,1,.3,8e3),yn=new nr(-1,1,1,-1,.1,8e3),Ee=Qt;Fn.add(new ua(14937590,12033914,1.1));var Ne=new pa(16774112,2.6),Aa=new D(-160,260,140).normalize();Ne.castShadow=!0;Ne.shadow.mapSize.set(4096,4096);Ne.shadow.bias=-4e-4;rt.adaptiveShadows?(Ne.shadow.normalBias=.05,xe.shadowMap.autoUpdate=!1):(Ne.position.set(-160,260,140),Ne.shadow.normalBias=.03,Object.assign(Ne.shadow.camera,{left:-230,right:230,top:160,bottom:-160,near:10,far:900}));var qa=()=>{rt.adaptiveShadows&&(xe.shadowMap.needsUpdate=!0)};Fn.add(Ne,Ne.target);function xM(n){let t=n.getCenter(new D),e=[];for(let c of[n.min.x,n.max.x])for(let h of[n.min.y,n.max.y])for(let d of[n.min.z,n.max.z])e.push(new D(c,h,d).sub(t));let i=new D().crossVectors(new D(0,1,0),Aa).normalize(),s=new D().crossVectors(Aa,i).normalize(),r=1,o=1,a=1;for(let c of e)r=Math.max(r,Math.abs(c.dot(i))),o=Math.max(o,Math.abs(c.dot(s))),a=Math.max(a,Math.abs(c.dot(Aa)));Ne.target.position.copy(t),Ne.position.copy(t).addScaledVector(Aa,a+60),Object.assign(Ne.shadow.camera,{left:-r-2,right:r+2,top:o+2,bottom:-o-2,near:10,far:2*a+120}),Ne.shadow.camera.updateProjectionMatrix(),Ne.target.updateMatrixWorld(),Ne.updateMatrixWorld();let l=2*Math.max(r,o)/4096;Ne.shadow.normalBias=l*1.3,Ne.shadow.bias=-l*.9/(2*a+110),qa()}var ui=[new D(1,0,0),new D(0,0,-1),new D(0,1,0)],Ya=["X","Y","Z"],pr=1e7,gs=[new dn(new D(1,0,0),pr),new dn(new D(-1,0,0),pr)],Mt={enabled:!1,axis:2,position:1500,thickness:300,side:"less"},ou=0;function br(){if(!Mt.enabled)return null;let n=Mt.position,t=Mt.thickness/2;return{lo:Mt.side==="less"?-1/0:Mt.side==="more"?n:n-t,hi:Mt.side==="more"?1/0:Mt.side==="less"?n:n+t}}function au(){let n=br(),t=Mt.axis;n?(n.lo===-1/0?gs[0].set(ui[t],pr):gs[0].set(ui[t],-n.lo/1e3),n.hi===1/0?gs[1].set(ui[t],pr):gs[1].set(ui[t].clone().negate(),n.hi/1e3)):(gs[0].set(ui[0],pr),gs[1].set(ui[0],pr)),ou++,qa()}var Oa=(n,t)=>ui[t].dot(n)*1e3;function gr(n){let t=br();if(!t)return!0;let e=Oa(n,Mt.axis);return e>=t.lo-1&&e<=t.hi+1}function io(n){let t=br();if(!t)return!0;let e=ui[Mt.axis],i=e.x+e.y+e.z,s=["x","y","z"][Mt.axis===0?0:Mt.axis===1?2:1],r=n.min[s]*i*1e3,o=n.max[s]*i*1e3;return r>o&&([r,o]=[o,r]),o>=t.lo-1&&r<=t.hi+1}var Ep=new Set,Sn=n=>(n.clippingPlanes=gs,n.clipShadows=!0,Ep.add(n),n),$f=n=>Sn(Object.assign(new li({colorWrite:!1,depthWrite:!1,depthTest:!1,side:ke}),{stencilWrite:!0,stencilRef:n,stencilWriteMask:n,stencilFunc:Jo,stencilZPass:ff})),wp=[$f(1),$f(2)],lu=(n,t)=>Object.assign(n,{stencilWrite:!0,stencilRef:t,stencilFuncMask:t,stencilWriteMask:0,stencilFunc:mf}),Za=lu(Sn(new li({color:9074774,side:ke,depthWrite:!1})),1);Za.stencilFunc=pf;Za.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 gl_Position.z = gl_Position.w * 0.9999999;`)};var co=[],Tp=[],Jf=rt.surfaceLift,Qr=new Map,wh={ramp:-2,stair:-1,rwall:1,beam:2,gbeam:3,ped:4,slab:5,roof:6,blind:7};function _M(n){n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPeb;`).replace("#include <project_vertex>",`#include <project_vertex>
 vPeb = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPeb;
vec2 pebH(vec2 p) { p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 an = abs(normalize(cross(dFdx(vPeb), dFdy(vPeb)))); vec2 q = (an.y > 0.6 ? vPeb.xz : an.x > an.z ? vPeb.zy : vPeb.xy) / 0.03; vec2 ce = mod(floor(q), 512.0), fr = fract(q);
  float d1 = 9.0, d2 = 9.0; vec2 id = vec2(0.0);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 g = vec2(float(i), float(j)); vec2 o = pebH(ce + g) * 0.8 + 0.1; float d = length(g + o - fr); if (d < d1) { d2 = d1; d1 = d; id = ce + g; } else if (d < d2) d2 = d; }
  float shade = (0.72 + 0.5 * pebH(id + 7.0).x) * mix(0.35, 1.0, smoothstep(0.0, 0.22, d2 - d1)) * (1.08 - 0.35 * d1);
  float px = max(length(dFdx(q)), length(dFdy(q))); diffuseColor.rgb *= mix(shade, 0.86, smoothstep(0.35, 1.2, px)); }`)}}function yM(n,t){var r;let e=n+"|"+(t||"");if(Qr.has(e))return Qr.get(e);let i=new Xt(t||((r=an[n])==null?void 0:r[2])||"#cccccc"),s;if(n==="glass"?s=new Ue({color:i,roughness:.08,metalness:.65,envMapIntensity:1.6}):n==="fence"?s=new Ue({color:i,roughness:.6,metalness:.4,transparent:!0,opacity:.35,depthWrite:!1,side:ke}):n==="lamp"?s=new Ue({color:i,emissive:i,emissiveIntensity:.6}):["frame","door","louver","rollup","rail","post","gate","light","rod","cladding"].includes(n)||n==="cam"&&rt.terrainGrid?s=new Ue({color:i,roughness:.45,metalness:.55}):n==="road"?s=new Ue({color:i,roughness:.95,metalness:0}):rt.terrainGrid&&["cont","tank","hyd","sign"].includes(n)?s=new Ue({color:i,roughness:.62,metalness:.12}):n==="equip"?s=new Ue({color:i,roughness:.55,metalness:.3}):s=new Ue({color:i,roughness:.88,metalness:0}),n==="pebble"&&_M(s),wh[n]&&(s.polygonOffset=!0,s.polygonOffsetFactor=wh[n]*.02,s.polygonOffsetUnits=wh[n]),["road","yard","fill","gravel","green","paving","parking","marking"].includes(n)){s.userData.groundLike=!0;let o=n==="marking"?i.r>.8&&i.b>.7?3:2:n==="parking"?1:0;(!rt.terrainGrid||o)&&(s.polygonOffset=!0,s.polygonOffsetFactor=rt.terrainGrid||o>1?0:o?.5:1,s.polygonOffsetUnits=o?-3*o:1)}return rt.terrainGrid&&Ea.has(n)&&lu(s,2),n==="fill"&&(s.userData.fill0=i.getHex(),Ap(s)),s.userData.baseOpacity=s.opacity,s.userData.baseTransparent=s.transparent,s.userData.baseDepthWrite=s.depthWrite,Sn(s),Qr.set(e,s),s}function Ap(n){n.color.set(n.userData.fill0),Qe()||n.color.multiplyScalar(.2)}function Rp(){for(let n of Qr.values())n.userData.fill0!==void 0&&Ap(n);for(let[n,t]of Gh)n.userData.fill0!==void 0&&Cp(t)}function Cp(n){n.color.copy(bn.color),n.transparent=at.under,n.opacity=at.under?.02:1,n.depthWrite=!at.under,n.needsUpdate=!0}var Gh=new Map,Kf=new Map,jf=new Map;function Qf(n){var e;let t=Gh.get(n);return t||(t=n.clone(),t.transparent=!0,t.opacity=Math.min((e=n.userData.baseOpacity)!=null?e:n.opacity,.13),t.depthWrite=!1,n.userData.fill0!==void 0&&Cp(t),Sn(t),Gh.set(n,t)),t}var vM=new Xt("#ffc94d");function MM(n){let t=Kf.get(n);return t||(t=n.clone(),t.color=n.color.clone().lerp(vM,.6),t.emissive=new Xt("#4a3300"),t.emissiveIntensity=1,t.transparent=!1,t.opacity=1,t.depthWrite=!0,t.side=ke,t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-4,Sn(t),Kf.set(n,t)),t}function Ba(n){let t=jf.get(n);return t||(t=Sn(new Ue({color:new Xt(n),roughness:.7,metalness:.1})),t.userData.baseOpacity=1,jf.set(n,t)),t}var cu=Sn(new Di({color:2830131,transparent:!0,opacity:.38})),bM=Sn(new Di({color:2830131,transparent:!0,opacity:.06,depthWrite:!1})),SM=Sn(new Di({color:2830131,transparent:!0,opacity:.015,depthWrite:!1})),EM=Sn(new Di({color:9063168,transparent:!0,opacity:.95})),Ms=window.SITE||(rt.terrainGrid?{}:{origin:rt.origin}),Xn=rt.terrainGrid?{...rt.origin,...Ms.origin||{}}:Ms.origin,Ra=ci.degToRad(rt.terrainGrid?Xn.rotDeg||0:Xn.rotDeg),ln=rt.datum,_p,Un=(_p=Ms.fence)!=null&&_p.x1?Ms.fence:rt.fence;function Ip(n,t){let e=n-Xn.E0,i=t-Xn.N0,s=e*Math.cos(Ra)+i*Math.sin(Ra),r=-e*Math.sin(Ra)+i*Math.cos(Ra);return[s,-r]}var hu=rt.terrainGrid?Gf(Ms):null,yp,vp,tn=(vp=(yp=rt).terrainFor)==null?void 0:vp.call(yp,{SITE:Ms,O:Xn,siteXZ:Ip,baseGround:(n,t)=>Wf(hu,n,t)}),mi=tn==null?void 0:tn.groundAbs,wM=rt.terrainGrid?(()=>{let n=1/0,t=-1/0;for(let e=0;e<=80;e++)for(let i=0;i<=140;i++){let s=mi(Un.x0+(Un.x1-Un.x0)*e/80,Un.y0+(Un.y1-Un.y0)*i/140);n=Math.min(n,s),t=Math.max(t,s)}return[n,t]})():null,pn=[],Vt=[],$a=[],Ja=[],Wh=[],TM=/井盖(?!板企口)|井.{0,6}盖板(?!企口|台阶)/,AM=/企口|搁盖板|封头盖|井壁|顶板|底板/,RM=n=>an[n.c]?rt.terrainGrid&&n.c==="yard"&&/土堤/.test(n.n||"")?"fill":rt.terrainGrid&&["drain","trench","pit","ffc","slab"].includes(n.c)&&n.n&&TM.test(n.n)&&!AM.test(n.n)?"tcover":n.c:"slab",CM=new Set(rt.outlined),IM=15e3,Pp=.06,Xh=10,qh=new Map;function Yh(n){let t=1/0,e=1/0,i=-1/0,s=-1/0,r=(o,a,l=0)=>{t=Math.min(t,o-l),e=Math.min(e,a-l),i=Math.max(i,o+l),s=Math.max(s,a+l)};if(n.k==="box")r(n.x[0],n.y[0]),r(n.x[1],n.y[1]);else if(n.k==="cyl")r(n.x,n.y,n.r);else if(n.k==="poly")for(let o of n.pts)r(o[0],o[1]);else for(let o of n.p||[])r(o[0],o[1],(n.w||n.t||0)/2);return[t,e,i,s]}function PM(n){let t=n.filter(o=>{var a;return o.k==="inst"&&o.of&&((a=o.at)==null?void 0:a.length)}),e=new Map,i=[],s=[],r=o=>{let a=[1/0,1/0,-1/0,-1/0];for(let l of o)a[0]=Math.min(a[0],l[0]),a[1]=Math.min(a[1],l[1]),a[2]=Math.max(a[2],l[2]),a[3]=Math.max(a[3],l[3]);return a};for(let o of t){let a=Array.isArray(o.of)?o.of:[o.of],l=r(a.map(Yh)),c=o.ids||null,h=null;if(!c){let u=o.at.map(m=>Math.round(m[0])+","+Math.round(m[1])).join(";"),f=s.find(m=>m.sig===u&&l[0]<=m.bb[2]+3e3&&l[2]>=m.bb[0]-3e3&&l[1]<=m.bb[3]+3e3&&l[3]>=m.bb[1]-3e3);f?f.bb=r([f.bb,l]):(f={sig:u,bb:l.slice(),key:"f"+s.length},s.push(f)),h=f.key}let d=o.at.map((u,f)=>{var _;let m=c&&c[f]!=null?String(c[f]):"",x=((_=o.idsEn)==null?void 0:_[f])||"",g=m?"u|"+m:h+"|"+f,p=e.get(g),v=[l[0]+u[0],l[1]+u[1],l[2]+u[0],l[3]+u[1]];if(!p)p={uid:m,uidEn:x,bb:v,row:tp(m),els:[]},e.set(g,p),i.push(p);else{let y=r([p.bb,v]);y[2]-y[0]>45e3||y[3]-y[1]>45e3?(p={uid:m,uidEn:x,bb:v,row:tp(m),els:[]},i.push(p)):p.bb=y}return p});o.units=d}return i}function tp(n){let t=/(?:^|[^A-Za-z0-9])([A-K])(?=[-_ .]?\d|[^A-Za-z0-9]|$)/.exec(n||"");return t?t[1]:""}var LM={bess:[[/^BAT-/,"{0} \u53F0\u7535\u6C60\u8231","battery container"],[/^BF-/,"{0} \u5757\u7B4F\u677F","raft"]],pcs:[[/^MVS-/,"{0} \u53F0","unit"]],auxtr:[[/^AUX/,"{0} \u53F0","unit"]],dg:[[/^DG-/,"{0} \u53F0\u67F4\u53D1","genset"],[/^TANK-/,"{0} \u5EA7\u6CB9\u7F50","fuel tank"]],ctrlbox:[[/^PB-/,"{0} \u53F0 0.4 kV \u914D\u7535\u7BB1","0.4 kV panel"],[/^OLDB-/,"{0} \u53F0\u7167\u660E\u63A7\u5236\u7BB1","lighting panel"]],lights:[[/^LP-/,"{0} \u6839\u706F\u6746","lighting pole"]],rods:[[/-LR\d/,"{0} \u6839\u907F\u96F7\u9488","lightning rod"]],cams:[[/^TV/,"{0} \u4E2A\u6444\u50CF\u673A\u4F4D","CCTV position"],[/-TC\d/,"{0} \u5EA7\u70ED\u6210\u50CF\u5854","thermal tower"]],ffcivil:[[/^HYD-/,"{0} \u4E2A\u6D88\u706B\u6813","hydrant"],[/^FM\d/,"{0} \u95E8\u6C34\u70AE","monitor"],[/^(S|PS)\d/,"{0} \u4E2A\u652F\u58A9","plinth"]],drainwell:[[/^(RW|SW|CW|OIL|PRV|SK)-?\d/,"{0} \u5EA7\u4E95","well / manhole"]]};function za(n,t){return(LM[n.id]||[]).map(([e,i,s])=>{let r=t.filter(o=>o.els.length&&e.test(o.uid)).length;return r?_n()?i.replace("{0}",Dt(r)):`${Dt(r)} ${s}${r>1?"s":""}`:""}).filter(Boolean).join(" \xB7 ")}function Lp(n,t=!1){var L;let e={id:n.id,name:n.name||n.id,nameEn:n.nameEn||"",isSite:t,data:n,group:new Ai,elements:[],bbox:new Te,label:null,cats:new Map,groups:new Map,units:[],order:(L=n.order)!=null?L:99},i=e.group;i.name=n.id;let s={E:Xn.E0,N:Xn.N0,rotDeg:Xn.rotDeg},r=rt.terrainGrid?{...s,...n.anchor||{}}:n.anchor||s,o=rt.terrainGrid&&(n.drape===!0||t&&n.drape!==!1);e.drape=o;let[a,l]=Ip(r.E,r.N),c=ci.degToRad(rt.terrainGrid?(r.rotDeg||0)-(Xn.rotDeg||0):r.rotDeg-Xn.rotDeg),h=Math.cos(c),d=Math.sin(c),u=tn==null?void 0:tn.groundForRecord(n),f=(E,P)=>u(a*1e3+E*h-P*d,-l*1e3+E*d+P*h),m=null;if(rt.terrainGrid&&!o&&(m=typeof r.z0Abs=="number"&&Number.isFinite(r.z0Abs)?r.z0Abs:null,m===null)){let E=[1/0,1/0,-1/0,-1/0];for(let P of n.items||[]){let U=P.k==="inst"?null:Yh(P);U&&Number.isFinite(U[0])&&(E[0]=Math.min(E[0],U[0]),E[1]=Math.min(E[1],U[1]),E[2]=Math.max(E[2],U[2]),E[3]=Math.max(E[3],U[3]))}m=Math.round((f(Number.isFinite(E[0])?(E[0]+E[2])/2:0,Number.isFinite(E[1])?(E[1]+E[3])/2:0)+.15)*1e3)/1e3,e.levelAssumed=!0,Wh.push(n.id+" \u2192 EL. +"+m.toFixed(3))}e.z0Abs=m,i.position.set(a,!rt.terrainGrid||o?0:m-ln,l),i.rotation.y=c;let x=n.types||{},g=n.finish||{},p=new Map,v=(E,P)=>{let U=E+"|"+(P||""),H=p.get(U);return H||(H={cat:E,color:P,b:new Ni(4096)},p.set(U,H)),H.b},_=[],y=(E,P)=>{if(!rt.terrainGrid)return v(E,P);let U=E+"|"+(P||""),H=qh.get(U);return H||(H={cat:E,color:P,b:new Ni},qh.set(U,H)),_.includes(H)||(H.b.reset(),_.push(H)),H.b},R=E=>E&&typeof g[E]=="string"&&g[E][0]==="#"?g[E]:null,T=E=>(E.color?E.color[0]==="#"?E.color:R(E.color):null)||R(E.c)||(["wall","parapet"].includes(E.c)?R("wall"):null)||null,A=(E,P={})=>{var $;_=[];let U=RM(E),H=E.z?E.z[1]-E.z[0]:0,F={cat:U,dims:null,opens:null};if(E.k==="wall"){let st={wall:y(U,T(E))};for(let nt of uM)st[nt]=!rt.terrainGrid||($=E.open)!=null&&$.length?y(nt,nt==="frame"?g.frame:nt==="door"?g.door:null):null;return F.dims={k:"wall",L:Math.round(E.L0||Math.hypot(E.p[1][0]-E.p[0][0],E.p[1][1]-E.p[0][1])),t:E.t0||E.t||E.w,h:H},F.opens=(E.open||[]).map(nt=>nt.type||"?"),Df(st,E,x,P),F}let V=y(U,T(E)),N=V.begin(),q=!t||CM.has(U);if(E.k==="box")Cf(V,E.x[0],E.x[1],E.y[0],E.y[1],E.z[0],E.z[1]),F.dims={k:"box",a:Math.round(E.x[1]-E.x[0]),b:Math.round(E.y[1]-E.y[0]),h:Math.round(H)};else if(E.k==="bar")Ge(V,E.p[0],E.p[1],E.w,E.z[0],E.z[1]),F.dims={k:"bar",L:Math.round(E.L0||Math.hypot(E.p[1][0]-E.p[0][0],E.p[1][1]-E.p[0][1])),w:E.w0||E.w,h:H};else if(E.k==="poly")Pf(V,E.pts,E.holes,E.z[0],E.z[1],q),F.dims=rt.elevationDetails?dM(E.pts,E.holes,H):{k:"poly",h:H};else if(E.k==="vpanel")If(V,E.p[0],E.p[1],E.prof,E.off,E.t,q),F.dims=rt.elevationDetails?fM(E.prof,Math.abs(E.t)):{k:"poly",h:H};else if(E.k==="cyl")Lf(V,E.x,E.y,E.r,E.z[0],E.z[1],rt.terrainGrid&&E.rt?12:E.r>1500?40:rt.terrainGrid&&E.r<160?8:16,rt.terrainGrid?q&&E.r>=200:!t,rt.terrainGrid&&E.rt||E.r),F.dims={k:"cyl",d:E.r*2,dt:E.rt?E.rt*2:0,h:H};else if(E.k==="pline"){let st=0;for(let nt=0;nt+1<E.p.length;nt++)Ge(V,E.p[nt],E.p[nt+1],E.w,E.z[0],E.z[1],0,null,0,!t||U!=="fence"),st+=Math.hypot(E.p[nt+1][0]-E.p[nt][0],E.p[nt+1][1]-E.p[nt][1]);F.dims={k:"pline",L:Math.round(st),w:E.w,h:H}}return V.end(N,P),F};if(rt.terrainGrid){i.updateMatrixWorld(!0);let E=new Te,P=new D,U=(N,q,$,st,nt,At,Y,K)=>{let dt={id:Vt.length,rec:e,cat:N.cat,layer:an[N.cat][0],n:q.n||"",nEn:q.nEn||"",uid:(K==null?void 0:K.uid)||"",uidEn:(K==null?void 0:K.uidEn)||"",unit:K||null,z:q.z,base:At,gnd:Y,dims:N.dims,opens:N.opens,parts:[],eparts:[],box:new Te,hidden:!1,color:null,colorMeshes:null};Vt.push(dt),e.elements.push(dt),K&&K.els.push(dt);for(let{cat:ht,color:Rt,b:Ut}of _)v(ht,Rt).append(Ut,$,st,nt,dt.id);return E.isEmpty()||dt.box.copy(E).translate(P.set($,st,nt)).applyMatrix4(i.matrixWorld),dt},H=()=>{E.makeEmpty();for(let{b:N}of _)N.expandBox(E)};e.units=PM(n.items||[]);let F=new Sa;for(let N of n.items||[]){if(N.k==="inst"){if(!N.units)continue;for(let At of Array.isArray(N.of)?N.of:[N.of]){let Y={...At,c:At.c||N.c,n:At.n||N.n,nEn:At.nEn||(At.n?"":N.nEn),color:At.color||N.color},K=A(Y);H(),N.at.forEach(([dt,ht,Rt=0],Ut)=>{var z;let Nt=N.units[Ut],he=(z=Nt.g)!=null?z:Nt.g=f((Nt.bb[0]+Nt.bb[2])/2,(Nt.bb[1]+Nt.bb[3])/2),Yt=(o?he:m)+Rt/1e3,_e=U(K,Y,dt/1e3,o?Yt-ln:Rt/1e3,-ht/1e3,Yt,he,Nt);F.add(Y,K.cat,_e.id,dt,ht,(nn,Zt)=>(Yt-f(nn,Zt))*1e3)})}continue}let q=A(N),$=Yh(N),st=f(($[0]+$[2])/2,($[1]+$[3])/2);if(o){let At=Math.max($[2]-$[0],$[3]-$[1])>Xh*1e3,Y=(K,dt)=>f(K*1e3,-dt*1e3)-ln;if(At)for(let K of _){let dt=K.b,ht=dt.refine(Xh,K.r||(K.r=new Ni));K.b=ht,K.r=dt}for(let K of _)K.b.lift(Y)}H();let nt=U(q,N,0,0,0,o?st:m,st,null);F.add(N,q.cat,nt.id,0,0,o?null:(At,Y)=>(m-f(At,Y))*1e3)}let V=performance.now();DM(e,F.run(),f),Dp+=performance.now()-V}else{let E=[];for(let P of n.items||[])if(P.k==="inst")for(let[U,H]of P.at){let F=JSON.parse(JSON.stringify(P.of));F.c=F.c||P.c,F.n=F.n||P.n,F.k==="box"?(F.x=[F.x[0]+U,F.x[1]+U],F.y=[F.y[0]+H,F.y[1]+H]):F.k==="cyl"&&(F.x+=U,F.y+=H),E.push(F)}else E.push(P);for(let P of E){let U=A(P,{eid:Vt.length}),H={id:Vt.length,rec:e,cat:U.cat,layer:an[U.cat][0],n:P.n||"",nEn:P.nEn||"",z:P.z,dims:U.dims,opens:U.opens,parts:[],eparts:[],box:new Te,hidden:!1,color:null,colorMeshes:null};Vt.push(H),e.elements.push(H)}}let C=new Map;for(let{cat:E,color:P,b:U}of p.values()){let H=U.toGeometry();if(!H)continue;let F=yM(E,P),V=new $t(H,F),N=an[E][0],q=rt.terrainGrid?U.ranges:U.ranges.map(([$,st,nt])=>[$,st,nt.eid,nt.op||null]);V.userData={kind:"base",rec:e,layer:N,cat:E,baseMat:F,origIndex:H.index.array.slice(),ranges:q,cur:q},Jf[E]&&(V.position.y=Jf[E]),V.castShadow=!["yard","fill","gravel","road","marking","parking","paving","green","fence"].includes(E),V.receiveShadow=!0,i.add(V),$a.push(V);for(let $ of q)Vt[$[2]].parts.push({mesh:V,s:$[0],e:$[1],op:$[3]});U.ne&&(C.has(N)||C.set(N,[]),C.get(N).push(U))}for(let[E,P]of C){let U=P.reduce((nt,At)=>nt+At.ne,0),H=new Float32Array(U),F=0,V=[];for(let nt of P){let At=F/3;for(let Y of nt.eranges)V.push([Y[0]+At,Y[1]+At,rt.terrainGrid?Y[2]:Y[2].eid]);H.set(nt.E.subarray(0,nt.ne),F),F+=nt.ne,nt.E=null}let N=U/3,q=new Uint32Array(N);for(let nt=0;nt<N;nt++)q[nt]=nt;let $=new Re;$.setAttribute("position",new ve(H,3)),$.setIndex(new ve(q,1)),$.computeBoundingSphere();let st=new Wr($,cu);st.userData={kind:"edge",rec:e,layer:E,origIndex:q.slice(),ranges:V,cur:V},i.add(st),Ja.push(st);for(let nt of V)Vt[nt[2]].eparts.push({line:st,s:nt[0],e:nt[1]})}Fn.add(i),i.updateMatrixWorld(!0);let M=new Te,b=new D;for(let E of e.elements){if(!rt.terrainGrid){M.makeEmpty();for(let P of E.parts){let U=P.mesh.geometry.attributes.position.array,H=P.mesh.userData.origIndex,F=1/0,V=-1;for(let N=P.s;N<P.e;N++){let q=H[N];q<F&&(F=q),q>V&&(V=q)}P.v0=F,P.v1=V;for(let N=F;N<=V;N++)b.set(U[N*3],U[N*3+1],U[N*3+2]),M.expandByPoint(b)}M.isEmpty()||E.box.copy(M).applyMatrix4(i.matrixWorld)}E.box.isEmpty()||e.bbox.union(E.box),e.cats.has(E.cat)||e.cats.set(E.cat,[]),e.cats.get(E.cat).push(E)}if(rt.equipmentRows){let E=new Map;for(let U of e.units)U.row&&U.els.length&&(E.has(U.row)||E.set(U.row,[]),E.get(U.row).push(U));let P=E.size>1;if(P)for(let U of[...E.keys()].sort()){let H=E.get(U).sort((F,V)=>F.uid.localeCompare(V.uid,"en",{numeric:!0}));e.groups.set("row:"+U,{key:"row:"+U,row:U,units:H,els:H.flatMap(F=>F.els)})}for(let U of qf){let H=(e.cats.get(U)||[]).filter(F=>{var V;return!P||!((V=F.unit)!=null&&V.row)});H.length&&e.groups.set(U,{key:U,cat:U,els:H})}e.rows=P}else for(let E of qf)e.cats.has(E)&&e.groups.set(E,{key:E,cat:E,els:e.cats.get(E)});return pn.push(e),e}var Dp=0;function DM(n,t,e){if(n.openings=t,!t.length)return;let i=new Map;for(let s of t){let r=Vt[s.id].layer;i.has(r)||i.set(r,[]),i.get(r).push(s)}for(let[s,r]of i){let o=new Ni(256),a=new Ni(256);for(let h of r){let d=o.begin(),u=h.pts.map(f=>new qt(f[0],f[1]));for(let f of Wn.triangulateShape(u,[]))o.tri(...f.map(m=>[h.pts[m][0]/1e3,0,-h.pts[m][1]/1e3]),[0,1,0]);o.end(d,h.id)}o.refine(Xh,a),a.lift((h,d)=>e(h*1e3,-d*1e3)-ln);let l=a.ranges,c=a.toGeometry();c&&wp.forEach((h,d)=>{var m;let u=d?new Re:c;if(d){for(let x in c.attributes)u.setAttribute(x,c.attributes[x]);u.setIndex(c.index.clone()),u.boundingSphere=c.boundingSphere,u.boundingBox=c.boundingBox}let f=new $t(u,h);if(f.renderOrder=-10,f.position.set(n.group.position.x,d?0:-Pp,n.group.position.z),f.rotation.y=n.group.rotation.y,f.userData={kind:"hole",rec:n,layer:s,origIndex:u.index.array.slice(),ranges:l,cur:l},Fn.add(f),co.push(f),!d){let x=new $t(u,Za);x.renderOrder=5,x.position.copy(f.position),x.rotation.copy(f.rotation),x.userData={hole:f},Fn.add(x),Tp.push(x)}for(let x of l)((m=Vt[x[2]]).hparts||(m.hparts=[])).includes(f)||Vt[x[2]].hparts.push(f)})}}var Gi=[];function Ca(n,t,e,i,{els:s,box:r,size:o=0,ids:a=null,short:l=""}){let c=document.createElement("div");c.className="blabel",c.style.display="none",ru.append(c),Gi.push({div:c,kind:t,rec:n,ids:a,els:s,box:r,pts:i,live:i,size:o,text:e,short:l,shown:"",visible:!1,stay:null})}function UM(n){let t=uu+"|"+ou;if(n.liveKey===t)return n.live.length>0;let e=zt.size>0&&at.focus==="only",i=s=>(e?zt.has(s.id):Xe(s))&&io(s.box);return n.liveKey=t,n.live=io(n.box)?n.kind===1?n.pts.filter(s=>n.rec.units[s[3]].els.some(i)):n.els.some(i)?n.pts:[]:[],n.live.length>0}function Up(){if(!rt.equipmentRows){for(let t of ho){if(t.bbox.isEmpty())continue;let e=t.bbox,i=[[(e.min.x+e.max.x)/2,e.max.y+2,(e.min.z+e.max.z)/2,0]],s=(e.max.x-e.min.x)*(e.max.z-e.min.z)*(e.max.y-e.min.y)*(t.cats.has("wall")||t.cats.has("roof")?1:.4);Ca(t,0,()=>Fe(t),i,{els:t.elements,box:e,size:s})}return}for(let t of pn){if(t.isSite||t.bbox.isEmpty())continue;let e=t.bbox,i=[...t.groups.values()].flatMap(h=>h.els),s=t.units.map((h,d)=>[h,d]).filter(([h])=>h.uid&&h.els.length);if(s.length<=3){Ca(t,0,()=>Fe(t),[[(e.min.x+e.max.x)/2,e.max.y+2,(e.min.z+e.max.z)/2,0]],{els:i,box:e,size:(e.max.x-e.min.x)*(e.max.z-e.min.z)*(e.max.y-e.min.y)*(t.cats.has("wall")||t.cats.has("roof")?1:.4)});continue}let r=new Te,o=s.map(([h,d])=>{r.makeEmpty();for(let u of h.els)r.union(u.box);return[(r.min.x+r.max.x)/2,r.max.y+1,(r.min.z+r.max.z)/2,d,(r.max.x-r.min.x)*(r.max.z-r.min.z)]}),a=o.reduce((h,d)=>h+d[0],0)/o.length,l=o.reduce((h,d)=>h+d[2],0)/o.length,c=h=>Math.hypot(h[0]-a,h[2]-l);Ca(t,1,()=>Fe(t),o.sort((h,d)=>c(h)-c(d)),{els:i,box:e,size:o.reduce((h,d)=>h+d[4],0)})}let n=pn.filter(t=>t.rows).sort((t,e)=>e.units.length-t.units.length)[0];if(n)for(let t of n.groups.values()){if(!t.row)continue;let e=new Te;for(let s of t.els)e.union(s.box);let i=e.max.x-e.min.x>=e.max.z-e.min.z;Ca(n,2,()=>it("rowName",t.row),[[i?e.min.x-4:(e.min.x+e.max.x)/2,e.max.y+1,i?(e.min.z+e.max.z)/2:e.max.z+4,0]],{els:t.els,box:e,ids:()=>t.els.filter(Xe).map(s=>s.id),short:String(t.row)})}}var Ka=matchMedia("(max-width: 767px)"),Np=()=>Ka.matches?20:23,Zh=()=>Ka.matches?11:12,ep=new Map,np=n=>{let t=Zh()+n,e=ep.get(t);return e||(fr.save(),fr.font=`600 ${Zh()}px "Microsoft YaHei","PingFang SC",system-ui,sans-serif`,ep.set(t,e=Math.ceil(fr.measureText(n).width)+(Ka.matches?12:16)),fr.restore()),e},Fp=[...document.querySelectorAll(".toolbar,#measureResult,.view-instructions,.status b,#scaleLabel,#selectionCount,#framePanel,.nav-back,.chrome-note")];function NM(n,t){let e=oe.getBoundingClientRect(),i=o=>o.checkVisibility?o.checkVisibility({checkVisibilityCSS:!0}):o.offsetParent!==null,s=Fp.filter(i).map(o=>o.getBoundingClientRect()).filter(o=>o.width>1&&o.height>1).map(o=>[o.left-e.left,o.top-e.top,o.right-e.left,o.bottom-e.top]);if(!rt.compass)return[...s,oo(n,t)];let r=bu(n,t);return[...s,oo(n,t),...r[0]<4?[]:[r]]}var ip=new le,Op=new us,sp=(n,t,e)=>Math.min(Math.max(n,t),e);function FM(n,t,e,i,s,r){let[o,a,l]=n.live[0],c=t(o,a,l);if(c&&c[0]>=0&&c[0]<=e&&c[1]>=0&&c[1]<=i)return[[c[0],c[1],0]];if(!Op.intersectsBox(n.box))return[];let h=yr(n.box).map(g=>t(g.x,g.y,g.z)),d=c;if(!d||h.includes(null)){let g=n.box.getSize(new D),p=[];for(let v=0;v<=8;v++)for(let _=0;_<=2;_++)for(let y=0;y<=8;y++){let R=t(n.box.min.x+g.x*v/8,n.box.min.y+g.y*_/2,n.box.min.z+g.z*y/8);R&&R[0]>=0&&R[0]<=e&&R[1]>=0&&R[1]<=i&&p.push(R)}if(p.length<4)return[];h.splice(0,8,...p),d=[p.reduce((v,_)=>v+_[0],0)/p.length,p.reduce((v,_)=>v+_[1],0)/p.length]}let u=h.map(g=>g[0]),f=h.map(g=>g[1]),m=[Math.max(0,Math.min(...u)),Math.max(0,Math.min(...f)),Math.min(e,Math.max(...u)),Math.min(i,Math.max(...f))];if(m[2]-m[0]<30||m[3]-m[1]<14)return[];let x=(g,p,v,_,y)=>Math.max(p,_)<=Math.min(v,y)?sp(g,Math.max(p,_),Math.min(v,y)):sp(g,p,v);return[[x(d[0],m[0],m[2],s/2+2,e-s/2-2),x(d[1],m[1],m[3],r/2+2,i-r/2-2),0]]}function OM(n,t,e,i){var r;let s=[];for(let o of n.live){let a=t(o[0],o[1],o[2]);if(!(!a||a[0]<20||a[0]>e-20||a[1]<12||a[1]>i-12)&&!(((r=n.stay)==null?void 0:r[2])!==o[3]&&s.some(l=>Math.hypot(l[0]-a[0],l[1]-a[1])<60))&&(s.push([a[0],a[1],o[3]]),s.length>9))break}return s}var ka=[],rp=[],op=0;function BM(){let n=Ae(),t=Me(),e=Np(),i=[],s=ip.multiplyMatrices(Ee.projectionMatrix,Ee.matrixWorldInverse).elements,r=Ee.matrixWorldInverse.elements;Op.setFromProjectionMatrix(ip);let o=(c,h,d)=>{let u=s[3]*c+s[7]*h+s[11]*d+s[15];return u<=1e-6?null:[((s[0]*c+s[4]*h+s[8]*d+s[12])/u+1)/2*n,(1-(s[1]*c+s[5]*h+s[9]*d+s[13])/u)/2*t]};for(let c of Gi){if(!c.want||!UM(c))continue;let h=c.text(),d=np(h),u;if(c.kind===1)u=OM(c,o,n,t);else if(c.kind===0)u=FM(c,o,n,t,d,e);else{let g=o(...c.live[0]);u=g?[[g[0],g[1],0]]:[]}if(!u.length)continue;let[f,m,x]=c.live[0];i.push({l:c,text:h,kind:c.kind,sel:c.sel,size:c.size,near:Math.round(r[2]*f+r[6]*m+r[10]*x+r[14]),w:d,sw:c.short?np(c.short):0,anchors:u,prev:c.stay})}ka=[];let a=s.some((c,h)=>c!==rp[h]);rp=[...s],a&&(clearTimeout(op),op=setTimeout(Bn,200));let l=new Map(i.length?Vf(i,{W:n,H:t,h:e,ui:NM(n,t),reach:Ka.matches?110:150,stay:a?150:18}).map(c=>[c.it.l,c]):[]);for(let c of Gi){let h=l.get(c);if(c.visible!==!!h&&(c.div.style.display=(c.visible=!!h)?"":"none"),!h)continue;let d=h.short?c.short:h.it.text;c.at=[h.x,h.y],c.w=h.w,c.stay=h.stay,h.lead&&ka.push(h.lead),c.shown!==d&&(c.div.textContent=c.shown=d);let u=`translate(${Math.round(h.x-h.w/2)}px,${Math.round(h.y-e/2)}px)`;c.css!==u+h.w&&(c.css=u+h.w,c.div.style.width=h.w+"px",c.div.style.transform=u)}}function Bp(n){if(ka.length){n.save(),n.lineCap="round";for(let[t,e,i]of[[3.6,3.6,Qe()?"#ffffffd9":"#0b1421d9"],[1.3,2.3,Qe()?"#3f5870":"#c9d9ea"]]){n.strokeStyle=n.fillStyle=i,n.lineWidth=t;for(let[s,r,o,a]of ka)n.beginPath(),n.moveTo(s,r),n.lineTo(o,a),n.stroke(),n.beginPath(),n.arc(s,r,e,0,Math.PI*2),n.fill()}n.restore()}}var bn=rt.terrainGrid?Sn(new Ue({color:14205853,roughness:1,metalness:0,transparent:!1,opacity:1,side:ke})):Sn(new Ue({color:14205853,roughness:1,metalness:0,transparent:!0,opacity:1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}));rt.terrainGrid&&lu(bn,1);var fn=rt.terrainGrid?Xf({FENCE:Un,GRID:hu,GROUND_OUT:IM,DATUM:ln,groundMat:bn,terrain:tn}):rt.makeFlatGround(bn);tn&&(fn.position.y=-Pp,fn.receiveShadow=!0,fn.name="ground",tn.addGround(fn,bn,ln));Fn.add(fn);var zM=performance.now();for(let n of Ms.parts||[])try{Lp(n,!0)}catch(t){console.warn("site part skipped",n.id,t)}for(let n of window.BUILDINGS||[])try{Lp(n)}catch(t){console.warn("building skipped",n.id,t)}qh.clear();rt.equipmentRows&&Up();var zp=performance.now()-zM;Wh.length&&console.info("\u8FD9\u4E9B\u5355\u4F53\u6CA1\u6709\u7ED9 \xB10.000 \u7684\u7EDD\u5BF9\u6807\u9AD8\uFF0C\u6309\u4E2D\u5FC3\u5904\u5730\u9762 +0.15 m \u653E\u7F6E\uFF1A"+Wh.join("\uFF1B"));var bs=new Te;for(let n of pn)bs.union(n.bbox);var Nn=rt.terrainGrid?new Te(new D(Un.x0/1e3,-3,-Un.y1/1e3),new D(Un.x1/1e3,6,-Un.y0/1e3)):null;if(tn)for(let[n,t]of tn.corners)Nn.expandByPoint(new D(n/1e3,0,-t/1e3));var ho=pn.filter(n=>!n.isSite).sort((n,t)=>n.order-t.order),Sr=pn.filter(n=>n.isSite),kM=[...ho,...Sr];tn&&(()=>{fn.geometry.computeBoundingBox();let n=fn.geometry.boundingBox,t=5,e=12,i=[];for(let h of Sr)for(let{box:d}of h.elements)(d.min.x<n.min.x||d.max.x>n.max.x||d.min.z<n.min.z||d.max.z>n.max.z)&&i.push([d.min.x-e,d.max.x+e,d.min.z-e,d.max.z+e]);if(!i.length)return;let s=(h,d,u,f)=>{let m=[];for(let x=h;x>u;x-=t)m.unshift(x-t);for(let x=h;x<d-.01;x+=t)m.push(x);for(let x=d;x<=f+t;x+=t)m.push(x);return m},r=s(n.min.x,n.max.x,Math.min(...i.map(h=>h[0])),Math.max(...i.map(h=>h[1]))),o=s(n.min.z,n.max.z,Math.min(...i.map(h=>h[2])),Math.max(...i.map(h=>h[3]))),a=[];for(let h=0;h+1<o.length;h++)for(let d=0;d+1<r.length;d++){let[u,f,m,x]=[r[d],r[d+1],o[h],o[h+1]],g=(u+f)/2,p=(m+x)/2;if(!(g>n.min.x&&g<n.max.x&&p>n.min.z&&p<n.max.z||!i.some(v=>v[0]<f&&v[1]>u&&v[2]<x&&v[3]>m)))for(let[v,_]of[[u,x],[f,x],[f,m],[u,x],[f,m],[u,m]])a.push(v,mi(v*1e3,-_*1e3)-ln,_)}let l=new Re;l.setAttribute("position",new Ke(a,3)),l.computeVertexNormals();let c=new $t(l,bn);c.receiveShadow=!0,c.name="ground-out",fn.add(c)})();var at={layers:Object.fromEntries(lo.map(([n])=>[n,!0])),soloLayer:null,bldVis:{},solo:null,edges:!0,labels:!0,under:!1,focus:"dim"},dr=n=>n==="struct"||at.layers[n]!==!1,Bi=n=>at.bldVis[n.id]!==!1&&(!at.solo||at.solo===n.id),Xe=n=>!n.hidden&&n.parts.length>0&&dr(n.layer)&&Bi(n.rec),zt=new Set,kp=n=>n.elements.filter(Xe).map(t=>t.id),uo=n=>at.solo?[...n]:[...new Set([...n].map(t=>{var e;return(e=Vt[t])==null?void 0:e.rec}).filter(Boolean))].flatMap(kp),uu=0,ap=!1;function Ia(n){let t=n.userData,e=t.origIndex,i=n.geometry.index,s=i.array,r=0,o=0,a=[];for(let l of t.ranges){l[0]>o&&(s.set(e.subarray(o,l[0]),r),r+=l[0]-o);let c=Vt[l[2]];!c.hidden&&(!c.color||t.kind==="hole")&&(a.push([r,r+l[1]-l[0],l[2],l[3]]),s.set(e.subarray(l[0],l[1]),r),r+=l[1]-l[0]),o=l[1]}e.length>o&&(s.set(e.subarray(o),r),r+=e.length-o),t.cur=a,n.geometry.setDrawRange(0,r),i.needsUpdate=!0}function $h(n,t,e){let i=0;for(let l of e)i+=l[1]-l[0];let s=new Uint32Array(i),r=[],o=0;for(let l of e)s.set(t.subarray(l[0],l[1]),o),r.push([o,o+l[1]-l[0],l[2],l[3]||null]),o+=l[1]-l[0];let a=new Re;for(let l in n.attributes)a.setAttribute(l,n.attributes[l]);return a.setIndex(new ve(s,1)),a.boundingSphere=n.boundingSphere,a.boundingBox=n.boundingBox,{g:a,cur:r}}function Hp(n){var e;(e=n.parent)==null||e.remove(n);let t=n.geometry;for(let i of Object.keys(t.attributes))t.deleteAttribute(i);t.dispose()}var Ha=new Set;function du(n,t){if(n.colorMeshes&&(n.colorMeshes.forEach(Hp),n.colorMeshes=null),n.color=t||null,t){Ha.add(n),n.colorMeshes=[];for(let e of n.parts){let{g:i,cur:s}=$h(e.mesh.geometry,e.mesh.userData.origIndex,[[e.s,e.e,n.id,e.op]]),r=new $t(i,Ba(t));r.userData={kind:"color",rec:n.rec,cur:s,el:n},r.position.copy(e.mesh.position),r.castShadow=e.mesh.castShadow,r.receiveShadow=!0,e.mesh.parent.add(r),n.colorMeshes.push(r)}}else Ha.delete(n);for(let e of n.parts)Ia(e.mesh)}function fu(n,t){n.hidden=t;for(let e of n.parts)Ia(e.mesh);for(let e of n.eparts)Ia(e.line);for(let e of n.hparts||[])Ia(e)}var Pa=[];function HM(){if(Pa.splice(0).forEach(Hp),!zt.size)return;let n=at.focus==="only";if(!n&&!at.solo)return;let t=new Map;for(let i of zt){let s=Vt[i];for(let r of s.parts){let o=r.mesh.id+"|"+(s.color||""),a=t.get(o);a||(a={mesh:r.mesh,color:s.color,ranges:[]},t.set(o,a)),a.ranges.push([r.s,r.e,i,r.op])}}for(let{mesh:i,color:s,ranges:r}of t.values()){r.sort((h,d)=>h[0]-d[0]);let{g:o,cur:a}=$h(i.geometry,i.userData.origIndex,r),l=s?Ba(s):i.userData.baseMat,c=new $t(o,n?l:MM(l));c.position.copy(i.position),c.userData={kind:"overlay",cur:a,rec:i.userData.rec},c.castShadow=i.castShadow,c.receiveShadow=!0,i.parent.add(c),Pa.push(c)}if(!at.edges&&n)return;let e=new Map;for(let i of zt)for(let s of Vt[i].eparts){let r=e.get(s.line);r||(r=[],e.set(s.line,r)),r.push([s.s,s.e,i])}for(let[i,s]of e){s.sort((l,c)=>l[0]-c[0]);let{g:r,cur:o}=$h(i.geometry,i.userData.origIndex,s),a=new Wr(r,n?cu:EM);a.userData={kind:"overlayEdge",cur:o},i.parent.add(a),Pa.push(a)}}function Vp(){for(let a of[...zt])Xe(Vt[a])||zt.delete(a);if(!at.solo)for(let a of uo(zt))zt.add(a);let n=zt.size>0,t=n&&at.focus==="only",e=n&&!at.solo,i=e&&!t,s=new Set(e?[...zt].map(a=>Vt[a].rec):[]),r=i?s:new Set;for(let a of $a){let l=a.userData;a.visible=!t&&dr(l.layer)&&Bi(l.rec),a.material=n&&!r.has(l.rec)?Qf(l.baseMat):l.baseMat}for(let a of co)a.visible=dr(a.userData.layer)&&Bi(a.userData.rec)&&(!e||s.has(a.userData.rec)||a.material!==wp[0]);for(let a of Ja)a.visible=!t&&at.edges&&dr(a.userData.layer)&&Bi(a.userData.rec),a.material=n&&!r.has(a.userData.rec)?i?SM:bM:cu;for(let a of Ha)for(let l of a.colorMeshes)l.visible=!t&&Xe(a),l.material=n&&!zt.has(a.id)?Qf(Ba(a.color)):Ba(a.color);for(let a of Gi)a.want=at.labels&&Bi(a.rec)&&(a.kind<2||dr("equip"));qa(),fn.visible=dr("yard")&&!at.solo;let o=at.under;if(o!==ap){ap=o;for(let a of Qr.values())a.userData.groundLike&&(a.transparent=o||a.userData.baseTransparent,a.opacity=o?a.userData.fill0!==void 0?.02:.28:a.userData.baseOpacity,a.depthWrite=o?!1:a.userData.baseDepthWrite,a.needsUpdate=!0);rt.terrainGrid&&(bn.transparent=o),bn.opacity=o?.22:1,bn.depthWrite=!o,bn.needsUpdate=!0,Rp()}for(let a of Tp)a.visible=a.userData.hole.visible&&fn.visible&&!o&&!Mt.enabled;uu++}function qe({tree:n=!0}={}){Vp(),HM(),tm(),n&&db(),jp(),Bn()}var so=new D(0,1,0),ja=1,pu=new D(.55,.62,.75).normalize(),lp={top:{dir:[0,-1,0],up:[0,0,-1]},bottom:{dir:[0,1,0],up:[0,0,-1]},front:{dir:[0,0,-1],up:[0,1,0]},back:{dir:[0,0,1],up:[0,1,0]},left:{dir:[1,0,0],up:[0,1,0]},right:{dir:[-1,0,0],up:[0,1,0]}},ct={mode:"iso",target:new D,halfH:120},Ae=()=>oe.clientWidth||1,Me=()=>oe.clientHeight||1;function Qa(n){let t=lp[n]||lp.top,e=new D(...t.dir),i=new D(...t.up);return{dir:e,up:i,right:new D().crossVectors(e,i).normalize()}}function Ss(){let n=Ae(),t=Me();if(ct.mode==="iso"){Ee=Qt,Qt.aspect=n/t,Qt.up.copy(so),Qt.lookAt(ct.target);let e=Qt.position.distanceTo(ct.target);Qt.near=Math.max(Math.min(.05,e*.2),e/rt.nearDivisor,bs.isEmpty()?0:Math.min(bs.distanceToPoint(Qt.position)*.6,(Qt.position.y+.06)*.8)),Qt.far=rt.terrainGrid?Math.max(1500,e*3+1200):Math.max(4e3,e*6),Qt.updateProjectionMatrix(),Qt.updateMatrixWorld()}else{Ee=yn;let{dir:e,up:i}=Qa(ct.mode),s=n/t;yn.left=-ct.halfH*s,yn.right=ct.halfH*s,yn.top=ct.halfH,yn.bottom=-ct.halfH,yn.up.copy(i),yn.position.copy(ct.target).addScaledVector(e,-3e3),yn.lookAt(ct.target),yn.near=.1,yn.far=8e3,yn.updateProjectionMatrix(),yn.updateMatrixWorld()}}function Er(n=Ee){n.updateMatrixWorld();let t=n.matrixWorld.elements;return{right:new D(t[0],t[1],t[2]),up:new D(t[4],t[5],t[6]),back:new D(t[8],t[9],t[10])}}function Xi(){return ct.mode==="iso"?2*Qt.position.distanceTo(ct.target)*Math.tan(ci.degToRad(Qt.fov/2))/Me():2*ct.halfH/Me()}function fo(){return{mode:ct.mode,pos:Qt.position.clone(),target:ct.target.clone(),halfH:ct.halfH}}function Yn(n){let t=n.mode!==ct.mode;ct.mode=n.mode,Qt.position.copy(n.pos),ct.target.copy(n.target),ct.halfH=n.halfH,Ss(),t&&(tl(),Yi()),Bn()}var to=0,VM=n=>1-(1-n)**3,GM=n=>n*n*(3-2*n);function qi(){to&&(cancelAnimationFrame(to),to=0)}function Jh(n,t,e=VM){qi(),n.mode!==ct.mode&&(ct.mode=n.mode,Ss(),tl(),Yi());let i=fo();if(!t||matchMedia("(prefers-reduced-motion: reduce)").matches){Yn(n);return}let s=performance.now(),r=o=>{let a=Math.min(1,(o-s)/t),l=e(a);Qt.position.lerpVectors(i.pos,n.pos,l),ct.target.lerpVectors(i.target,n.target,l),ct.halfH=Math.exp(Math.log(i.halfH)+(Math.log(n.halfH)-Math.log(i.halfH))*l),Ss(),nl(),to=a<1?requestAnimationFrame(r):0};to=requestAnimationFrame(r)}function ki(){let n=new Te;if(at.solo){let t=pn.find(e=>e.id===at.solo);t&&n.copy(t.bbox)}else{if(rt.terrainGrid&&pn.every(Bi)){let t=Nn.clone();return t.extra=WM(),t}for(let t of ho)Bi(t)&&n.union(t.bbox);if(!n.isEmpty())n.min.x-=18,n.max.x+=18,n.min.z-=18,n.max.z+=18;else for(let t of Sr)Bi(t)&&n.union(t.bbox)}return n.isEmpty()?rt.terrainGrid?Nn.clone():n.set(new D(-150,0,-80),new D(150,20,80)):n}var jr=null;function WM(){if(jr)return jr;jr=[];for(let n of Sr)for(let t of n.elements){let e=t.box;(e.min.x<Nn.min.x-1||e.max.x>Nn.max.x+1||e.min.z<Nn.min.z-1||e.max.z>Nn.max.z+1)&&jr.push(new D(e.min.x,e.max.y,e.min.z),new D(e.max.x,e.max.y,e.min.z),new D(e.min.x,e.max.y,e.max.z),new D(e.max.x,e.max.y,e.max.z))}return jr}function yr(n){let{min:t,max:e}=n;return[[t.x,t.y,t.z],[e.x,t.y,t.z],[t.x,e.y,t.z],[e.x,e.y,t.z],[t.x,t.y,e.z],[e.x,t.y,e.z],[t.x,e.y,e.z],[e.x,e.y,e.z]].map(i=>new D(...i))}function On(){let n=oe.getBoundingClientRect(),t=vs.getBoundingClientRect(),e=[Math.max(n.left,t.left)+8,Math.max(n.top,t.top)+8,Math.min(n.right,t.right)-8,Math.min(n.bottom,t.bottom)-8],i=[...document.querySelectorAll("header,.toolbar,.status,aside,#selectionCount,.touch-dock,#framePanel,.chrome-legend,#measureResult,.nav-back")].filter(f=>f.checkVisibility?f.checkVisibility({checkVisibilityCSS:!0}):f.offsetParent!==null).map(f=>{let m=f.getBoundingClientRect();return[m.left-5,m.top-5,m.right+5,m.bottom+5]});for(let f of[oo(Ae(),Me()),...rt.compass?[bu(Ae(),Me())]:[]])i.push([f[0]+n.left,f[1]+n.top,f[2]+n.left,f[3]+n.top]);let s=i.map(([f,m,x,g])=>[Math.max(f,e[0]),Math.max(m,e[1]),Math.min(x,e[2]),Math.min(g,e[3])]).filter(([f,m,x,g])=>x-f>1&&g-m>1),r=[...new Set([e[0],e[2],...s.flatMap(f=>[f[0],f[2]])])].sort((f,m)=>f-m),o=[...new Set([e[1],e[3],...s.flatMap(f=>[f[1],f[3]])])].sort((f,m)=>f-m),a=e,l=-1;for(let f=0;f<r.length;f++)for(let m=f+1;m<r.length;m++)for(let x=0;x<o.length;x++)for(let g=x+1;g<o.length;g++){let[p,v,_,y]=[r[f],o[x],r[m],o[g]],R=(_-p)*(y-v);R<=l||s.some(T=>T[0]<_&&T[2]>p&&T[1]<y&&T[3]>v)||(a=[p,v,_,y],l=R)}let[c,h,d,u]=a;return{x:c-n.left,y:h-n.top,width:Math.max(1,d-c),height:Math.max(1,u-h)}}function wr(n,t,e=On(),i=.88){let s=n.getCenter(new D),r=t.clone().negate().normalize(),o=new D().crossVectors(r,so);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize();let a=new D().crossVectors(o,r).normalize(),l=Ae(),c=Me(),h=Math.tan(ci.degToRad(Qt.fov/2)),d=h*(e.height*i/c),u=h*(l/c)*(e.width*i/l),f=1;for(let R of yr(n)){let T=R.clone().sub(s),A=Math.abs(T.dot(o)),C=Math.abs(T.dot(a)),M=T.dot(r);f=Math.max(f,A/u-M,C/d-M)}f=Math.min(Math.max(f,3),3e3);let m=(e.x+e.width/2)/l*2-1,x=-((e.y+e.height/2)/c*2-1),g=s.clone().addScaledVector(o,-m*f*h*(l/c)).addScaledVector(a,-x*f*h),p=t.clone().normalize(),v=g.clone().addScaledVector(p,f),_=new De(Qt.fov,l/c,.1,1e4),y=yr(n).concat(n.extra||[]);for(let R=0;R<4;R++){_.position.copy(v),_.up.copy(so),_.lookAt(g),_.updateMatrixWorld(),_.updateProjectionMatrix();let T=1/0,A=1/0,C=-1/0,M=-1/0,b=!1;for(let N of y){if(N.clone().applyMatrix4(_.matrixWorldInverse).z>=-.01){b=!0;break}let q=N.clone().project(_),$=(q.x+1)/2*l,st=(1-q.y)/2*c;T=Math.min(T,$),C=Math.max(C,$),A=Math.min(A,st),M=Math.max(M,st)}if(b)break;let L=Math.max((C-T)/(e.width*i),(M-A)/(e.height*i)),E=v.distanceTo(g),P=2*E*h/c,U=e.x+e.width/2-(T+C)/2,H=e.y+e.height/2-(A+M)/2,F=o.clone().multiplyScalar(-U*P).addScaledVector(a,H*P);g.add(F);let V=Math.min(Math.max(E*L,3),3e3);if(v.copy(g).addScaledVector(p,V),Math.abs(L-1)<.01&&Math.hypot(U,H)<1)break}return{mode:"iso",pos:v,target:g,halfH:ct.halfH}}function mu(n,t,e=On(),i=.9){var p;let{right:s,up:r}=Qa(t),o=n.getCenter(new D),a=Ae(),l=Me(),c=a/l,h=.5,d=.5,u=yr(n).concat(n.extra||[]);if((p=n.extra)!=null&&p.length){let v=[s,r].map(_=>{let y=u.map(R=>R.dot(_));return(Math.max(...y)+Math.min(...y))/2-o.dot(_)});o.addScaledVector(s,v[0]).addScaledVector(r,v[1])}for(let v of u){let _=v.clone().sub(o);h=Math.max(h,Math.abs(_.dot(s))),d=Math.max(d,Math.abs(_.dot(r)))}let f=Math.min(3e3,Math.max(d/(e.height*i/l),h/(c*e.width*i/a))),m=(e.x+e.width/2)/a*2-1,x=-((e.y+e.height/2)/l*2-1),g=o.clone().addScaledVector(s,-m*f*c).addScaledVector(r,-x*f);return{mode:t,pos:Qt.position.clone(),target:g,halfH:f}}function po(n,{keepCut:t=!1}={}){qi(),n==="iso"&&!t&&Mt.enabled&&(Mt.enabled=!1,au(),rl()),Ts();let e=ki(),i=n==="iso"?wr(e,pu,On(),ja):mu(e,n,On(),.96);ct.mode=n,Yn(i),tl(),Yi(),We==="views"&&en(""),gu()}function Gp(){let n=ki();if(ct.mode==="iso"){let t=Qt.position.clone().sub(ct.target).normalize();Yn(wr(n,t,On(),ja))}else Yn(mu(n,ct.mode,On(),.96))}function tl(){for(let n of document.querySelectorAll("[data-view]"))n.setAttribute("aria-pressed",String(n.dataset.view===ct.mode));tt("direction").value=ct.mode==="iso"?"iso":ct.mode}function zi(n,t){let e=Xi(),{right:i,up:s}=Er(),r=i.multiplyScalar(-n*e).addScaledVector(s,t*e);ct.target.add(r),ct.mode==="iso"&&Qt.position.add(r),Ss(),Bn()}function ys(n,t,e=ct.target){if(ct.mode!=="iso")return;let{right:i}=Er(Qt),s=new Pn().setFromAxisAngle(so,-n*.008),r=s.clone().multiply(new Pn().setFromAxisAngle(i,-t*.008)),a=Qt.position.clone().sub(ct.target).applyQuaternion(r).angleTo(so),l=at.under?Math.PI-.05:Math.PI/2-.01;(a<.02||a>l)&&(r=s);let c=e.clone();Qt.position.sub(c).applyQuaternion(r).add(c),ct.target.sub(c).applyQuaternion(r).add(c),Ss(),Bn()}var vr=(n,t)=>new qt(n/Ae()*2-1,-(t/Me())*2+1);function XM(n,t){let e=new ms;e.setFromCamera(vr(n,t),Ee);let i=Er().back,s=new dn().setFromNormalAndCoplanarPoint(i,ct.target);return e.ray.intersectPlane(s,new D)||ct.target.clone()}var cp=new ms;function Wp(n,t){cp.setFromCamera(vr(n,t),Ee);let{origin:e,direction:i}=cp.ray;if(i.y>-.02)return null;let s=mi(e.x*1e3,-e.z*1e3)-ln;if(e.y<s)return null;let r=new D;s=mi(ct.target.x*1e3,-ct.target.z*1e3)-ln;for(let o=0;o<5;o++)r.copy(e).addScaledVector(i,(s-e.y)/i.y),s=mi(r.x*1e3,-r.z*1e3)-ln;return r.x>Nn.min.x-60&&r.x<Nn.max.x+60&&r.z>Nn.min.z-60&&r.z<Nn.max.z+60?r:null}var hp=.05,Kh={t:-1e9,depth:0};function qM(n,t){let e=new ms;e.setFromCamera(vr(n,t),Ee);let{origin:i,direction:s}=e.ray,r=Er().back.negate();if(performance.now()-Kh.t<300)return i.clone().addScaledVector(s,Kh.depth/s.dot(r));let o=Va(n,t),a=null;return fn.visible?rt.terrainGrid?a=Wp(n,t):s.y<-.002&&i.y>-.06&&(a=i.clone().addScaledVector(s,(-.06-i.y)/s.y)):a=null,o&&(!a||at.under||i.distanceTo(o.point)<=i.distanceTo(a)+.3||(fi.setFromCamera(vr(n,t),Ee),fi.intersectObjects(co.filter(c=>c.visible),!1).length>0))?o.point.clone():a&&i.distanceTo(a)<2500?a:XM(n,t)}function Es(n,t=Ae()/2,e=Me()/2){if(ct.mode==="iso"){let i=qM(t,e),s=Er().back.negate(),r=Qt.position.distanceTo(i),o=1/n;n>1?o=Math.min(1,Math.max(o,hp/r)):r*o>3e3&&(o=Math.max(1,3e3/r)),Qt.position.sub(i).multiplyScalar(o).add(i);let a=Math.max(hp/2,i.clone().sub(Qt.position).dot(s));ct.target.copy(Qt.position).addScaledVector(s,a),Kh={t:performance.now(),depth:a}}else{let{right:i,up:s}=Qa(ct.mode),r=Ae()/Me(),o=t/Ae()*2-1,a=-(e/Me()*2-1),l=ct.target.clone().addScaledVector(i,o*ct.halfH*r).addScaledVector(s,a*ct.halfH);ct.halfH=Math.min(3e3,Math.max(.02,ct.halfH/n)),ct.target.copy(l).addScaledVector(i,-o*ct.halfH*r).addScaledVector(s,-a*ct.halfH)}Ss(),Bn()}function Xp(n){let t=n.clone().project(Ee),e=ct.mode!=="iso"||n.clone().applyMatrix4(Ee.matrixWorldInverse).z<0;return[(t.x+1)/2*Ae(),(1-t.y)/2*Me(),e]}var ro=null;function qp(n=!1){(n||!ro)&&(ro=fo(),tt("navBack").hidden=!1)}function gu(){ro=null,tt("navBack").hidden=!0}function el(n=zt){let t=new Te;for(let e of n)t.union(Vt[e].box);return t}function xu(n,t=!0){if(n.isEmpty())return;let e=On();if(e.width<=0||e.height<=0)return;let i=yr(n).map(Xp),s=i.every(A=>A[2]),r=[Math.min(...i.map(A=>A[0])),Math.min(...i.map(A=>A[1]))],o=[Math.max(...i.map(A=>A[0])),Math.max(...i.map(A=>A[1]))],a=[o[0]-r[0],o[1]-r[1]],l=e.width*.04,c=e.height*.04;if(s&&r[0]>=e.x+l&&o[0]<=e.x+e.width-l&&r[1]>=e.y+c&&o[1]<=e.y+e.height-c&&Math.max(a[0],a[1])>=Math.min(e.width,e.height)*.08)return;qp();let h=t?350:0,d=ct.mode==="iso"&&!Mt.enabled;if((!d||!s)&&!d){let A=e.x+e.width/2-(r[0]+o[0])/2,C=e.y+e.height/2-(r[1]+o[1])/2,M=Xi(),{right:b,up:L}=Er(),E=b.multiplyScalar(-A*M).addScaledVector(L,C*M),P=fo();P.target.add(E),P.mode==="iso"&&P.pos.add(E),Jh(P,h);return}let u=Qt.position.clone().sub(ct.target).normalize(),f=wr(n,u,e),m=Qt.position.distanceTo(ct.target),x=f.pos.distanceTo(f.target),g=6/(2*Math.tan(ci.degToRad(Qt.fov/2))),p=m/Math.max(x,g),v=s&&a[0]<=e.width*.98&&a[1]<=e.height*.98,_=p>=.7&&p<=1.4&&v?m:Math.max(x,g),y=f,R=_/x,T=n.getCenter(new D);y.target.sub(T).multiplyScalar(R).add(T),y.pos.copy(y.target).addScaledVector(u,_),Jh(y,h)}xu.mark="/*jump-b2*/";function Yp(){if(!zt.size)return;let n=el();if(n.isEmpty())return;qp(),ct.mode!=="iso"&&Ts();let t=n.getSize(new D),e=t.x>=t.z?new D(.45,.62,.85):new D(.85,.62,.45),i=wr(n,e.normalize(),On(),.8),s=6/(2*Math.tan(ci.degToRad(Qt.fov/2))),r=i.pos.distanceTo(i.target);if(r<s){let o=n.getCenter(new D);i.target.sub(o).multiplyScalar(s/r).add(o),i.pos.copy(i.target).addScaledVector(e,s)}Jh(i,600,GM)}var fi=new ms;function up(n,t){let e=0,i=n.length-1;for(;e<=i;){let s=e+i>>1,r=n[s];if(t<r[0])i=s-1;else if(t>=r[1])e=s+1;else return r}return null}function YM(n,t){fi.setFromCamera(vr(n,t),Ee);let e=zt.size&&at.focus==="only",i=[];if(!e)for(let r of $a)r.visible&&i.push(r);for(let r of Pa)r.isMesh&&i.push(r);for(let r of Ha)if(!e)for(let o of r.colorMeshes)o.visible&&i.push(o);let s=fi.intersectObjects(i,!1);for(let r of s){if(!gr(r.point))continue;let o=up(r.object.userData.cur,r.faceIndex*3);if(o&&Xe(Vt[o[2]]))return{el:Vt[o[2]],op:o[3],point:r.point}}if(!e&&at.edges){fi.params.Line.threshold=Xi()*5;let r=Ja.filter(o=>o.visible);for(let o of fi.intersectObjects(r,!1)){if(!gr(o.point))continue;let a=up(o.object.userData.cur,o.index);if(a&&Xe(Vt[a[2]]))return{el:Vt[a[2]],op:null,point:o.point}}}return null}var ZM=new le,dp=new cs,Th=new D,Ah=new D,$M=new D,vn=new D,Rh=new Te;function Va(n,t){if(!rt.indexedPick)return YM(n,t);fi.setFromCamera(vr(n,t),Ee);let e=fi.ray,i=ct.mode==="iso"?Qt.near:0,s=zt.size&&at.focus==="only",r=f=>Xe(f)&&(!s||zt.has(f.id))&&!f.box.isEmpty(),o=[];for(let f of Vt)if(r(f)){if(f.box.containsPoint(e.origin)){o.push([0,f]);continue}e.intersectBox(f.box,vn)&&o.push([vn.distanceTo(e.origin),f])}o.sort((f,m)=>f[0]-m[0]);let a=null,l=1/0,c=null,h=1/0,d=fi.intersectObjects(co.filter(f=>f.visible),!1).length>0;for(let[f,m]of o){if(f>l)break;let x=Ea.has(m.cat);if(!(x&&(d||f>h)))for(let g of m.parts){let p=g.mesh.geometry.attributes.position.array,v=g.mesh.userData.origIndex,_=g.mesh.matrixWorld;dp.copy(e).applyMatrix4(ZM.copy(_).invert());let y=g.mesh.userData.baseMat.side!==ke;for(let R=g.s;R<g.e;R+=3){if(!dp.intersectTriangle(Th.fromArray(p,v[R]*3),Ah.fromArray(p,v[R+1]*3),$M.fromArray(p,v[R+2]*3),y,vn))continue;vn.applyMatrix4(_);let T=vn.distanceTo(e.origin);if(T<i||T>=(x?h:l)||!gr(vn))continue;let A={el:m,op:g.op,point:vn.clone()};x?(h=T,c=A):(l=T,a=A)}}}let u=null;if(fn.visible&&!bn.transparent){let f=Wp(n,t);if(f&&gr(f)&&!d){let m=f.distanceTo(e.origin);u=x=>x.distanceTo(e.origin)>m+.2&&x.y<mi(x.x*1e3,-x.z*1e3)-ln-.07,a&&u(a.point)&&(a=null)}}if(c&&(!a||h<l&&!at.under))return c;if(a)return a;if(!s&&at.edges){let f=Xi()*5,m=f*f;l=1/0;for(let x of Vt)if(!(!x.eparts.length||!r(x))&&(Rh.copy(x.box).expandByScalar(f),!(!Rh.containsPoint(e.origin)&&!e.intersectBox(Rh,vn))))for(let g of x.eparts){let p=g.line.geometry.attributes.position.array,v=g.line.matrixWorld;for(let _=g.s;_+1<g.e;_+=2){Th.fromArray(p,_*3).applyMatrix4(v),Ah.fromArray(p,_*3+3).applyMatrix4(v);let y=e.distanceSqToSegment(Th,Ah,null,vn);y<m&&gr(vn)&&!(u!=null&&u(vn))&&(m=y,a={el:x,op:null,point:vn.clone()})}}}return a}function Ch(n,t,e,i){let s=0,r=1;for(let o=0;o<2;o++){let a=t[o]-n[o];if(!a){if(n[o]<e[o]||n[o]>i[o])return!1;continue}let l=(e[o]-n[o])/a,c=(i[o]-n[o])/a;if(s=Math.max(s,Math.min(l,c)),r=Math.min(r,Math.max(l,c)),s>r)return!1}return!0}function JM(n,t,e,i){let s=(l,c,h)=>(l[0]-h[0])*(c[1]-h[1])-(c[0]-h[0])*(l[1]-h[1]),r=s(n,t,e),o=s(n,e,i),a=s(n,i,t);return!((r<0||o<0||a<0)&&(r>0||o>0||a>0))}function Zp(n,t){if(at.solo)return Ih(n,t,Vt);let e=[],i=[];for(let r of Vt)(r.rec.isSite?e:i).push(r);let s=Ih(n,t,i,!0);return uo(s.length?s:Ih(n,t,e,!0))}function Ih(n,t,e,i=!1){let s=[Math.min(n[0],t[0]),Math.min(n[1],t[1])],r=[Math.max(n[0],t[0]),Math.max(n[1],t[1])],o=i||t[0]<n[0],a=new Set,l=Ae(),c=Me();Ee.updateMatrixWorld();let h=new le().multiplyMatrices(Ee.projectionMatrix,Ee.matrixWorldInverse),d=new le,u=new re,f=new D,m=zt.size&&at.focus==="only",x=br(),g=(R,T,A,C)=>(u.set(R,T,A,1).applyMatrix4(C),u.w<=1e-6?null:[(u.x/u.w+1)/2*l,(1-u.y/u.w)/2*c]),p=R=>R[0]>=s[0]&&R[0]<=r[0]&&R[1]>=s[1]&&R[1]<=r[1],v=[(s[0]+r[0])/2,(s[1]+r[1])/2],_=[],y=R=>{_.push(R.id),i&&a.add(R.rec)};for(let R of e){if(a.has(R.rec)||!Xe(R)||m&&!zt.has(R.id)||R.box.isEmpty()||x&&!io(R.box))continue;let A=yr(R.box).map(E=>g(E.x,E.y,E.z,h)).filter(Boolean);if(!A.length)continue;let C=[Math.min(...A.map(E=>E[0])),Math.min(...A.map(E=>E[1]))],M=[Math.max(...A.map(E=>E[0])),Math.max(...A.map(E=>E[1]))];if(M[0]<s[0]||C[0]>r[0]||M[1]<s[1]||C[1]>r[1])continue;if(A.length===8&&!x&&C[0]>=s[0]&&M[0]<=r[0]&&C[1]>=s[1]&&M[1]<=r[1]){y(R);continue}let L=!o;t:for(let E of R.parts){d.multiplyMatrices(h,E.mesh.matrixWorld);let P=E.mesh.geometry.attributes.position.array,U=E.mesh.userData.origIndex,H=E.mesh.matrixWorld,F=V=>!x||gr(f.set(P[V],P[V+1],P[V+2]).applyMatrix4(H));if(o)for(let V=E.s;V<E.e;V+=3){let N=U[V]*3,q=U[V+1]*3,$=U[V+2]*3;if(x&&!F(N)&&!F(q)&&!F($))continue;let st=g(P[N],P[N+1],P[N+2],d),nt=g(P[q],P[q+1],P[q+2],d),At=g(P[$],P[$+1],P[$+2],d);if(!(!st||!nt||!At)&&(Ch(st,nt,s,r)||Ch(nt,At,s,r)||Ch(At,st,s,r)||JM(v,st,nt,At))){L=!0;break t}}else for(let V=E.s;V<E.e;V++){let N=U[V]*3;if(!F(N))continue;let q=g(P[N],P[N+1],P[N+2],d);if(!q||!p(q)){L=!1;break t}}}L&&y(R)}return _}var jh=null;function qn(n,{jump:t=!1,animate:e=!0}={}){Ua=jh,jh=null,zt.clear();for(let i of uo(n)){let s=Vt[i];s&&Xe(s)&&zt.add(i)}qe(),t&&zt.size&&xu(el(),e)}function Qh(n,t){let e=t.ctrlKey||t.metaKey||t.shiftKey?new Set(zt):new Set;for(let i of uo(n))t.shiftKey?e.delete(i):e.add(i);qn(e)}function Tr(){qn([])}function La(n,t={}){Ru(kp(n),t),We==="layers"&&en("")}var Pe=tt("measureMode"),Hi=tt("measureResult"),Ph={linear:2,aligned:2,angle:3},Mn=[],Se=null,gi=null,_u=()=>ct.mode!=="iso";function Ts(){Mn=[],Se=null,Hi.textContent="",Zn()}function Yi(){let n=_u();Pe.disabled=!n,tt("measureClear").disabled=!n,Pe.title=n?it("m_enabled"):it("m_disabled"),n||(Pe.value="",Mn=[],Se=null,gi=null,Hi.textContent="");let t=!!Pe.value;vs.dataset.measuring=String(t);let e=tt("openMeasure");e.disabled=!n,e.title=n?it("measureAria"):it("d_measureOff"),e.setAttribute("aria-pressed",String(t||We==="measure")),!n&&We==="measure"&&en(""),t&&!Hi.textContent&&(Hi.textContent=Pe.value==="angle"?it("m_hintAngle"):Pe.value==="linear"?it("m_hintLinear"):it("m_hint2")),oe.style.cursor=t?"crosshair":""}function yu(){Pe.value="",gi=null,Ts(),Yi(),en("")}function Ar(){return Qa(ct.mode)}function vu(n,t){let{right:e,up:i}=Ar(),s=Ae()/Me(),r=n/Ae()*2-1,o=-(t/Me()*2-1),a=ct.target.clone().addScaledVector(e,r*ct.halfH*s).addScaledVector(i,o*ct.halfH);return[a.dot(e),a.dot(i)]}function KM([n,t]){let{right:e,up:i}=Ar();if(Math.abs(i.y)<.5){let o=e.clone().multiplyScalar(n).addScaledVector(i,t);return it("gndAt",on(mi(o.x*1e3,-o.z*1e3)))}let s=t/i.y+ln,r="EL. "+on(s);if(Mt.enabled&&Mt.axis<2&&Math.abs(Mt.axis===0?e.x:e.z)<.01){let o=e.clone().multiplyScalar(n),a=Mt.axis===0?Mt.position:o.x*1e3,l=Mt.axis===1?Mt.position:-o.z*1e3;r+=it("aboveG",hi(Math.round((s-mi(a,l))*1e3)))}return r}function Oi(n,t){let{right:e,up:i}=Ar(),s=Ae()/Me(),r=n-ct.target.dot(e),o=t-ct.target.dot(i);return[(r/(ct.halfH*s)+1)/2*Ae(),(1-o/ct.halfH)/2*Me()]}var _s=null;function jM(){let n=ct.mode+"|"+uu+"|"+ou+"|"+zt.size;if(_s&&_s.key===n)return _s;let{right:t,up:e}=Ar(),i=br(),s=zt.size&&at.focus==="only",r=[],o=new D,a=new D;for(let u of Vt){if(!Xe(u)||!u.eparts.length||s&&!zt.has(u.id)||i&&!io(u.box))continue;let f=u.rec.group.matrixWorld;for(let m of u.eparts){let x=m.line.geometry.attributes.position.array;for(let g=m.s;g+1<m.e;g+=2){if(o.fromArray(x,g*3).applyMatrix4(f),a.fromArray(x,g*3+3).applyMatrix4(f),i){let p=Oa(o,Mt.axis),_=Oa(a,Mt.axis)-p,y=0,R=1;if(Math.abs(_)<1e-9){if(p<i.lo||p>i.hi)continue}else{let T=(i.lo-p)/_,A=(i.hi-p)/_;if(y=Math.max(0,Math.min(T,A)),R=Math.min(1,Math.max(T,A)),y>R)continue}if(y>0||R<1){let T=o.clone(),A=a.clone();o.lerpVectors(T,A,y),a.lerpVectors(T,A,R)}}r.push(o.dot(t),o.dot(e),a.dot(t),a.dot(e))}}}let l=2,c=new Map,h=[],d=r.length/4;for(let u=0;u<d;u++){let f=r[u*4],m=r[u*4+1],x=r[u*4+2],g=r[u*4+3],p=Math.floor(Math.min(f,x)/l),v=Math.floor(Math.max(f,x)/l),_=Math.floor(Math.min(m,g)/l),y=Math.floor(Math.max(m,g)/l);if((v-p+1)*(y-_+1)>64){h.push(u);continue}for(let R=p;R<=v;R++)for(let T=_;T<=y;T++){let A=R*1e6+T,C=c.get(A);C||(C=[],c.set(A,C)),C.push(u)}}return _s={key:n,segs:new Float32Array(r),grid:c,long:h,cell:l},_s}function Mu(n,t){let e=jM(),[i,s]=vu(n,t),o=11*Xi(),a=new Set(e.long),l=Math.floor((i-o)/e.cell),c=Math.floor((i+o)/e.cell),h=Math.floor((s-o)/e.cell),d=Math.floor((s+o)/e.cell);for(let p=l;p<=c;p++)for(let v=h;v<=d;v++){let _=e.grid.get(p*1e6+v);if(_)for(let y of _)a.add(y)}let u=o,f=0,m=0,x=!1,g=e.segs;for(let p of a)for(let v of[0,2]){let _=Math.hypot(g[p*4+v]-i,g[p*4+v+1]-s);_<u&&(u=_,f=g[p*4+v],m=g[p*4+v+1],x=!0)}if(!x)for(let p of a){let v=g[p*4],_=g[p*4+1],y=g[p*4+2]-v,R=g[p*4+3]-_,T=y*y+R*R,A=T?Math.max(0,Math.min(1,((i-v)*y+(s-_)*R)/T)):0,C=v+y*A,M=_+R*A,b=Math.hypot(i-C,s-M);b<u&&(u=b,f=C,m=M,x=!0)}return x?[f,m]:null}var fp=n=>new Intl.NumberFormat("en-US",{maximumFractionDigits:1}).format(n);function pp(n){let t=[Math.abs(n.x),Math.abs(n.z),Math.abs(n.y)];return Ya[t.indexOf(Math.max(...t))]}function QM(n,t){let[e,i,s]=t,r=(o,a)=>Math.hypot(a[0]-o[0],a[1]-o[1]);if(n==="aligned")return{value:r(e,i)*1e3,line:[e,i]};if(n==="linear"){let o=Math.abs(i[0]-e[0]),a=Math.abs(i[1]-e[1]),{right:l,up:c}=Ar();return o>=a?{value:o*1e3,line:[e,[i[0],e[1]]],ext:[[i[0],e[1]],i],axis:pp(l)}:{value:a*1e3,line:[e,[e[0],i[1]]],ext:[[e[0],i[1]],i],axis:pp(c)}}if(n==="angle"){if(r(e,i)<1e-6||r(i,s)<1e-6)return null;let o=Math.atan2(e[1]-i[1],e[0]-i[0]),a=Math.atan2(s[1]-i[1],s[0]-i[0]),l=Math.atan2(Math.sin(a-o),Math.cos(a-o));return{value:Math.abs(l)*180/Math.PI,unit:"\xB0",line:t,center:i,rad:Math.min(r(e,i),r(i,s))*.28,start:o,sweep:l}}return null}function $p(){if(!Se)return it("m_bad");let n=Se;return n.unit==="\xB0"?fp(n.value)+"\xB0":fp(n.value)+" mm"+(n.axis?" \xB7 \u0394"+n.axis:"")}function tu(n,t){let e=Pe.value;if(!_u()||!Ph[e])return;Mn.length===Ph[e]&&(Mn=[],Se=null);let i=Mu(n,t)||vu(n,t);Mn.push(i),Mn.length===Ph[e]?(Se=QM(e,Mn),Hi.textContent=$p()+rt.measureHint(Se,pi.value,ur())):Hi.textContent=it("m_picked",Mn.length),Zn()}var Da=new Map,Lh=document.createElement("canvas").getContext("2d");function Ga(n){if(!Qe())return n;if(Da.has(n))return Da.get(n);Lh.fillStyle="#425367",Lh.fillStyle=n;let t=Lh.fillStyle,e=/^#[0-9a-f]{6}$/.test(t)?t.slice(1).match(/../g).map(r=>parseInt(r,16)):[66,83,103],i=r=>r.map(o=>o/255).map(o=>o<=.04045?o/12.92:((o+.055)/1.055)**2.4).reduce((o,a,l)=>o+a*[.2126,.7152,.0722][l],0);for(;i(e)>.275;)e=e.map(r=>Math.floor(r*.94));let s="rgb("+e.join(",")+")";return Da.set(n,s),s}function oo(n,t){let i=48*Math.min(n<480?.75:1,n/150,Math.max(.2,(t-34)/120)),s=n-8-i,r=t-31-i;return[s-i,r-i,s+i,r+i]}function tb(n,t,e){let[i,s,r,o]=oo(t,e),a=(r-i)/96,l=new Bt().setFromMatrix4(Ee.matrixWorldInverse);n.save(),n.translate((i+r)/2,(s+o)/2),n.scale(a,a),n.textAlign="center",n.textBaseline="middle",n.font="700 12px system-ui",n.lineWidth=2;for(let[c,h,d]of[[0,"X","#ffad63"],[1,"Y","#4dd9ed"],[2,"Z","#80e7a8"]]){let u=ui[c].clone().applyMatrix3(l),f=u.x,m=-u.y,x=u.z;n.strokeStyle=n.fillStyle=Ga(d),n.beginPath(),Math.hypot(f,m)<.05?(n.arc(0,0,5,0,Math.PI*2),n.stroke(),x>0&&(n.beginPath(),n.arc(0,0,2,0,Math.PI*2),n.fill()),n.fillText(h,0,13)):(n.moveTo(0,0),n.lineTo(f*30,m*30),n.stroke(),n.fillText("+"+h,f*37,m*37))}n.restore()}function bu(n,t){let[e,,,i]=oo(n,t),s=30*Math.min(1,n/480+.25);return[e-2*s-6,i-2*s-4,e-6,i-4]}function eb(n,t,e){let[i,s,r,o]=bu(t,e),a=(r-i)/2,l=a*.68;if(i<4)return;let c=new Bt().setFromMatrix4(Ee.matrixWorldInverse),h=(x,g,p=l)=>{let v=new D(x,0,-g).applyMatrix3(c);return[v.x*p,-v.y*p]};n.save(),n.translate((i+r)/2,(s+o)/2),n.textAlign="center",n.textBaseline="middle",n.font='700 12px "Microsoft YaHei",system-ui';let d=Ga("#ff7a6b"),u=Ga("#9db9c8"),f=h(0,1),m=Math.hypot(...f)/l;n.strokeStyle=u,n.lineWidth=1.2,n.beginPath();for(let x=0;x<=40;x++){let g=x/40*Math.PI*2,p=h(Math.sin(g),Math.cos(g));x?n.lineTo(...p):n.moveTo(...p)}if(n.stroke(),m>.12){n.fillStyle=d,n.beginPath(),n.moveTo(...f),n.lineTo(...h(.26,0)),n.lineTo(0,0),n.closePath(),n.fill(),n.globalAlpha=.6,n.beginPath(),n.moveTo(...f),n.lineTo(...h(-.26,0)),n.lineTo(0,0),n.closePath(),n.fill(),n.globalAlpha=1,n.strokeStyle=d,n.beginPath(),n.moveTo(0,0),n.lineTo(...h(0,-1)),n.stroke();let x=h(0,1,l+9/Math.max(.45,m));n.fillText(_n()?"\u5317":"N",...x)}else{let x=new D(0,0,-1).applyMatrix3(c).z<0;n.strokeStyle=n.fillStyle=d,n.beginPath(),n.arc(0,0,5,0,Math.PI*2),n.stroke(),n.beginPath(),x?(n.moveTo(-3.5,-3.5),n.lineTo(3.5,3.5),n.moveTo(3.5,-3.5),n.lineTo(-3.5,3.5),n.stroke()):(n.arc(0,0,2,0,Math.PI*2),n.fill()),n.fillText(_n()?"\u5317":"N",0,-13)}n.restore()}function nb(n,t,e){n.font='600 11px "Microsoft YaHei",system-ui',n.textAlign="left",n.textBaseline="bottom",n.lineWidth=3,n.strokeStyle=Qe()?"rgba(255,255,255,.9)":"rgba(8,16,26,.9)";let i=15,s=Mn.map(a=>{let l=Oi(...a);return[l[0]-5,l[1]-5,l[0]+5,l[1]+5]}),r=[],o=(a,l)=>a[0]<l[2]&&l[0]<a[2]&&a[1]<l[3]&&l[1]<a[3];for(let a of Mn){let l=KM(a);if(!l)continue;let c=Oi(...a),h=n.measureText(l).width,d=c[0]+8,u=c[0]-8-h,f=[];for(let p=0;p<4;p++)for(let v of[d,u])for(let _ of[c[1]-6-p*(i+2),c[1]+6+i+p*(i+2)])f.push([v,_-i,v+h,_]);let m=f.filter(p=>p[0]>=4&&p[2]<=t-4&&p[1]>=2&&p[3]<=e-2),x=m.filter(p=>!r.some(v=>o(p,v))),g=x.find(p=>!s.some(v=>o(p,v)))||x[0]||m[0]||f[0];r.push(g),n.strokeText(l,g[0],g[3]),n.fillText(l,g[0],g[3])}}var It=null;function Su(n=fr,t=Ae(),e=Me(),i=!0){if(i&&(n.save(),n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,n.canvas.width,n.canvas.height),n.restore()),Pe.value&&_u()){if(n.save(),n.strokeStyle=n.fillStyle=Ga("#ffe27a"),n.lineWidth=2,Se!=null&&Se.line){let[s,...r]=Se.line.map(o=>Oi(...o));n.beginPath(),n.moveTo(...s);for(let o of r)n.lineTo(...o);n.stroke()}if(Se!=null&&Se.ext){n.save(),n.setLineDash([4,4]),n.lineWidth=1;let[s,r]=Se.ext.map(o=>Oi(...o));n.beginPath(),n.moveTo(...s),n.lineTo(...r),n.stroke(),n.restore()}if(Se!=null&&Se.center){let{center:s,rad:r,start:o,sweep:a}=Se,l=Oi(...s),c=r/Xi();n.beginPath(),n.arc(...l,c,-o,-(o+a),a>0),n.stroke()}if(gi&&(!je.size||(It==null?void 0:It.kind)==="touch-measure")){let s=Mu(...gi);if(s){let r=Oi(...s);n.strokeRect(r[0]-5,r[1]-5,10,10)}}for(let s of Mn){let r=Oi(...s);n.beginPath(),n.arc(...r,4,0,Math.PI*2),n.fill()}rt.elevationDetails&&nb(n,t,e),n.restore()}if(i&&Bp(n),(It==null?void 0:It.kind)==="frame"&&It.moved){let s=!at.solo||It.end[0]<It.start[0],r=Math.min(It.start[0],It.end[0]),o=Math.min(It.start[1],It.end[1]),a=Math.abs(It.end[0]-It.start[0]),l=Math.abs(It.end[1]-It.start[1]);n.save(),n.lineWidth=1,n.setLineDash(s?[6,4]:[]),n.strokeStyle=s?"#70e0ae":"#80bfff",n.fillStyle=s?"#3ac98d26":"#589fff26",n.fillRect(r,o,a,l),n.strokeRect(r+.5,o+.5,a,l),n.restore()}tb(n,t,e),rt.compass&&eb(n,t,e)}var Dh=!1;function Zn(){Dh||(Dh=!0,requestAnimationFrame(()=>{Dh=!1,Su()}))}function Jp(){let n=tt("sceneLabel"),t=ct.mode==="iso"?it("st_iso"):ct.mode==="top"?it("st_top"):it("v_"+ct.mode),e=br(),i=t+(e?it("st_cut",Ya[Mt.axis],Dt(Mt.position))+(rt.elevationDetails&&Mt.axis===2?" (EL. "+on(Mt.position/1e3+ln)+")":""):"");if(at.solo){let h=pn.find(d=>d.id===at.solo);h&&(i+=" / "+Fe(h))}n.textContent!==i&&(n.textContent=i);let s=1/(Xi()*1e3),r=Math.pow(10,Math.floor(Math.log10(80/s))),o=80/(r*s),a=(o>=5?5:o>=2?2:1)*r,l=tt("scaleLabel"),c=Dt(a)+" mm";if(l.textContent!==c&&(l.textContent=c),!rt.resizeLabels)l.style.width=Math.round(a*s)+"px";else{let h=Math.round(a*s)+"px";if(l.style.width!==h||l.dataset.t!==c){l.style.width=h,l.dataset.t=c,l.style.right="12px";let d=l.scrollWidth-l.clientWidth;d>0&&(l.style.right=12+d+"px")}}}var Uh=!1,Nh=0;function Bn(){Uh||(Uh=!0,requestAnimationFrame(()=>{Uh=!1,nl()}))}var Wa={calls:0,triangles:0};function nl(){xe.render(Fn,Ee);let n=xe.info.render;Wa={calls:n.calls,triangles:n.triangles},Jp(),BM(),Su(),Nh||(Nh=setTimeout(()=>{Nh=0,Kp()},250))}function Kp(){let n=it("stats",Wa.calls,Dt(Wa.triangles/1e3),Dt(zp)),t=tt("stats");t.textContent!==n&&(t.textContent=n)}function Eu(){let n=Ae(),t=Me(),e=xe.getPixelRatio();xe.setSize(n,t,!1),Fa.width=Math.round(n*e),Fa.height=Math.round(t*e),fr.setTransform(e,0,0,e,0,0),Ss(),nl()}var je=new Map,We="",eu="replace",wu=n=>{let t=oe.getBoundingClientRect();return[n.clientX-t.left,n.clientY-t.top]};function mp(){if(je.size!==2)return null;let[n,t]=[...je.values()];return{x:(n.x+t.x)/2,y:(n.y+t.y)/2,distance:Math.hypot(n.x-t.x,n.y-t.y)}}var xs=null,nu=()=>zt.size?el().getCenter(new D):ct.target.clone();oe.addEventListener("pointerdown",n=>{let t=n.pointerType==="touch";if(je.size>=2||je.size&&(!t||![...je.values()].every(s=>s.touch))||!t&&![0,1,2].includes(n.button))return;n.button===1&&n.preventDefault(),oe.focus({preventScroll:!0}),Zi(),qi(),oe.setPointerCapture(n.pointerId),je.set(n.pointerId,{x:n.clientX,y:n.clientY,touch:t});let e=wu(n);(We==="views"||We==="layers")&&en("");let i=t?We==="frame"?"frame":Pe.value?"touch-measure":"touch":n.button===1?"pan":n.button===2?"context":Pe.value?"measure":"frame";t&&Pe.value&&(gi=je.size===1?e:null,Zn()),It=je.size===1?{kind:i,start:e,end:e,moved:!1,canPick:!0}:null,xs=null,t||(oe.dataset.gesture=i==="pan"&&n.shiftKey&&ct.mode==="iso"?"orbit":i)});oe.addEventListener("pointermove",n=>{let t=je.get(n.pointerId),e=wu(n);if(Pe.value&&(gi=je.size>1?null:e,Zn()),!t)return;let i=mp();if(je.set(n.pointerId,{x:n.clientX,y:n.clientY,touch:t.touch}),i){let o=mp(),a=oe.getBoundingClientRect();zi(o.x-i.x,o.y-i.y),i.distance>2&&Es(o.distance/i.distance,o.x-a.left,o.y-a.top);return}if(!It)return;let s=n.clientX-t.x,r=n.clientY-t.y;if(It.end=e,It.moved||(It.moved=Math.hypot(e[0]-It.start[0],e[1]-It.start[1])>=4),It.kind==="pan"){let o=n.shiftKey&&ct.mode==="iso";oe.dataset.gesture=o?"orbit":"pan",o?(xs||(xs=nu()),ys(s,r,xs)):zi(s,r)}else It.kind==="touch"&&It.moved?ct.mode==="iso"?(xs||(xs=nu()),ys(s,r,xs)):zi(s,r):It.kind==="frame"&&Zn()});function Tu(n,t){if(!je.delete(n.pointerId))return;let e=wu(n);if(t&&(It!=null&&It.canPick)){let s=It.moved||Math.hypot(e[0]-It.start[0],e[1]-It.start[1])>=4,r=n.pointerType==="touch"&&We==="frame"?{ctrlKey:eu==="add",shiftKey:eu==="remove"}:n;if(It.kind==="frame"&&s)Qh(Zp(It.start,e),r);else if(It.kind==="touch-measure"&&e[0]>=0&&e[1]>=0&&e[0]<=Ae()&&e[1]<=Me())tu(...e);else if(!s){if(It.kind==="context"){let o=Va(...e);o?rb(n,o.el):(Zi(),Tr())}else if(It.kind==="measure"||It.kind==="touch"&&Pe.value)tu(...e);else if(It.kind==="frame"||It.kind==="touch"){let o=ib(n.clientX,n.clientY);if(o){o.ids?Ru(o.ids(),r):La(o.rec,r),It=null,je.clear(),delete oe.dataset.gesture,Zn();return}let a=Va(...e);jh=a&&!(r.ctrlKey||r.metaKey||r.shiftKey)?a.op:null,Qh(a?[a.el.id]:[],r)}}}n.pointerType==="touch"&&(gi=null);let i=je.values().next().value;if(i){let s=oe.getBoundingClientRect(),r=[i.x-s.left,i.y-s.top];It={kind:"touch",start:r,end:r,moved:!1,canPick:!1}}else It=null;delete oe.dataset.gesture,Zn()}var Ua=null;function ib(n,t){if(!at.labels)return null;for(let e of Gi){if(!e.visible)continue;let i=e.div.getBoundingClientRect();if(n>=i.left&&n<=i.right&&t>=i.top&&t<=i.bottom)return e}return null}oe.addEventListener("pointerup",n=>Tu(n,!0));oe.addEventListener("pointercancel",n=>Tu(n,!1));oe.addEventListener("lostpointercapture",n=>Tu(n,!1));oe.addEventListener("pointerleave",()=>{gi&&(gi=null,Zn())});oe.addEventListener("contextmenu",n=>n.preventDefault());oe.addEventListener("mousedown",n=>{n.button===1&&n.preventDefault()});oe.addEventListener("auxclick",n=>{n.button===1&&n.preventDefault()});function sb(n){n.preventDefault(),qi();let t=n.deltaY*(n.deltaMode===1?16:n.deltaMode===2?Me():1),e=oe.getBoundingClientRect();Es(Math.exp(-t*.0015),n.clientX-e.left,n.clientY-e.top)}oe.addEventListener("wheel",sb,{passive:!1});oe.addEventListener("keydown",n=>{if(n.key==="+"||n.key==="=")Es(1.15);else if(n.key==="-"||n.key==="_")Es(.87);else if(n.key==="Home")Gp();else if(n.key.startsWith("Arrow"))if(qi(),ct.mode!=="iso")n.key==="ArrowLeft"&&zi(-25,0),n.key==="ArrowRight"&&zi(25,0),n.key==="ArrowUp"&&zi(0,-25),n.key==="ArrowDown"&&zi(0,25);else{let t=nu();n.key==="ArrowLeft"&&ys(-15,0,t),n.key==="ArrowRight"&&ys(15,0,t),n.key==="ArrowUp"&&ys(0,15,t),n.key==="ArrowDown"&&ys(0,-15,t)}else return;n.preventDefault()});document.addEventListener("keydown",n=>{var e;if(n.key!=="Escape")return;let t=n.target;t&&((e=t.matches)!=null&&e.call(t,"input[type=search],input[type=text]"))&&t.value||(n.preventDefault(),di.hidden?(It==null?void 0:It.kind)==="frame"?(It=null,delete oe.dataset.gesture,Zn()):We?en(""):Pe.value?yu():Tr():Zi())});var di=tt("barContextMenu"),rn=null;function Zi(){di.hidden=!0,rn=null}function rb(n,t){var s;qn([t.id]),rn=t;let e=!at.solo;tt("contextMark").textContent=e?Fe(t.rec):no(t),tt("hideBarGroup").textContent=it(e?"hideRec":"hideEl"),tt("soloRec").hidden=!e,tt("soloRec").textContent=it(t.rec.isSite?"soloPart":"soloThis"),tt("barColor").parentElement.hidden=tt("resetBarColor").hidden=e;let i=(s=t.parts[0])==null?void 0:s.mesh.userData.baseMat;tt("barColor").value=t.color||"#"+(i?i.color.getHexString($e):"cccccc"),di.hidden=!1,di.style.left=Math.max(8,Math.min(n.clientX,innerWidth-di.offsetWidth-8))+"px",di.style.top=Math.max(8,Math.min(n.clientY,innerHeight-di.offsetHeight-8))+"px"}tt("hideBarGroup").onclick=()=>{if(rn&&!at.solo){let n=rn.rec.id;at.bldVis[n]=!1,ao.add(n),im()}else rn&&(fu(rn,!0),zt.delete(rn.id));Zi(),qe()};tt("soloRec").onclick=()=>{let n=rn==null?void 0:rn.rec.id;Zi(),n&&Wi(n)};tt("barColor").oninput=n=>{rn&&(du(rn,n.target.value),qe())};tt("resetBarColor").onclick=()=>{rn&&du(rn,null),Zi(),qe()};document.addEventListener("pointerdown",n=>{!di.hidden&&!di.contains(n.target)&&Zi()});var ao=new Set;function jp(){let n=Vt.reduce((e,i)=>e+(i.hidden?1:0),0)+ao.size,t=tt("restoreHidden");t.disabled=!n,t.textContent=n?it("restoreHiddenN",n):it("restoreHidden")}tt("restoreHidden").onclick=()=>{for(let n of Vt)n.hidden&&fu(n,!1);for(let n of ao)at.bldVis[n]=!0;ao.clear(),im(),qe()};tt("clearSelection").onclick=Tr;tt("focusMode").onchange=n=>{at.focus=n.target.value,qe()};var ob=/(?:(?:BES|SS0)-)?(?:CS|EL|FF|AR|IC|HV)-(?:GAD|DET|FND)-\d{4}|\bGAD-\d{4}/g;function ab(n){let t=[],e=n.units.length>1?za(n,n.units):"",i=n.bbox;e&&t.push(e),!rt.elevationDetails&&!n.isSite?t.push(it("extent",Dt(i.max.x-i.min.x,1),Dt(i.max.z-i.min.z,1)),it("zeroAt","+29.50")):!n.isSite&&n.units.filter(r=>r.uid).length<=3&&t.push(it("extent",Dt(i.max.x-i.min.x,1),Dt(i.max.z-i.min.z,1))),rt.elevationDetails&&!n.drape&&n.z0Abs!==null&&t.push(it("zeroAt",on(n.z0Abs)+(n.levelAssumed?it("assumed"):"")));let s=[...new Set((n.data.sources||[]).flatMap(r=>r.match(ob)||[]))];return s.length&&t.push(it(s.length>3?"drawingsN":"drawings",s.slice(0,3).join(_n()?"\u3001":", "),s.length)),t}function Qp(){var e;let n=[...zt];if(!n.length)return null;if(!at.solo){let i=[...new Set(n.map(o=>Vt[o].rec))],[s]=i;if(i.length===1)return{title:it("wholeBld",Fe(s),Dt(n.length)),lines:ab(s),rec:s,recs:i,alone:s};let r=i.length>8?[it("andMore",i.length-7)]:[];return{title:it("nBld",i.length,Dt(n.length)),lines:[...i.slice(0,r.length?7:8).map(Fe),...r],recs:i}}if(n.length===1){let i=Vt[n[0]],s=no(i)!==mr(i.cat)?[no(i)]:[],r=Vh(i);if(r&&s.push(it("size",r)),rt.elevationDetails?s.push(...pM(i)):i.z&&s.push(it("elev",hi(i.z[0]),hi(i.z[1]))),(e=i.opens)!=null&&e.length){let o={};i.opens.forEach(a=>{o[a]=(o[a]||0)+1}),s.push(it("openings",Object.entries(o).map(([a,l])=>a+" \xD7"+l).join(", ")))}return Ua&&i.cat&&i.parts.some(o=>o.op===Ua)&&s.push(it("clicked",mM(Ua))),{title:Fe(i.rec)+" \xB7 "+mr(i.cat),lines:s,el:i}}let t=new Set(n.map(i=>Vt[i].rec));if(t.size===1){let i=[...t][0],s=new Set(n.map(o=>Vt[o].unit));if(s.size===1&&[...s][0]){let o=[...s][0],a=Vt[n[0]];return{title:Fe(i)+(_r(o)?" \xB7 "+_r(o):"")+" \xB7 "+it("nEl",Dt(n.length)),lines:[it("gndAt",on(a.gnd))]}}if(i.rows&&s.size>1&&!s.has(null)){let o=new Set([...s].map(a=>a.row));if(o.size===1&&[...o][0]){let a=[...o][0];return{title:Fe(i)+" \xB7 "+it("rowName",a)+" \xB7 "+(za(i,[...s])||it("nEl",Dt(n.length))),lines:[],row:i.id+it("rowName",a)}}}if(i.elements.filter(Xe).length===n.length)return{title:it("wholeBld",Fe(i),Dt(n.length)),lines:[],rec:i}}return{title:t.size>1?it("nSelB",Dt(n.length),t.size):it("nSel",Dt(n.length))+" \xB7 "+Fe([...t][0]),lines:[]}}function lb(n){if(!su(n))return n;let t=/(?:MPD0003-HDEC-)?(?:(?:BES|SS0)-)?(?:CS|EL|FF|AR|IC|HV)-(?:GAD|DET|FND)-\d{4}|\bGAD-\d{4}/g,e=[...n.matchAll(t)];return e.length?e.map((i,s)=>{var h;if(s&&n[i.index-1]!=="\u3001")return"";let r=n.slice(i.index+i[0].length,(h=e[s+1])==null?void 0:h.index),o=r.match(/^\s*(Rev\.?\s?\d+)/),a=r.match(/20\d\d-\d\d-\d\d/),l=cb(r),c=[a&&a[0],l].filter(Boolean).join(", ");return i[0]+(o?" "+o[1]:/DWG/.test(r)?" DWG":"")+(c?" ("+c+")":"")}).filter(Boolean).join("; "):rt.elevationDetails&&n.startsWith("\u603B\u5E73\u63A7\u5236\u6570\u636E")?"Site layout control data (coordinates, design ground level)":""}function cb(n){let t=new Set,e=[];for(let s of n.matchAll(/第\s*(\d+(?:\s*[、，,～~–-]\s*\d+)*)\s*页|\bp\.?\s?(\d+(?:[～~–-]p?\.?\d+)?)/g))for(let r of(s[1]||s[2]).split(/[、，,]/)){let[o,a=o]=r.match(/\d+/g).map(Number);for(let l=o;l<=a&&l<o+200;l++)t.add(l)}let i=[...t].sort((s,r)=>s-r);for(let s=0;s<i.length;s++){let r=i[s];for(;i[s+1]===i[s]+1;)s++;e.push(r===i[s]?r:r+"\u2013"+i[s])}return i.length?(i.length>1?"pp. ":"p. ")+e.join(", "):""}function tm(){var d;let n=tt("selectionCount"),t=tt("picked");n.replaceChildren(),n.classList.remove("is-expanded");let e=Qp();for(let u of Gi)u.div.classList.toggle("is-selected",u.sel=!!e&&(u.kind===2?e.row===u.rec.id+u.text():e.recs?e.recs.includes(u.rec):e.rec===u.rec));let i=it(at.solo?"dims":"details"),s=()=>{let u=document.createElement("button");return u.type="button",u.className="selection-alone",u.textContent=it(e.alone.isSite?"soloPart":"soloThis"),u.onclick=()=>{We==="layers"&&en(""),Wi(e.alone.id)},u};if(!e){n.hidden=!0,t.innerHTML="";let u=document.createElement("p");u.className="note",u.textContent=it("pickedNone"),t.append(u);return}let r=document.createElement("div");r.className="selection-main";let o=document.createElement("span");o.className="selection-summary",o.setAttribute("role","status"),o.textContent=e.title;let a=document.createElement("div");if(a.className="selection-actions",e.lines.length){let u=document.createElement("button");u.type="button",u.className="selection-toggle",u.textContent=i,u.setAttribute("aria-controls","selectionShape"),u.setAttribute("aria-expanded","false"),u.onclick=()=>{let f=n.classList.toggle("is-expanded");u.setAttribute("aria-expanded",String(f)),u.textContent=f?it("collapse"):i},a.append(u)}let l=document.createElement("button");if(l.type="button",l.className="selection-clear",l.textContent=it("selClear"),l.onclick=Tr,a.append(l),r.append(o,a),n.append(r),e.lines.length){let u=document.createElement("div");u.id="selectionShape",u.className="selection-shape";for(let f of e.lines){let m=document.createElement("small");m.textContent=f,u.append(m)}n.append(u)}e.alone&&n.append(s()),n.hidden=!1,t.innerHTML="";let c=document.createElement("p");c.className="pick-title",c.textContent=e.title,t.append(c);for(let u of e.lines){let f=document.createElement("p");f.className="note",f.textContent=u,t.append(f)}if(e.el){let u=document.createElement("p");u.className="note",u.textContent=it("layerOf",Hh(e.el.layer)),t.append(u)}e.alone&&t.append(s());let h=e.rec;if(h&&((d=h.data.sources)!=null&&d.length)){let u=(_n()?h.data.sources:[...new Set(h.data.sources.map(lb).filter(Boolean))]).slice(0,6);if(u.length){let f=document.createElement("p");f.className="note",f.textContent=it("sources")+":";let m=document.createElement("ul");m.className="note";for(let x of u){let g=document.createElement("li");g.textContent=x,m.append(g)}t.append(f,m)}}}function em(){let n=tt("selectionCount"),t=Vi(".status"),e=Vi(".toolbar"),i=(Zf.offsetHeight?Zf:vs).getBoundingClientRect(),s=e.getBoundingClientRect(),r=s.height>1?Math.max(i.top,s.bottom):i.top,o=Math.min(i.bottom,t.getBoundingClientRect().top);n.style.setProperty("--popup-bottom",Math.max(8,i.bottom-o+8)+"px"),n.style.setProperty("--popup-room",Math.max(0,o-r-16)+"px")}function hb(){let n=tt("layerTypes");n.replaceChildren();for(let[t,,,e]of lo){let i=document.createElement("div");i.className="tree-type",i.dataset.layer=t;let s=document.createElement("label");s.className="tree-eye";let r=document.createElement("input");r.type="checkbox",r.className="tree-visibility",r.id="toggle-"+t,r.checked=at.layers[t],r.setAttribute("aria-label",it("showLayer",Hh(t)));let o=document.createElement("span");o.className="tree-eye-icon",s.append(r,o);let a=document.createElement("i");a.className="swatch",a.style.background=e;let l=document.createElement("span");l.className="tree-type-name",l.textContent=Hh(t);let c=document.createElement("button");c.type="button",c.className="solo",c.id="solo-"+t,c.textContent=it("solo"),c.setAttribute("aria-pressed",String(at.soloLayer===t)),r.onchange=()=>{at.layers[t]=r.checked,at.soloLayer=null,nm(),qe()},c.onclick=()=>{il(h=>h===t,t),We==="layers"&&en("")},i.append(s,a,l,c),n.append(i)}}function nm(){var n;for(let[t]of lo)(n=tt("solo-"+t))==null||n.setAttribute("aria-pressed",String(at.soloLayer===t))}function il(n,t=null){at.soloLayer=t;for(let[e]of lo){at.layers[e]=n(e);let i=tt("toggle-"+e);i&&(i.checked=at.layers[e])}nm(),zt.clear(),qe()}tt("layersAll").onclick=()=>il(()=>!0);tt("layersNone").onclick=()=>il(()=>!1);tt("layersInvert").onclick=()=>il(n=>!at.layers[n]);var Fh=200,ws=new Map;function ub(){let n=tt("markTree");n.replaceChildren(),ws.clear();for(let t of kM){let e=document.createElement("div");e.className="tree-part"+(t.isSite?" is-site":""),e.dataset.treePart=t.id;let i=document.createElement("div");i.className="tree-part-heading";let s=document.createElement("button");s.type="button",s.className="tree-expand",s.textContent="\u25B8",s.setAttribute("aria-expanded","false"),s.dataset.act="part-expand";let r=document.createElement("button");r.type="button",r.className="tree-part-name",r.dataset.act="part-select";let o=document.createElement("label");o.className="tree-eye";let a=document.createElement("input");a.type="checkbox",a.className="tree-visibility",a.checked=at.bldVis[t.id]!==!1,a.dataset.act="part-vis";let l=document.createElement("span");l.className="tree-eye-icon",o.append(a,l);let c=document.createElement("small");c.className="tree-part-count",i.append(s,r,o,c);let h=document.createElement("div");h.className="tree-part-body",h.hidden=!0,e.append(i,h),n.append(e);let d={rec:t,part:e,head:i,body:h,ex:s,name:r,vis:a,count:c,cats:new Map,built:!1};ws.set(t.id,d)}sl()}function im(){for(let n of ws.values())n.vis.checked=at.bldVis[n.rec.id]!==!1}function sm(n){if(!n.built){n.built=!0;for(let t of n.rec.groups.values()){let e=t.key,i=document.createElement("div");i.className="tree-category",i.dataset.treeLayer=e;let s=document.createElement("div");s.className="tree-category-row tree-category-plain";let r=document.createElement("button");r.type="button",r.className="tree-expand",r.textContent="\u25B8",r.setAttribute("aria-expanded","false"),r.dataset.act="cat-expand";let o=document.createElement("i");o.className="swatch",o.style.background=an[t.cat||t.els[0].cat][2];let a=document.createElement("button");a.type="button",a.className="tree-category-name",a.dataset.act="cat-select";let l=document.createElement("small");l.className="tree-count",s.append(r,o,a,l);let c=document.createElement("div");c.className="tree-category-marks",c.hidden=!0,i.append(s,c),n.body.append(i),n.cats.set(e,{g:t,wrap:i,row:s,ex:r,name:a,count:l,marks:c,rendered:null})}sl(n)}}function sl(n){for(let t of n?[n]:ws.values()){let e=t.rec;t.name.textContent=Fe(e),t.name.title=it("selectOnly"),t.ex.setAttribute("aria-label",it("expand")+" "+Fe(e)),t.ex.title=it("expand"),t.vis.setAttribute("aria-label",it("showBuilding",Fe(e)));let i=e.units.length>1?za(e,e.units):"";t.count.textContent=i?i+" \xB7 "+it("catCount",Dt(e.elements.length)):it("partCount",e.cats.size,Dt(e.elements.length));for(let s of t.cats.values()){let r=it(at.solo?"expand":"expandOnly");s.name.textContent=gp(s.g),s.name.title=it(at.solo?"selectOnly":"pickWhole"),s.ex.setAttribute("aria-label",r+" "+gp(s.g)),s.ex.title=r,s.count.textContent=s.g.row&&za(e,s.g.units)||it("catCount",Dt(s.g.els.length)),s.rendered&&eo(t,s,s.rendered.filter)}}}var gp=n=>n.row?it("rowName",n.row):mr(n.cat),Au=n=>(n.uid+" "+n.uidEn+" "+n.n+" "+n.nEn+" "+Mp(n.n)+" "+an[n.cat][1]+" "+an[n.cat][3]).toLowerCase().replaceAll("chequer","checker");function eo(n,t,e=""){let i=!!t.g.row,s=o=>Au(o).includes(e),r=i?t.g.units.filter(o=>!e||o.els.some(s)).map(o=>o.els[0]):t.g.els.filter(o=>!e||s(o));t.marks.replaceChildren();for(let o of r.slice(0,Fh)){let a=document.createElement("div");a.className="tree-leaf",a.dataset.eid=o.id,i&&(a.dataset.unit="1");let l=document.createElement("label");l.className="nav-check-target";let c=document.createElement("input");c.type="checkbox",c.className="nav-check",c.dataset.act="leaf-check",c.setAttribute("aria-label",i?_r(o):no(o)),l.append(c);let h=document.createElement("button");h.type="button",h.className="tree-leaf-name",h.dataset.act="leaf-select",at.solo||(h.title=it("pickWhole"));let d=document.createElement("b");d.textContent=i?_r(o):no(o);let u=document.createElement("small");u.textContent=i?it("catCount",Dt(o.unit.els.length))+" \xB7 "+it("gndAt",on(o.gnd)):[Vh(o)?Vh(o)+" mm":"",o.z?(rt.elevationDetails?"EL. "+on(o.base+o.z[0]/1e3)+" ~ "+on(o.base+o.z[1]/1e3):hi(o.z[0])+" ~ "+hi(o.z[1]))+" m":""].filter(Boolean).join(" \xB7 "),h.append(d,u),a.append(l,h),t.marks.append(a),(i?o.unit.els.every(f=>f.hidden):o.hidden)&&(a.style.opacity=".45")}if(r.length>Fh){let o=document.createElement("div");o.className="tree-more",o.textContent=it("more",Dt(r.length-Fh)),t.marks.append(o)}if(!r.length){let o=document.createElement("div");o.className="tree-empty",o.textContent=it("noMatch"),t.marks.append(o)}t.rendered={filter:e},rm(t)}function rm(n){for(let t of n.marks.querySelectorAll(".tree-leaf")){let e=Vt[+t.dataset.eid],i=t.dataset.unit?e.unit.els.some(r=>zt.has(r.id)):zt.has(e.id);t.classList.toggle("is-selected",i);let s=t.querySelector(".nav-check");s&&(s.checked=i)}}function db(){var e;let n=new Map,t=new Map;for(let i of zt){let s=Vt[i];n.set(s.rec.id,(n.get(s.rec.id)||0)+1);let r=s.rec.id+"|"+(s.rec.rows&&((e=s.unit)!=null&&e.row)?"row:"+s.unit.row:s.cat);t.set(r,(t.get(r)||0)+1)}for(let i of ws.values()){let s=n.get(i.rec.id)||0,r=s?i.rec.elements.filter(Xe).length:1;i.part.classList.toggle("tree-sel-all",s>0&&s>=r),i.part.classList.toggle("tree-sel-some",s>0&&s<r),i.part.toggleAttribute("data-out-of-scope",!!at.solo&&at.solo!==i.rec.id);for(let o of i.cats.values()){let a=t.get(i.rec.id+"|"+o.g.key)||0,l=a?o.g.els.filter(Xe).length:1;o.wrap.classList.toggle("tree-sel-all",a>0&&a>=l),o.wrap.classList.toggle("tree-sel-some",a>0&&a<l),o.rendered&&!o.marks.hidden&&rm(o)}}}function Xa(n,t,e){t.hidden=!e,n.setAttribute("aria-expanded",String(e)),n.textContent=e?"\u25BE":"\u25B8"}function Ru(n,t){let e=uo(n);if(t.ctrlKey||t.metaKey){let i=new Set(zt);e.forEach(s=>i.add(s)),qn(i,{jump:!0})}else if(t.shiftKey){let i=new Set(zt);e.forEach(s=>i.delete(s)),qn(i)}else qn(e,{jump:!0})}tt("markTree").addEventListener("click",n=>{let t=n.target.closest("[data-act]");if(!t)return;let e=t.closest(".tree-part"),i=ws.get(e.dataset.treePart),s=t.dataset.act;if(s==="part-vis"){at.bldVis[i.rec.id]=t.checked,ao.delete(i.rec.id),qe();return}if(s==="part-expand"){let d=i.body.hidden;sm(i),Xa(i.ex,i.body,d),d&&La(i.rec,n);return}if(s==="part-select"){La(i.rec,n);return}let r=t.closest(".tree-category"),o=r&&i.cats.get(r.dataset.treeLayer);if(s==="cat-expand"||s==="cat-select"){let d=o.g.els.filter(Xe).map(u=>u.id);if(s==="cat-expand"){let u=o.marks.hidden;if(u&&!o.rendered&&eo(i,o,o.g.els.some(f=>Au(f).includes(Dn))?Dn:""),Xa(o.ex,o.marks,u),!u||!at.solo)return}Ru(d,n),!at.solo&&We==="layers"&&en("");return}if(!at.solo){La(i.rec,n);return}let a=t.closest(".tree-leaf"),l=+a.dataset.eid,c=a.dataset.unit?Vt[l].unit.els.filter(Xe).map(d=>d.id):[l],h=c.some(d=>zt.has(d));if(s==="leaf-check"){let d=new Set(zt);for(let u of c)t.checked?d.add(u):d.delete(u);qn(d,{jump:t.checked});return}if(s==="leaf-select"){if(n.ctrlKey||n.metaKey){let d=new Set(zt);for(let u of c)h?d.delete(u):d.add(u);qn(d,{jump:!0})}else qn(c,{jump:!0});We==="layers"&&en("")}});var Dn="";function Cu(n){Dn=n.trim().toLowerCase().replaceAll("chequer","checker");let t=!Dn;for(let e of ws.values()){let i=e.rec;if(!Dn){e.part.hidden=!1;for(let a of e.cats.values())a.wrap.hidden=!1,a.rendered&&a.rendered.filter&&eo(e,a,"");continue}let s=[i.id,i.name,i.nameEn,rt.buildingNames[i.id]||"",rt.partNames[i.id]||""].join(" ").toLowerCase().includes(Dn),r=s,o=new Map;for(let[a,l]of i.groups){let c=s||(l.row?["Row "+l.row,l.row+" \u6392",l.row+"\u6392"]:[a,an[a][1],an[a][3]]).join("|").toLowerCase().includes(Dn);(c||l.els.some(h=>Au(h).includes(Dn)))&&(r=!0,o.set(a,c?"all":"some"))}if(e.part.hidden=!r,!!r){t=!0,s||(sm(e),Xa(e.ex,e.body,!0));for(let a of e.cats.values()){let l=o.get(a.g.key);a.wrap.hidden=!l,l==="some"?(eo(e,a,Dn),Xa(a.ex,a.marks,!0)):a.rendered&&a.rendered.filter&&eo(e,a,"")}}}tt("treeNone").hidden=t}tt("markSearch").addEventListener("input",n=>Cu(n.target.value));tt("searchClear").onclick=()=>{tt("markSearch").value="",Cu("")};function fb(){let n=ki();rt.elevationDetails&&Mt.axis===2&&!at.solo&&(n.min.y=bs.min.y,n.max.y=bs.max.y);let t=["x","z","y"][Mt.axis],e=Mt.axis===1?-1:1,i=n.min[t]*e*1e3,s=n.max[t]*e*1e3;return i>s&&([i,s]=[s,i]),Mt.axis===2&&(i=Math.min(i,-3e3),s=Math.max(s,1e3)),[Math.floor(i/100)*100,Math.ceil(s/100)*100]}function rl(){let[n,t]=fb();for(let e of["cutPosition","cutSlider"]){let i=tt(e);i.min=n,i.max=t,i.value=Mt.position}tt("cutSlider").step=Mt.axis===2?10:100,tt("cutEnabled").checked=Mt.enabled,tt("cutAxis").value=String(Mt.axis),tt("cutSide").value=Mt.side,tt("cutThickness").value=Mt.thickness,tt("cutInfo").textContent=it("cutInfo",Ya[Mt.axis],Dt(Mt.position)+(rt.elevationDetails?" mm"+(Mt.axis===2?" = EL. "+on(Mt.position/1e3+ln)+" m":""):""),Mt.side==="slice"?it("cutSlice",Dt(Mt.thickness)):it("cutHalf"))}function xi(){au(),rl(),_s=null;for(let n of[...zt])io(Vt[n].box)||zt.delete(n);qe()}tt("cutEnabled").onchange=n=>{Mt.enabled=n.target.checked,xi()};tt("cutAxis").onchange=n=>{Mt.axis=+n.target.value;let e=ki().getCenter(new D);Mt.position=Mt.axis===2?1500:Math.round(Oa(e,Mt.axis)/10)*10,xi()};for(let n of["cutPosition","cutSlider"])tt(n).oninput=t=>{let e=Number(t.target.value);Number.isFinite(e)&&(Mt.position=e,Mt.enabled=!0,xi())};tt("cutThickness").oninput=n=>{Mt.thickness=Math.max(1,Math.min(4e5,Number(n.target.value)||1)),xi()};tt("cutSide").onchange=n=>{Mt.side=n.target.value,xi()};tt("cutFace").onclick=()=>{Mt.enabled=!0,xi(),po(["right","front","top"][Mt.axis],{keepCut:!0})};tt("cutClear").onclick=()=>{Mt.enabled=!1,xi()};var Mr=[];function Iu(){let n=tt("savedCuts"),t=n.value;n.replaceChildren();let e=document.createElement("option");e.value="",e.textContent=it("savedPick"),n.append(e),Mr.forEach((i,s)=>{let r=document.createElement("option");r.value=String(s),r.textContent=i.name,n.append(r)}),n.value=t&&Mr[+t]?t:""}tt("cutSave").onclick=()=>{let n=tt("cutName").value.trim()||Ya[Mt.axis]+"="+Dt(Mt.position);Mr.push({name:n,cut:{...Mt,enabled:!0},view:fo(),solo:at.solo}),Iu(),tt("savedCuts").value=String(Mr.length-1),tt("cutName").value=""};tt("savedCuts").onchange=n=>{let t=Mr[Number(n.target.value)];n.target.value===""||!t||(t.solo!==at.solo&&Wi(t.solo,{fit:!1}),Object.assign(Mt,t.cut),xi(),Ts(),Yn(t.view))};tt("cutDelete").onclick=()=>{let n=tt("savedCuts").value;n!==""&&(Mr.splice(Number(n),1),tt("savedCuts").value="",Iu())};document.querySelectorAll("[data-view]").forEach(n=>{n.onclick=()=>po(n.dataset.view)});tt("direction").onchange=n=>po(n.target.value);tt("zoomIn").onclick=()=>{qi(),Es(1.25)};tt("zoomOut").onclick=()=>{qi(),Es(.8)};tt("reset").onclick=()=>{Tr(),po(ct.mode)};tt("bestAngle").onclick=Yp;Pe.onchange=()=>{Ts(),Yi(),We==="measure"&&Pe.value&&en(""),Zn()};tt("measureClear").onclick=()=>{Ts(),Yi()};tt("finishMeasure").onclick=yu;tt("navBack").onclick=()=>{ro&&(qi(),Yn(ro),gu())};tt("opt-edges").onchange=n=>{at.edges=n.target.checked,_s=null,qe({tree:!1})};tt("opt-shadow").checked=xe.shadowMap.enabled;tt("opt-shadow").onchange=n=>{xe.shadowMap.enabled=n.target.checked,qa();for(let t of Ep)t.needsUpdate=!0;Bn()};tt("opt-labels").checked=at.labels;tt("opt-labels").onchange=n=>{at.labels=n.target.checked,qe({tree:!1})};tt("opt-under").onchange=n=>{at.under=n.target.checked,qe({tree:!1})};var pb=Vi("main"),Pu={views:tt("openViews"),layers:tt("openLayers"),frame:tt("openFrame"),measure:tt("openMeasure")};function en(n){We=n,vs.dataset.panel=n,pb.toggleAttribute("data-drawer-open",n==="layers"),tt("framePanel").hidden=n!=="frame";for(let[t,e]of Object.entries(Pu))e.setAttribute("aria-expanded",String(t===n)),e.setAttribute("aria-pressed",String(t===n||t==="measure"&&!!Pe.value))}for(let[n,t]of Object.entries(Pu))t.onclick=()=>{if(We===n){en("");return}n==="frame"&&Pe.value&&yu(),n==="frame"&&om("replace"),en(n)};tt("closeLayers").onclick=()=>{en(""),Pu.layers.focus()};tt("finishFrame").onclick=()=>en("");function om(n){eu=n;for(let t of document.querySelectorAll("[data-frame-mode]"))t.setAttribute("aria-pressed",String(t.dataset.frameMode===n))}document.querySelectorAll("[data-frame-mode]").forEach(n=>{n.onclick=()=>om(n.dataset.frameMode)});var pi=tt("variant"),iu=tt("language"),mb=()=>rt.treeGroups(ho,Sr);function gb(){let n=at.solo||"";pi.replaceChildren();let t=document.createElement("option");t.value="",t.textContent=it("wholeSite"),pi.append(t);for(let[e,i]of mb()){if(!i.length)continue;let s=document.createElement("optgroup");s.label=it(e),pi.append(s);for(let r of i){let o=document.createElement("option");o.value=r.id,o.textContent=Fe(r),s.append(o)}}pi.value=n}var xb=["instructions","selNote","frameNote"].map(n=>[n,[...document.querySelectorAll(`[data-i18n="${n}"]`)]]);function am(){for(let[n,t]of xb)for(let e of t)e.dataset.i18n=at.solo?n+"One":n,e.textContent=it(e.dataset.i18n);tt("markTree").classList.toggle("is-whole",!at.solo),sl()}var Oh=window.history;function lm(n){let t=at.solo,e=Oh.state;t&&!n&&!(e!=null&&e.step)?Oh.pushState({solo:t,step:1},""):Oh.replaceState({...e,solo:t},"")}addEventListener("popstate",n=>{!n.state||!("solo"in n.state)||(n.state.solo!==at.solo?(Zi(),Wi(n.state.solo,{step:!1})):mo())});function Wi(n,{fit:t=!0,step:e=!0}={}){let i=at.solo;if(at.solo=n&&pn.some(s=>s.id===n)?n:null,pi.value=at.solo||"",i!==at.solo&&(zt.clear(),am()),rt.adaptiveShadows){let s=ki();at.solo||(s.min.y=Math.min(s.min.y,bs.min.y),s.max.y=Math.max(s.max.y,Math.min(bs.max.y,20))),xM(s)}qe(),rl(),t&&(Ts(),ct.mode==="iso"?Yn(wr(ki(),pu,On(),ja)):Yn(mu(ki(),ct.mode)),gu()),e&&lm(i),mo()}pi.onchange=()=>Wi(pi.value||null);var _b=kf(tt("siteArea"),ur,Qe);function mo(){let n=new URL(location.href);n.searchParams.set("lang",ur()),n.searchParams.set("theme",Qe()?"light":"dark"),at.solo?n.searchParams.set("b",at.solo):n.searchParams.delete("b"),n.href!==location.href&&history.replaceState(history.state,"",n.href)}function cm(){Bf(),document.title=it("docTitle"),rt.elevationDetails&&(Vi('[data-i18n="scope1"]').textContent=it("scope1",...wM.map(on))),tt("summary").textContent=it("summary",ho.length,Sr.length,Dt(Vt.length)),_b(),gb(),hb(),sl(),Iu(),rl(),Yi(),hm(),jp(),tm(),Kp(),Jp(),Se&&(Hi.textContent=$p()+rt.measureHint(Se,pi.value,ur())),Dn&&Cu(Dn)}iu.value=ur();iu.onchange=()=>{Sh(iu.value),cm(),mo(),Bn()};function hm(){let n=tt("themeToggle");n.textContent=Qe()?it("dark"):it("light"),n.setAttribute("aria-pressed",String(Qe()))}function um(){let n=Qe();bn.color.set(rt.groundColors[n?0:1]),tn&&(Za.color.set(n?"#a08c66":"#2e281e"),Rp()),Da.clear(),hm(),Bn()}tt("themeToggle").onclick=()=>{xr.dataset.theme=Qe()?"dark":"light";try{localStorage.setItem("rebar-viewer-theme",xr.dataset.theme)}catch{}um(),mo()};var Bh=tt("chromeNote"),xp=0;function yb(n){Bh.textContent=it(n),Bh.hidden=!1,clearTimeout(xp),xp=setTimeout(()=>{Bh.hidden=!0},5500)}function vb(n){return n.normalize("NFKC").replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-|-$/g,"").slice(0,96)||"site-model"}function zh(n,t,e){let i=[],s="";for(let r of t.trim().match(/[^\s\u2e80-\uffff]+|[\s\u2e80-\uffff]/gu)||[])s&&n.measureText(s+r).width>e&&(i.push(s.trim()),s=""),s+=r;return s.trim()&&i.push(s.trim()),i}async function Mb(){let n=Ae(),t=Me(),e=rt.imageTitleHeight,i=Math.min(Math.min(4,2*xe.getPixelRatio()),6e3/Math.max(n,t+e)),s=document.createElement("canvas");s.width=Math.floor(n*i),s.height=Math.floor((t+e)*i);let r=s.getContext("2d",{alpha:!1});r.scale(i,i);let o=getComputedStyle(xr);if(r.fillStyle=o.getPropertyValue("--bg").trim()||"#0c1522",r.fillRect(0,0,n,t+e),!Qe()){let u=r.createRadialGradient(n*.52,e+t*.42,0,n*.52,e+t*.42,Math.max(n,t)*.77);u.addColorStop(0,"#1c3046"),u.addColorStop(1,"#0b1421"),r.fillStyle=u,r.fillRect(0,e,n,t)}r.fillStyle=o.getPropertyValue("--chrome").trim()||"#101c2b",r.fillRect(0,0,n,e),r.fillStyle=o.getPropertyValue("--text").trim()||"#f2f7ff",r.font='700 16px "Microsoft YaHei",system-ui';let a=tt("modelVersion").previousElementSibling.textContent.trim()+" "+tt("modelVersion").textContent.trim();at.solo&&(a+=" \xB7 "+Fe(pn.find(u=>u.id===at.solo))),rt.imageTitleHeight===52?(r.textBaseline="middle",zh(r,a,n-32).slice(0,2).forEach((u,f,m)=>r.fillText(u,16,e/2+1+(f-(m.length-1)/2)*19))):zh(r,a,n-24).slice(0,2).forEach((u,f)=>r.fillText(u,12,17+f*17));let l=xe.getPixelRatio();try{xe.setPixelRatio(i),xe.setSize(n,t,!1),xe.render(Fn,Ee),r.drawImage(oe,0,e,n,t)}finally{xe.setPixelRatio(l),Eu()}if(at.labels){r.save(),r.translate(0,e),Bp(r),r.restore(),r.font=`600 ${Zh()}px "Microsoft YaHei",system-ui`,r.textBaseline="middle";for(let u of Gi){if(!u.visible)continue;let[f,m]=u.at,x=u.shown,g=u.w,p=Np();r.fillStyle=Qe()?"#ffffffe6":"#101c2bd9",r.strokeStyle=Qe()?"#8199ae":"#3b4f68",r.fillRect(f-g/2,e+m-p/2,g,p),r.strokeRect(f-g/2+.5,e+m-p/2+.5,g-1,p-1),r.fillStyle=Qe()?"#12243a":"#f2f7ff",r.textAlign="center",r.fillText(x,f,e+m),r.textAlign="start"}}r.save(),r.translate(0,e),Su(r,n,t,!1),r.restore();let c=Qp();if(c){r.font='600 13px "Microsoft YaHei",system-ui',r.textBaseline="alphabetic";let u=[c.title,...c.lines].flatMap(g=>zh(r,g,260)),f=20+u.length*17,m=16,x=e+t-f-40;r.fillStyle=o.getPropertyValue("--chrome").trim(),r.fillRect(m,x,284,f),r.strokeStyle="#67bdd9",r.strokeRect(m+.5,x+.5,283,f-1),r.fillStyle=o.getPropertyValue("--text").trim(),u.forEach((g,p)=>r.fillText(g,m+10,x+22+17*p))}let h=await new Promise(u=>s.toBlob(u,"image/png"));if(!h)throw Error("PNG failed");let d=document.createElement("a");d.href=URL.createObjectURL(h),d.download=vb(a)+".png",d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),3e3),window.__lastExport={width:s.width,height:s.height,bytes:h.size,name:d.download}}tt("saveImage").onclick=async()=>{let n=tt("saveImage");n.disabled=!0;try{await Mb()}catch(t){console.warn(t),yb("noteSaveFail")}finally{n.disabled=!1}};new ResizeObserver(()=>Eu()).observe(oe);new ResizeObserver(()=>{let n=Vi(".toolbar").getBoundingClientRect(),t=vs.getBoundingClientRect();vs.style.setProperty("--chrome-legend-top",Math.max(5,n.bottom-t.top+4)+"px"),em()}).observe(Vi(".toolbar"));new ResizeObserver(em).observe(vs);if(rt.resizeLabels){let n=new ResizeObserver(()=>Bn());for(let t of Fp)n.observe(t)}rt.equipmentRows||Up();ub();au();cm();um();Eu();Vp();var kh=Na.get("b");am();kh&&pn.some(n=>n.id===kh)?Wi(kh,{step:!1}):(rt.terrainGrid&&Wi(null,{fit:!1,step:!1}),ct.mode="iso",Yn(wr(ki(),pu,On(),ja)));tl();Yi();qe();lm(at.solo);mo();xr.dataset.viewerReady="true";window.__viewer={scene:Fn,renderer:xe,records:pn,elements:Vt,selection:zt,state:at,cut:Mt,nav:ct,get camera(){return Ee},setSelection:qn,selectHits:Qh,clearSelection:Tr,setView:po,fitCurrent:Gp,pickAt:Va,windowSelect:Zp,project:Xp,render:Bn,renderNow:nl,snapshot:fo,restore:Yn,zoomAt:Es,panBy:zi,orbitBy:ys,jumpTo:xu,bestAngle:Yp,setSolo:Wi,applyCut:xi,measureAt:tu,snapMeasure:Mu,screenToUV:vu,uvToScreen:Oi,viewPlane:Ar,get measure(){return{points:Mn,geometry:Se,text:Hi.textContent}},setElementHidden:fu,setElementColor:du,refresh:qe,stats:()=>({...Wa,buildMs:zp,...tn?{holeMs:Dp}:{},elements:Vt.length,meshes:$a.length,edges:Ja.length}),selectionBox:el,freeArea:On,worldPerPixel:Xi,labels:Gi,...tn?{groundAbs:mi,ground:fn,GRID:hu,holeMeshes:co}:{}};})();
