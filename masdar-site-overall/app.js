(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var nh="170";var xm=0,ku=1,_m=2;var jd=1,ih=2,ni=3,Ii=0,He=1,ke=2,Ri=0,Xs=1,Hu=2,Vu=3,Gu=4,ym=5,is=100,vm=101,Mm=102,bm=103,Sm=104,Em=200,wm=201,Tm=202,Am=203,Bl=204,zl=205,Rm=206,Cm=207,Im=208,Pm=209,Lm=210,Dm=211,Um=212,Nm=213,Fm=214,kl=0,Hl=1,Vl=2,$s=3,Gl=4,Wl=5,Xl=6,ql=7,Qd=0,Om=1,Bm=2,Ci=0,zm=1,km=2,Hm=3,sh=4,Vm=5,Gm=6,Wm=7;var tf=300,Js=301,Ks=302,Yl=303,Zl=304,ma=306,$l=1e3,os=1001,Jl=1002,In=1003,Xm=1004;var _o=1005;var Hn=1006,al=1007;var as=1008;var oi=1009,ef=1010,nf=1011,Hr=1012,rh=1013,ls=1014,ii=1015,$r=1016,oh=1017,ah=1018,js=1020,sf=35902,rf=1021,of=1022,Cn=1023,af=1024,lf=1025,qs=1026,Qs=1027,cf=1028,lh=1029,hf=1030,ch=1031;var hh=1033,Wo=33776,Xo=33777,qo=33778,Yo=33779,Kl=35840,jl=35841,Ql=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,lc=37812,cc=37813,hc=37814,uc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,xc=37821,Zo=36492,_c=36494,yc=36495,uf=36283,vc=36284,Mc=36285,bc=36286;var $o=2300,Sc=2301,ll=2302,Wu=2400,Xu=2401,qu=2402;var qm=3200,Ym=3201;var df=0,Zm=1,Ti="",$e="srgb",or="srgb-linear",ga="linear",ce="srgb";var Rs=7680,ff=7681;var pf=514;var mf=517;var Jo=519,$m=512,Jm=513,Km=514,gf=515,jm=516,Qm=517,tg=518,eg=519,Yu=35044;var Zu="300 es",si=2e3,Ko=2001,Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$u=1234567,Br=Math.PI/180,Vr=180/Math.PI;function ar(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]).toLowerCase()}function Je(n,t,e){return Math.max(t,Math.min(e,n))}function uh(n,t){return(n%t+t)%t}function ng(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function ig(n,t,e){return n!==t?(e-n)/(t-n):0}function zr(n,t,e){return(1-e)*n+e*t}function sg(n,t,e,i){return zr(n,t,1-Math.exp(-e*i))}function rg(n,t=1){return t-Math.abs(uh(n,t*2)-t)}function og(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function ag(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function lg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function cg(n,t){return n+Math.random()*(t-n)}function hg(n){return n*(.5-Math.random())}function ug(n){n!==void 0&&($u=n);let t=$u+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dg(n){return n*Br}function fg(n){return n*Vr}function pg(n){return(n&n-1)===0&&n!==0}function mg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function gg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xg(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ye(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ci={DEG2RAD:Br,RAD2DEG:Vr,generateUUID:ar,clamp:Je,euclideanModulo:uh,mapLinear:ng,inverseLerp:ig,lerp:zr,damp:sg,pingpong:rg,smoothstep:og,smootherstep:ag,randInt:lg,randFloat:cg,randFloatSpread:hg,seededRandom:ug,degToRad:dg,radToDeg:fg,isPowerOfTwo:pg,ceilPowerOfTwo:mg,floorPowerOfTwo:gg,setQuaternionFromProperEuler:xg,normalize:Ye,denormalize:Vs},qt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],_=s[4],y=s[7],A=s[2],R=s[5],T=s[8];return r[0]=o*x+a*v+l*A,r[3]=o*m+a*_+l*R,r[6]=o*p+a*y+l*T,r[1]=c*x+h*v+d*A,r[4]=c*m+h*_+d*R,r[7]=c*p+h*y+d*T,r[2]=u*x+f*v+g*A,r[5]=u*m+f*_+g*R,r[8]=u*p+f*y+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=e*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cl.makeScale(t,e)),this}rotate(t){return this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cl=new Bt;function xf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function jo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _g(){let n=jo("canvas");return n.style.display="block",n}var Ju={};function Fr(n){n in Ju||(Ju[n]=!0,console.warn(n))}function yg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function vg(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Mg(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:or,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(n.r=ri(n.r),n.g=ri(n.g),n.b=ri(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(n.r=Ys(n.r),n.g=Ys(n.g),n.b=Ys(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ti?ga:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ku=[.64,.33,.3,.6,.15,.06],ju=[.2126,.7152,.0722],Qu=[.3127,.329],td=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ed=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[or]:{primaries:Ku,whitePoint:Qu,transfer:ga,toXYZ:td,fromXYZ:ed,luminanceCoefficients:ju,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:Ku,whitePoint:Qu,transfer:ce,toXYZ:td,fromXYZ:ed,luminanceCoefficients:ju,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}});var Cs,Ec=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Cs===void 0&&(Cs=jo("canvas")),Cs.width=t.width,Cs.height=t.height;let i=Cs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=jo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ri(e[i]/255)*255):e[i]=ri(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bg=0,Qo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=ar(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hl(s[o].image)):r.push(hl(s[o]))}else r=hl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function hl(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ec.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sg=0,xn=class n extends Pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=os,s=os,r=Hn,o=as,a=Cn,l=oi,c=n.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=ar(),this.name="",this.source=new Qo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $l:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case Jl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $l:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case Jl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=tf;xn.DEFAULT_ANISOTROPY=1;var re=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(f+1)/2,A=(p+1)/2,R=(h+u)/4,T=(d+x)/4,C=(g+m)/4;return _>y&&_>A?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=R/i,r=T/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=R/s,r=C/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=T/r,s=C/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wc=class extends Pi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new xn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Qo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends wc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ta=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tc=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==g){let m=1-a,p=l*u+c*f+h*g+d*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let A=Math.sqrt(_),R=Math.atan2(A,p*v);m=Math.sin(m*R)/A,a=Math.sin(a*R)/A}let y=a*v;if(l=l*m+u*y,c=c*m+f*y,h=h*m+g*y,d=d*m+x*y,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ul.copy(this).projectOnVector(t),this.sub(ul)}reflect(t){return this.sub(ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ul=new U,nd=new Pn,Te=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yo.copy(i.boundingBox)),yo.applyMatrix4(t.matrixWorld),this.union(yo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ir),vo.subVectors(this.max,Ir),Is.subVectors(t.a,Ir),Ps.subVectors(t.b,Ir),Ls.subVectors(t.c,Ir),vi.subVectors(Ps,Is),Mi.subVectors(Ls,Ps),Ji.subVectors(Is,Ls);let e=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Ji.z,Ji.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Ji.z,0,-Ji.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Ji.y,Ji.x,0];return!dl(e,Is,Ps,Ls,vo)||(e=[1,0,0,0,1,0,0,0,1],!dl(e,Is,Ps,Ls,vo))?!1:(Mo.crossVectors(vi,Mi),e=[Mo.x,Mo.y,Mo.z],dl(e,Is,Ps,Ls,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Kn=[new U,new U,new U,new U,new U,new U,new U,new U],Tn=new U,yo=new Te,Is=new U,Ps=new U,Ls=new U,vi=new U,Mi=new U,Ji=new U,Ir=new U,vo=new U,Mo=new U,Ki=new U;function dl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ki.fromArray(n,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=i.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Eg=new Te,Pr=new U,fl=new U,tr=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Eg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Pr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(fl)),this.expandByPoint(Pr.copy(t.center).sub(fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},jn=new U,pl=new U,bo=new U,bi=new U,ml=new U,So=new U,gl=new U,cs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){pl.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(pl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(bo),a=bi.dot(this.direction),l=-bi.dot(bo),c=bi.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pl).addScaledVector(bo,u),f}intersectSphere(t,e){jn.subVectors(t.center,this.origin);let i=jn.dot(this.direction),s=jn.dot(jn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,i,s,r){ml.subVectors(e,t),So.subVectors(i,t),gl.crossVectors(ml,So);let o=this.direction.dot(gl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,t);let l=a*this.direction.dot(So.crossVectors(bi,So));if(l<0)return null;let c=a*this.direction.dot(ml.cross(bi));if(c<0||l+c>o)return null;let h=-a*bi.dot(gl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class n{constructor(t,e,i,s,r,o,a,l,c,h,d,u,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,u,f,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,d,u,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),o=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wg,t,Tg)}lookAt(t,e,i){let s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),Si.crossVectors(i,un),Si.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Si.crossVectors(i,un)),Si.normalize(),Eo.crossVectors(un,Si),s[0]=Si.x,s[4]=Eo.x,s[8]=un.x,s[1]=Si.y,s[5]=Eo.y,s[9]=un.y,s[2]=Si.z,s[6]=Eo.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],_=i[7],y=i[11],A=i[15],R=s[0],T=s[4],C=s[8],b=s[12],S=s[1],L=s[5],M=s[9],I=s[13],D=s[2],O=s[6],N=s[10],V=s[14],F=s[3],q=s[7],$=s[11],it=s[15];return r[0]=o*R+a*S+l*D+c*F,r[4]=o*T+a*L+l*O+c*q,r[8]=o*C+a*M+l*N+c*$,r[12]=o*b+a*I+l*V+c*it,r[1]=h*R+d*S+u*D+f*F,r[5]=h*T+d*L+u*O+f*q,r[9]=h*C+d*M+u*N+f*$,r[13]=h*b+d*I+u*V+f*it,r[2]=g*R+x*S+m*D+p*F,r[6]=g*T+x*L+m*O+p*q,r[10]=g*C+x*M+m*N+p*$,r[14]=g*b+x*I+m*V+p*it,r[3]=v*R+_*S+y*D+A*F,r[7]=v*T+_*L+y*O+A*q,r[11]=v*C+_*M+y*N+A*$,r[15]=v*b+_*I+y*V+A*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*c*d-r*a*u+i*c*u+s*a*f-i*l*f)+x*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+m*(+e*c*d-e*a*f-r*o*d+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*d+e*a*u+s*o*d-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=d*m*c-x*u*c+x*l*f-a*m*f-d*l*p+a*u*p,_=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,y=h*x*c-g*d*c+g*a*f-o*x*f-h*a*p+o*d*p,A=g*d*l-h*x*l-g*a*u+o*x*u+h*a*m-o*d*m,R=e*v+i*_+s*y+r*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/R;return t[0]=v*T,t[1]=(x*u*r-d*m*r-x*s*f+i*m*f+d*s*p-i*u*p)*T,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*T,t[3]=(d*l*r-a*u*r-d*s*c+i*u*c+a*s*f-i*l*f)*T,t[4]=_*T,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*T,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*T,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*T,t[8]=y*T,t[9]=(g*d*r-h*x*r-g*i*f+e*x*f+h*i*p-e*d*p)*T,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*T,t[11]=(h*a*r-o*d*r-h*i*c+e*d*c+o*i*f-e*a*f)*T,t[12]=A*T,t[13]=(h*x*s-g*d*s+g*i*u-e*x*u-h*i*m+e*d*m)*T,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*T,t[15]=(o*d*s-h*a*s+h*i*l-e*d*l-o*i*u+e*a*u)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,x=o*h,m=o*d,p=a*d,v=l*c,_=l*h,y=l*d,A=i.x,R=i.y,T=i.z;return s[0]=(1-(x+p))*A,s[1]=(f+y)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(f-y)*R,s[5]=(1-(u+p))*R,s[6]=(m+v)*R,s[7]=0,s[8]=(g+_)*T,s[9]=(m-v)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),a=Ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],An.copy(this);let c=1/r,h=1/o,d=1/a;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=d,An.elements[9]*=d,An.elements[10]*=d,e.setFromRotationMatrix(An),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=si){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),f,g;if(a===si)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ko)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=si){let l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(o-r),u=(e+t)*c,f=(i+s)*h,g,x;if(a===si)g=(o+r)*d,x=-2*d;else if(a===Ko)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ds=new U,An=new le,wg=new U(0,0,0),Tg=new U(1,1,1),Si=new U,Eo=new U,un=new U,id=new le,sd=new Pn,Vn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return id.makeRotationFromQuaternion(t),this.setFromRotationMatrix(id,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sd.setFromEuler(this),this.setFromQuaternion(sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ag=0,rd=new U,Us=new Pn,Qn=new le,wo=new U,Lr=new U,Rg=new U,Cg=new Pn,od=new U(1,0,0),ad=new U(0,1,0),ld=new U(0,0,1),cd={type:"added"},Ig={type:"removed"},Ns={type:"childadded",child:null},xl={type:"childremoved",child:null},Ve=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new Vn,i=new Pn,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Bt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(od,t)}rotateY(t){return this.rotateOnAxis(ad,t)}rotateZ(t){return this.rotateOnAxis(ld,t)}translateOnAxis(t,e){return rd.copy(t).applyQuaternion(this.quaternion),this.position.add(rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(od,t)}translateY(t){return this.translateOnAxis(ad,t)}translateZ(t){return this.translateOnAxis(ld,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wo.copy(t):wo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Lr,wo,this.up):Qn.lookAt(wo,Lr,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(Qn),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cd),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ig),xl.child=t,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cd),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,Rg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Cg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new U(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new U,ti=new U,_l=new U,ei=new U,Fs=new U,Os=new U,hd=new U,yl=new U,vl=new U,Ml=new U,bl=new re,Sl=new re,El=new re,ss=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Rn.subVectors(s,e),ti.subVectors(i,e),_l.subVectors(t,e);let o=Rn.dot(Rn),a=Rn.dot(ti),l=Rn.dot(_l),c=ti.dot(ti),h=ti.dot(_l),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ei.x),l.addScaledVector(o,ei.y),l.addScaledVector(a,ei.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return bl.setScalar(0),Sl.setScalar(0),El.setScalar(0),bl.fromBufferAttribute(t,e),Sl.fromBufferAttribute(t,i),El.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bl,r.x),o.addScaledVector(Sl,r.y),o.addScaledVector(El,r.z),o}static isFrontFacing(t,e,i,s){return Rn.subVectors(i,e),ti.subVectors(t,e),Rn.cross(ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Rn.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Fs.subVectors(s,i),Os.subVectors(r,i),yl.subVectors(t,i);let l=Fs.dot(yl),c=Os.dot(yl);if(l<=0&&c<=0)return e.copy(i);vl.subVectors(t,s);let h=Fs.dot(vl),d=Os.dot(vl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Fs,o);Ml.subVectors(t,r);let f=Fs.dot(Ml),g=Os.dot(Ml);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Os,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return hd.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(hd,a);let p=1/(m+x+u);return o=x*p,a=u*p,e.copy(i).addScaledVector(Fs,o).addScaledVector(Os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},To={h:0,s:0,l:0};function wl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=uh(t,1),e=Je(e,0,1),i=Je(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=wl(o,r,t+1/3),this.g=wl(o,r,t),this.b=wl(o,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let i=_f[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return ee.fromWorkingColorSpace(ze.copy(this),t),Math.round(Je(ze.r*255,0,255))*65536+Math.round(Je(ze.g*255,0,255))*256+Math.round(Je(ze.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(ze.copy(this),e);let i=ze.r,s=ze.g,r=ze.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=$e){ee.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,i=ze.g,s=ze.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(To);let i=zr(Ei.h,To.h,e),s=zr(Ei.s,To.s,e),r=zr(Ei.l,To.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Xt;Xt.NAMES=_f;var Pg=0,Li=class extends Pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=ar(),this.name="",this.blending=Xs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=zl,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bl&&(i.blendSrc=this.blendSrc),this.blendDst!==zl&&(i.blendDst=this.blendDst),this.blendEquation!==is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},li=class extends Li{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Qd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var we=new U,Ao=new qt,ve=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Yu,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Vs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yu&&(t.usage=this.usage),t}};var ea=class extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var na=class extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ke=class extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},Lg=0,gn=new le,Tl=new Ve,Bs=new U,dn=new Te,Dr=new Te,Le=new U,Re=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xf(t)?na:ea)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Bt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,i){return gn.makeTranslation(t,e,i),this.applyMatrix4(gn),this}scale(t,e,i){return gn.makeScale(t,e,i),this.applyMatrix4(gn),this}lookAt(t){return Tl.lookAt(t),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Te);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(dn.min,Dr.min),dn.expandByPoint(Le),Le.addVectors(dn.max,Dr.max),dn.expandByPoint(Le)):(dn.expandByPoint(Dr.min),dn.expandByPoint(Dr.max))}dn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Le.fromBufferAttribute(a,c),l&&(Bs.fromBufferAttribute(t,c),Le.add(Bs)),s=Math.max(s,i.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new U,l[C]=new U;let c=new U,h=new U,d=new U,u=new qt,f=new qt,g=new qt,x=new U,m=new U;function p(C,b,S){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,S),u.fromBufferAttribute(r,C),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(L),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[C].add(x),a[b].add(x),a[S].add(x),l[C].add(m),l[b].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,b=v.length;C<b;++C){let S=v[C],L=S.start,M=S.count;for(let I=L,D=L+M;I<D;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let _=new U,y=new U,A=new U,R=new U;function T(C){A.fromBufferAttribute(s,C),R.copy(A);let b=a[C];_.copy(b),_.sub(A.multiplyScalar(A.dot(b))).normalize(),y.crossVectors(R,b);let L=y.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,L)}for(let C=0,b=v.length;C<b;++C){let S=v[C],L=S.start,M=S.count;for(let I=L,D=L+M;I<D;I+=3)T(t.getX(I+0)),T(t.getX(I+1)),T(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new ve(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ud=new le,ji=new cs,Ro=new tr,dd=new U,Co=new U,Io=new U,Po=new U,Al=new U,Lo=new U,fd=new U,Do=new U,Jt=class extends Ve{constructor(t=new Re,e=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Al.fromBufferAttribute(d,t),o?Lo.addScaledVector(Al,h):Lo.addScaledVector(Al.sub(e),h))}e.add(Lo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(Ro.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Ro,dd)===null||ji.origin.distanceToSquared(dd)>(t.far-t.near)**2))&&(ud.copy(r).invert(),ji.copy(t.ray).applyMatrix4(ud),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,A=_;y<A;y+=3){let R=a.getX(y),T=a.getX(y+1),C=a.getX(y+2);s=Uo(this,p,t,i,c,h,d,R,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=Uo(this,o,t,i,c,h,d,v,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,A=_;y<A;y+=3){let R=y,T=y+1,C=y+2;s=Uo(this,p,t,i,c,h,d,R,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,y=m+2;s=Uo(this,o,t,i,c,h,d,v,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Dg(n,t,e,i,s,r,o,a){let l;if(t.side===He?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ii,a),l===null)return null;Do.copy(a),Do.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Do);return c<e.near||c>e.far?null:{distance:c,point:Do.clone(),object:n}}function Uo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Co),n.getVertexPosition(l,Io),n.getVertexPosition(c,Po);let h=Dg(n,t,e,i,Co,Io,Po,fd);if(h){let d=new U;ss.getBarycoord(fd,Co,Io,Po,d),s&&(h.uv=ss.getInterpolatedAttribute(s,a,l,c,d,new qt)),r&&(h.uv1=ss.getInterpolatedAttribute(r,a,l,c,d,new qt)),o&&(h.normal=ss.getInterpolatedAttribute(o,a,l,c,d,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new U,materialIndex:0};ss.getNormal(Co,Io,Po,u.normal),h.face=u,h.barycoord=d}return h}var hs=class n extends Re{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2));function g(x,m,p,v,_,y,A,R,T,C,b){let S=y/T,L=A/C,M=y/2,I=A/2,D=R/2,O=T+1,N=C+1,V=0,F=0,q=new U;for(let $=0;$<N;$++){let it=$*L-I;for(let tt=0;tt<O;tt++){let At=tt*S-M;q[x]=At*v,q[m]=it*_,q[p]=D,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[p]=R>0?1:-1,h.push(q.x,q.y,q.z),d.push(tt/T),d.push(1-$/C),V+=1}}for(let $=0;$<C;$++)for(let it=0;it<T;it++){let tt=u+it+O*$,At=u+it+O*($+1),Y=u+(it+1)+O*($+1),K=u+(it+1)+O*$;l.push(tt,At,K),l.push(At,Y,K),F+=6}a.addGroup(f,F,b),f+=F,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function er(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ze(n){let t={};for(let e=0;e<n.length;e++){let i=er(n[e]);for(let s in i)t[s]=i[s]}return t}function Ug(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function yf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Ng={clone:er,merge:Ze},Fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends Li{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fg,this.fragmentShader=Og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=Ug(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ia=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new U,pd=new qt,md=new qt,De=class extends ia{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,pd,md),e.subVectors(md,pd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Br*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zs=-90,ks=1,Ac=class extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(zs,ks,t,e);s.layers=this.layers,this.add(s);let r=new De(zs,ks,t,e);r.layers=this.layers,this.add(r);let o=new De(zs,ks,t,e);o.layers=this.layers,this.add(o);let a=new De(zs,ks,t,e);a.layers=this.layers,this.add(a);let l=new De(zs,ks,t,e);l.layers=this.layers,this.add(l);let c=new De(zs,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},sa=class extends xn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Js,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rc=class extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new sa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:He,blending:Ri});r.uniforms.tEquirect.value=e;let o=new Jt(s,r),a=e.minFilter;return e.minFilter===as&&(e.minFilter=Hn),new Ac(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Rl=new U,Bg=new U,zg=new Bt,fn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Rl.subVectors(i,e).cross(Bg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Rl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||zg.getNormalMatrix(t),s=this.coplanarPoint(Rl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new tr,No=new U,us=class{constructor(t=new fn,e=new fn,i=new fn,s=new fn,r=new fn,o=new fn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],_=s[14],y=s[15];if(i[0].setComponents(l-r,u-c,m-f,y-p).normalize(),i[1].setComponents(l+r,u+c,m+f,y+p).normalize(),i[2].setComponents(l+o,u+h,m+g,y+v).normalize(),i[3].setComponents(l-o,u-h,m-g,y-v).normalize(),i[4].setComponents(l-a,u-d,m-x,y-_).normalize(),e===si)i[5].setComponents(l+a,u+d,m+x,y+_).normalize();else if(e===Ko)i[5].setComponents(a,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function vf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function kg(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ra=class n extends Re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*u-o;for(let _=0;_<c;_++){let y=_*d-r;g.push(y,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let _=v+c*p,y=v+c*(p+1),A=v+1+c*(p+1),R=v+1+c*p;f.push(_,y,R),f.push(y,A,R)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vg=`#ifdef USE_ALPHAHASH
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
#endif`,Gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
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
#endif`,Zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$g=`#ifdef USE_BATCHING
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
#endif`,Jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t0=`#ifdef USE_IRIDESCENCE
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
#endif`,e0=`#ifdef USE_BUMPMAP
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,h0=`#define PI 3.141592653589793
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
} // validated`,u0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d0=`vec3 transformedNormal = objectNormal;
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
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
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
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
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
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,z0=`struct PhysicalMaterial {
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
}`,k0=`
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J0=`#if defined( USE_POINTS_UV )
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
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`#ifdef USE_MORPHTARGETS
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
#endif`,ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cx=`#ifdef USE_NORMALMAP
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
#endif`,hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wx=`float getShadowMask() {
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
}`,Tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hx=`uniform sampler2D t2D;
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`#include <common>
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
}`,Yx=`#if DEPTH_PACKING == 3200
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
}`,Zx=`#define DISTANCE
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
}`,$x=`#define DISTANCE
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`uniform float scale;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,t_=`#include <common>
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
}`,e_=`uniform vec3 diffuse;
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
}`,n_=`#define LAMBERT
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
}`,i_=`#define LAMBERT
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
}`,s_=`#define MATCAP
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
}`,r_=`#define MATCAP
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
}`,o_=`#define NORMAL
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
}`,a_=`#define NORMAL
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
}`,l_=`#define PHONG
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
}`,c_=`#define PHONG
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
}`,h_=`#define STANDARD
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
}`,u_=`#define STANDARD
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
}`,d_=`#define TOON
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
}`,f_=`#define TOON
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
}`,p_=`uniform float size;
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#include <common>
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
}`,x_=`uniform vec3 color;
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
}`,__=`uniform float rotation;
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
}`,y_=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Hg,alphahash_pars_fragment:Vg,alphamap_fragment:Gg,alphamap_pars_fragment:Wg,alphatest_fragment:Xg,alphatest_pars_fragment:qg,aomap_fragment:Yg,aomap_pars_fragment:Zg,batching_pars_vertex:$g,batching_vertex:Jg,begin_vertex:Kg,beginnormal_vertex:jg,bsdfs:Qg,iridescence_fragment:t0,bumpmap_pars_fragment:e0,clipping_planes_fragment:n0,clipping_planes_pars_fragment:i0,clipping_planes_pars_vertex:s0,clipping_planes_vertex:r0,color_fragment:o0,color_pars_fragment:a0,color_pars_vertex:l0,color_vertex:c0,common:h0,cube_uv_reflection_fragment:u0,defaultnormal_vertex:d0,displacementmap_pars_vertex:f0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:g0,colorspace_fragment:x0,colorspace_pars_fragment:_0,envmap_fragment:y0,envmap_common_pars_fragment:v0,envmap_pars_fragment:M0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:D0,envmap_vertex:S0,fog_vertex:E0,fog_pars_vertex:w0,fog_fragment:T0,fog_pars_fragment:A0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:C0,lights_lambert_fragment:I0,lights_lambert_pars_fragment:P0,lights_pars_begin:L0,lights_toon_fragment:U0,lights_toon_pars_fragment:N0,lights_phong_fragment:F0,lights_phong_pars_fragment:O0,lights_physical_fragment:B0,lights_physical_pars_fragment:z0,lights_fragment_begin:k0,lights_fragment_maps:H0,lights_fragment_end:V0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:W0,logdepthbuf_pars_vertex:X0,logdepthbuf_vertex:q0,map_fragment:Y0,map_pars_fragment:Z0,map_particle_fragment:$0,map_particle_pars_fragment:J0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:j0,morphinstance_vertex:Q0,morphcolor_vertex:tx,morphnormal_vertex:ex,morphtarget_pars_vertex:nx,morphtarget_vertex:ix,normal_fragment_begin:sx,normal_fragment_maps:rx,normal_pars_fragment:ox,normal_pars_vertex:ax,normal_vertex:lx,normalmap_pars_fragment:cx,clearcoat_normal_fragment_begin:hx,clearcoat_normal_fragment_maps:ux,clearcoat_pars_fragment:dx,iridescence_pars_fragment:fx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:gx,project_vertex:xx,dithering_fragment:_x,dithering_pars_fragment:yx,roughnessmap_fragment:vx,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:bx,shadowmap_pars_vertex:Sx,shadowmap_vertex:Ex,shadowmask_pars_fragment:wx,skinbase_vertex:Tx,skinning_pars_vertex:Ax,skinning_vertex:Rx,skinnormal_vertex:Cx,specularmap_fragment:Ix,specularmap_pars_fragment:Px,tonemapping_fragment:Lx,tonemapping_pars_fragment:Dx,transmission_fragment:Ux,transmission_pars_fragment:Nx,uv_pars_fragment:Fx,uv_pars_vertex:Ox,uv_vertex:Bx,worldpos_vertex:zx,background_vert:kx,background_frag:Hx,backgroundCube_vert:Vx,backgroundCube_frag:Gx,cube_vert:Wx,cube_frag:Xx,depth_vert:qx,depth_frag:Yx,distanceRGBA_vert:Zx,distanceRGBA_frag:$x,equirect_vert:Jx,equirect_frag:Kx,linedashed_vert:jx,linedashed_frag:Qx,meshbasic_vert:t_,meshbasic_frag:e_,meshlambert_vert:n_,meshlambert_frag:i_,meshmatcap_vert:s_,meshmatcap_frag:r_,meshnormal_vert:o_,meshnormal_frag:a_,meshphong_vert:l_,meshphong_frag:c_,meshphysical_vert:h_,meshphysical_frag:u_,meshtoon_vert:d_,meshtoon_frag:f_,points_vert:p_,points_frag:m_,shadow_vert:g_,shadow_frag:x_,sprite_vert:__,sprite_frag:y_},ut={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},kn={basic:{uniforms:Ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ze([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ze([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ze([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ze([ut.points,ut.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ze([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ze([ut.common,ut.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ze([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ze([ut.sprite,ut.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ze([ut.common,ut.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ze([ut.lights,ut.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};kn.physical={uniforms:Ze([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Fo={r:0,b:0,g:0},ts=new Vn,v_=new le;function M_(n,t,e,i,s,r,o){let a=new Xt(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,y=g(v);y===null?p(a,l):y&&y.isColor&&(p(y,1),_=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===ma)?(h===void 0&&(h=new Jt(new hs(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:er(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(_.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(v_.makeRotationFromEuler(ts)),h.material.toneMapped=ee.getTransfer(y.colorSpace)!==ce,(d!==y||u!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Jt(new ra(2,2),new Gn({name:"BackgroundMaterial",uniforms:er(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ee.getTransfer(y.colorSpace)!==ce,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(Fo,yf(n)),i.buffers.color.setClear(Fo.r,Fo.g,Fo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:m}}function b_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(S,L,M,I,D){let O=!1,N=d(I,M,L);r!==N&&(r=N,c(r.object)),O=f(S,I,M,D),O&&g(S,I,M,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(S,L,M,I),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function d(S,L,M){let I=M.wireframe===!0,D=i[S.id];D===void 0&&(D={},i[S.id]=D);let O=D[L.id];O===void 0&&(O={},D[L.id]=O);let N=O[I];return N===void 0&&(N=u(l()),O[I]=N),N}function u(S){let L=[],M=[],I=[];for(let D=0;D<e;D++)L[D]=0,M[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:M,attributeDivisors:I,object:S,attributes:{},index:null}}function f(S,L,M,I){let D=r.attributes,O=L.attributes,N=0,V=M.getAttributes();for(let F in V)if(V[F].location>=0){let $=D[F],it=O[F];if(it===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),$===void 0||$.attribute!==it||it&&$.data!==it.data)return!0;N++}return r.attributesNum!==N||r.index!==I}function g(S,L,M,I){let D={},O=L.attributes,N=0,V=M.getAttributes();for(let F in V)if(V[F].location>=0){let $=O[F];$===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&($=S.instanceColor));let it={};it.attribute=$,$&&$.data&&(it.data=$.data),D[F]=it,N++}r.attributes=D,r.attributesNum=N,r.index=I}function x(){let S=r.newAttributes;for(let L=0,M=S.length;L<M;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){let M=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;M[S]=1,I[S]===0&&(n.enableVertexAttribArray(S),I[S]=1),D[S]!==L&&(n.vertexAttribDivisor(S,L),D[S]=L)}function v(){let S=r.newAttributes,L=r.enabledAttributes;for(let M=0,I=L.length;M<I;M++)L[M]!==S[M]&&(n.disableVertexAttribArray(M),L[M]=0)}function _(S,L,M,I,D,O,N){N===!0?n.vertexAttribIPointer(S,L,M,D,O):n.vertexAttribPointer(S,L,M,I,D,O)}function y(S,L,M,I){x();let D=I.attributes,O=M.getAttributes(),N=L.defaultAttributeValues;for(let V in O){let F=O[V];if(F.location>=0){let q=D[V];if(q===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(q=S.instanceColor)),q!==void 0){let $=q.normalized,it=q.itemSize,tt=t.get(q);if(tt===void 0)continue;let At=tt.buffer,Y=tt.type,K=tt.bytesPerElement,dt=Y===n.INT||Y===n.UNSIGNED_INT||q.gpuType===rh;if(q.isInterleavedBufferAttribute){let ht=q.data,Rt=ht.stride,Ut=q.offset;if(ht.isInstancedInterleavedBuffer){for(let Nt=0;Nt<F.locationSize;Nt++)p(F.location+Nt,ht.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Nt=0;Nt<F.locationSize;Nt++)m(F.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,At);for(let Nt=0;Nt<F.locationSize;Nt++)_(F.location+Nt,it/F.locationSize,Y,$,Rt*K,(Ut+it/F.locationSize*Nt)*K,dt)}else{if(q.isInstancedBufferAttribute){for(let ht=0;ht<F.locationSize;ht++)p(F.location+ht,q.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ht=0;ht<F.locationSize;ht++)m(F.location+ht);n.bindBuffer(n.ARRAY_BUFFER,At);for(let ht=0;ht<F.locationSize;ht++)_(F.location+ht,it/F.locationSize,Y,$,it*K,it/F.locationSize*ht*K,dt)}}else if(N!==void 0){let $=N[V];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(F.location,$);break;case 3:n.vertexAttrib3fv(F.location,$);break;case 4:n.vertexAttrib4fv(F.location,$);break;default:n.vertexAttrib1fv(F.location,$)}}}}v()}function A(){C();for(let S in i){let L=i[S];for(let M in L){let I=L[M];for(let D in I)h(I[D].object),delete I[D];delete L[M]}delete i[S]}}function R(S){if(i[S.id]===void 0)return;let L=i[S.id];for(let M in L){let I=L[M];for(let D in I)h(I[D].object),delete I[D];delete L[M]}delete i[S.id]}function T(S){for(let L in i){let M=i[L];if(M[S.id]===void 0)continue;let I=M[S.id];for(let D in I)h(I[D].object),delete I[D];delete M[S.id]}}function C(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function S_(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function E_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Cn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===$r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==oi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ii&&!C)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:A,maxSamples:R}}function w_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new fn,a=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,_=v*4,y=p.clippingState||null;l.value=y,y=h(g,u,_,f);for(let A=0;A!==_;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==x;++_,y+=4)o.copy(d[_]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function T_(n){let t=new WeakMap;function e(o,a){return a===Yl?o.mapping=Js:a===Zl&&(o.mapping=Ks),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Yl||a===Zl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Rc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var nr=class extends ia{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gs=4,gd=[.125,.215,.35,.446,.526,.582],rs=20,Cl=new nr,xd=new Xt,Il=null,Pl=0,Ll=0,Dl=!1,ns=(1+Math.sqrt(5))/2,Hs=1/ns,_d=[new U(-ns,Hs,0),new U(ns,Hs,0),new U(-Hs,0,ns),new U(Hs,0,ns),new U(0,ns,-Hs),new U(0,ns,Hs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],ir=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Il=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Ll=this._renderer.getActiveMipmapLevel(),Dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Il,Pl,Ll),this._renderer.xr.enabled=Dl,t.scissorTest=!1,Oo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Il=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Ll=this._renderer.getActiveMipmapLevel(),Dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:$r,format:Cn,colorSpace:or,depthBuffer:!1},s=yd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A_(r)),this._blurMaterial=R_(r,t,e)}return s}_compileMaterial(t){let e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,Cl)}_sceneToCubeUV(t,e,i,s){let a=new De(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(xd),h.toneMapping=Ci,h.autoClear=!1;let f=new li({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),g=new Jt(new hs,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(xd),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;Oo(s,v*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Js||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Oo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Cl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_d[(s-r-1)%_d.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Jt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*rs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):rs;m>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rs}`);let p=[],v=0;for(let T=0;T<rs;++T){let C=T/x,b=Math.exp(-C*C/2);p.push(b),T===0?v+=b:T<m&&(v+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-i;let y=this._sizeLods[s],A=3*y*(s>_-Gs?s-_+Gs:0),R=4*(this._cubeSize-y);Oo(e,A,R,3*y,2*y),l.setRenderTarget(e),l.render(d,Cl)}};function A_(n){let t=[],e=[],i=[],s=n,r=n-Gs+1+gd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Gs?l=gd[o-n+Gs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let R=0;R<f;R++){let T=R%3*2/3-1,C=R>2?0:-1,b=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];v.set(b,x*g*R),_.set(u,m*g*R);let S=[R,R,R,R,R,R];y.set(S,p*g*R)}let A=new Re;A.setAttribute("position",new ve(v,x)),A.setAttribute("uv",new ve(_,m)),A.setAttribute("faceIndex",new ve(y,p)),t.push(A),s>Gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function yd(n,t,e){let i=new ai(n,t,e);return i.texture.mapping=ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function R_(n,t,e){let i=new Float32Array(rs),s=new U(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dh(),fragmentShader:`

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
	`}function C_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Yl||l===Zl,h=l===Js||l===Ks;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ir(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ir(n)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function I_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Fr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function P_(n,t,e,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)t.update(u[g],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,y=v.length;_<y;_+=3){let A=v[_+0],R=v[_+1],T=v[_+2];u.push(A,R,R,T,T,A)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let A=_+0,R=_+1,T=_+2;u.push(A,R,R,T,T,A)}}else return;let m=new(xf(u)?na:ea)(u,1);m.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function L_(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,u*o,g),e.update(f,i,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function d(u,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function D_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function U_(n,t,e){let i=new WeakMap,s=new re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let b=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let R=new Float32Array(y*A*4*d),T=new ta(R,y,A,d);T.type=ii,T.needsUpdate=!0;let C=_*4;for(let S=0;S<d;S++){let L=m[S],M=p[S],I=v[S],D=y*A*4*S;for(let O=0;O<L.count;O++){let N=O*C;f===!0&&(s.fromBufferAttribute(L,O),R[D+N+0]=s.x,R[D+N+1]=s.y,R[D+N+2]=s.z,R[D+N+3]=0),g===!0&&(s.fromBufferAttribute(M,O),R[D+N+4]=s.x,R[D+N+5]=s.y,R[D+N+6]=s.z,R[D+N+7]=0),x===!0&&(s.fromBufferAttribute(I,O),R[D+N+8]=s.x,R[D+N+9]=s.y,R[D+N+10]=s.z,R[D+N+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:T,size:new qt(y,A)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function N_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var oa=class extends xn{constructor(t,e,i,s,r,o,a,l,c,h=qs){if(h!==qs&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===qs&&(i=ls),i===void 0&&h===Qs&&(i=js),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:In,this.minFilter=l!==void 0?l:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Mf=new xn,bd=new oa(1,1),bf=new ta,Sf=new Tc,Ef=new sa,Sd=[],Ed=[],wd=new Float32Array(16),Td=new Float32Array(9),Ad=new Float32Array(4);function lr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Sd[s];if(r===void 0&&(r=new Float32Array(s),Sd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ce(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ie(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function xa(n,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function F_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function O_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2fv(this.addr,t),Ie(e,t)}}function B_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;n.uniform3fv(this.addr,t),Ie(e,t)}}function z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4fv(this.addr,t),Ie(e,t)}}function k_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,i))return;Ad.set(i),n.uniformMatrix2fv(this.addr,!1,Ad),Ie(e,i)}}function H_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,i))return;Td.set(i),n.uniformMatrix3fv(this.addr,!1,Td),Ie(e,i)}}function V_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,i))return;wd.set(i),n.uniformMatrix4fv(this.addr,!1,wd),Ie(e,i)}}function G_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function W_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2iv(this.addr,t),Ie(e,t)}}function X_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3iv(this.addr,t),Ie(e,t)}}function q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4iv(this.addr,t),Ie(e,t)}}function Y_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2uiv(this.addr,t),Ie(e,t)}}function $_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3uiv(this.addr,t),Ie(e,t)}}function J_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4uiv(this.addr,t),Ie(e,t)}}function K_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(bd.compareFunction=gf,r=bd):r=Mf,e.setTexture2D(t||r,s)}function j_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Sf,s)}function Q_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ef,s)}function ty(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||bf,s)}function ey(n){switch(n){case 5126:return F_;case 35664:return O_;case 35665:return B_;case 35666:return z_;case 35674:return k_;case 35675:return H_;case 35676:return V_;case 5124:case 35670:return G_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return q_;case 5125:return Y_;case 36294:return Z_;case 36295:return $_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return Q_;case 36289:case 36303:case 36311:case 36292:return ty}}function ny(n,t){n.uniform1fv(this.addr,t)}function iy(n,t){let e=lr(t,this.size,2);n.uniform2fv(this.addr,e)}function sy(n,t){let e=lr(t,this.size,3);n.uniform3fv(this.addr,e)}function ry(n,t){let e=lr(t,this.size,4);n.uniform4fv(this.addr,e)}function oy(n,t){let e=lr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ay(n,t){let e=lr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ly(n,t){let e=lr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function cy(n,t){n.uniform1iv(this.addr,t)}function hy(n,t){n.uniform2iv(this.addr,t)}function uy(n,t){n.uniform3iv(this.addr,t)}function dy(n,t){n.uniform4iv(this.addr,t)}function fy(n,t){n.uniform1uiv(this.addr,t)}function py(n,t){n.uniform2uiv(this.addr,t)}function my(n,t){n.uniform3uiv(this.addr,t)}function gy(n,t){n.uniform4uiv(this.addr,t)}function xy(n,t,e){let i=this.cache,s=t.length,r=xa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Mf,r[o])}function _y(n,t,e){let i=this.cache,s=t.length,r=xa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sf,r[o])}function yy(n,t,e){let i=this.cache,s=t.length,r=xa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ef,r[o])}function vy(n,t,e){let i=this.cache,s=t.length,r=xa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bf,r[o])}function My(n){switch(n){case 5126:return ny;case 35664:return iy;case 35665:return sy;case 35666:return ry;case 35674:return oy;case 35675:return ay;case 35676:return ly;case 5124:case 35670:return cy;case 35667:case 35671:return hy;case 35668:case 35672:return uy;case 35669:case 35673:return dy;case 5125:return fy;case 36294:return py;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return vy}}var Cc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ey(e.type)}},Ic=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=My(e.type)}},Pc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ul=/(\w+)(\])?(\[|\.)?/g;function Rd(n,t){n.seq.push(t),n.map[t.id]=t}function by(n,t,e){let i=n.name,s=i.length;for(Ul.lastIndex=0;;){let r=Ul.exec(i),o=Ul.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rd(e,c===void 0?new Cc(a,n,t):new Ic(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Pc(a),Rd(e,d)),e=d}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);by(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Cd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Sy=37297,Ey=0;function wy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Id=new Bt;function Ty(n){ee._getMatrix(Id,ee.workingColorSpace,n);let t=`mat3( ${Id.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case ga:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Pd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+wy(n.getShaderSource(t),o)}else return s}function Ay(n,t){let e=Ty(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ry(n,t){let e;switch(t){case zm:e="Linear";break;case km:e="Reinhard";break;case Hm:e="Cineon";break;case sh:e="ACESFilmic";break;case Gm:e="AgX";break;case Wm:e="Neutral";break;case Vm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bo=new U;function Cy(){ee.getLuminanceCoefficients(Bo);let n=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Py(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ly(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Or(n){return n!==""}function Ld(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(n){return n.replace(Dy,Ny)}var Uy=new Map;function Ny(n,t){let e=Wt[t];if(e===void 0){let i=Uy.get(t);if(i!==void 0)e=Wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Lc(e)}var Fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(n){return n.replace(Fy,Oy)}function Oy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function By(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===jd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function zy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Js:case Ks:t="ENVMAP_TYPE_CUBE";break;case ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ky(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ks:t="ENVMAP_MODE_REFRACTION";break}return t}function Hy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qd:t="ENVMAP_BLENDING_MULTIPLY";break;case Om:t="ENVMAP_BLENDING_MIX";break;case Bm:t="ENVMAP_BLENDING_ADD";break}return t}function Vy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Gy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=By(e),c=zy(e),h=ky(e),d=Hy(e),u=Vy(e),f=Iy(e),g=Py(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),p.length>0&&(p+=`
`)):(m=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),p=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Ci?Ry("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Ay("linearToOutputTexel",e.outputColorSpace),Cy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),o=Lc(o),o=Ld(o,e),o=Dd(o,e),a=Lc(a),a=Ld(a,e),a=Dd(a,e),o=Ud(o),a=Ud(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+m+o,y=v+p+a,A=Cd(s,s.VERTEX_SHADER,_),R=Cd(s,s.FRAGMENT_SHADER,y);s.attachShader(x,A),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(L){if(n.debug.checkShaderErrors){let M=s.getProgramInfoLog(x).trim(),I=s.getShaderInfoLog(A).trim(),D=s.getShaderInfoLog(R).trim(),O=!0,N=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,R);else{let V=Pd(s,A,"vertex"),F=Pd(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+M+`
`+V+`
`+F)}else M!==""?console.warn("THREE.WebGLProgram: Program Info Log:",M):(I===""||D==="")&&(N=!1);N&&(L.diagnostics={runnable:O,programLog:M,vertexShader:{log:I,prefix:m},fragmentShader:{log:D,prefix:p}})}s.deleteShader(A),s.deleteShader(R),C=new Zs(s,x),b=Ly(s,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Sy)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ey++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=R,this}var Wy=0,Dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Uc(t),e.set(t,i)),i}},Uc=class{constructor(t){this.id=Wy++,this.code=t,this.usedTimes=0}};function Xy(n,t,e,i,s,r,o){let a=new Gr,l=new Dc,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,L,M,I){let D=M.fog,O=I.geometry,N=b.isMeshStandardMaterial?M.environment:null,V=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),F=V&&V.mapping===ma?V.image.height:null,q=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let $=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,it=$!==void 0?$.length:0,tt=0;O.morphAttributes.position!==void 0&&(tt=1),O.morphAttributes.normal!==void 0&&(tt=2),O.morphAttributes.color!==void 0&&(tt=3);let At,Y,K,dt;if(q){let ae=kn[q];At=ae.vertexShader,Y=ae.fragmentShader}else At=b.vertexShader,Y=b.fragmentShader,l.update(b),K=l.getVertexShaderID(b),dt=l.getFragmentShaderID(b);let ht=n.getRenderTarget(),Rt=n.state.buffers.depth.getReversed(),Ut=I.isInstancedMesh===!0,Nt=I.isBatchedMesh===!0,he=!!b.map,Yt=!!b.matcap,_e=!!V,k=!!b.aoMap,sn=!!b.lightMap,$t=!!b.bumpMap,Kt=!!b.normalMap,Pt=!!b.displacementMap,fe=!!b.emissiveMap,Ct=!!b.metalnessMap,P=!!b.roughnessMap,E=b.anisotropy>0,G=b.clearcoat>0,j=b.dispersion>0,nt=b.iridescence>0,J=b.sheen>0,wt=b.transmission>0,pt=E&&!!b.anisotropyMap,_t=G&&!!b.clearcoatMap,te=G&&!!b.clearcoatNormalMap,ot=G&&!!b.clearcoatRoughnessMap,yt=nt&&!!b.iridescenceMap,Lt=nt&&!!b.iridescenceThicknessMap,Ft=J&&!!b.sheenColorMap,vt=J&&!!b.sheenRoughnessMap,jt=!!b.specularMap,Gt=!!b.specularColorMap,ue=!!b.specularIntensityMap,B=wt&&!!b.transmissionMap,ft=wt&&!!b.thicknessMap,Z=!!b.gradientMap,Q=!!b.alphaMap,xt=b.alphaTest>0,mt=!!b.alphaHash,kt=!!b.extensions,be=Ci;b.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(be=n.toneMapping);let Oe={shaderID:q,shaderType:b.type,shaderName:b.name,vertexShader:At,fragmentShader:Y,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:dt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Nt,batchingColor:Nt&&I._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&I.instanceColor!==null,instancingMorph:Ut&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:or,alphaToCoverage:!!b.alphaToCoverage,map:he,matcap:Yt,envMap:_e,envMapMode:_e&&V.mapping,envMapCubeUVHeight:F,aoMap:k,lightMap:sn,bumpMap:$t,normalMap:Kt,displacementMap:u&&Pt,emissiveMap:fe,normalMapObjectSpace:Kt&&b.normalMapType===Zm,normalMapTangentSpace:Kt&&b.normalMapType===df,metalnessMap:Ct,roughnessMap:P,anisotropy:E,anisotropyMap:pt,clearcoat:G,clearcoatMap:_t,clearcoatNormalMap:te,clearcoatRoughnessMap:ot,dispersion:j,iridescence:nt,iridescenceMap:yt,iridescenceThicknessMap:Lt,sheen:J,sheenColorMap:Ft,sheenRoughnessMap:vt,specularMap:jt,specularColorMap:Gt,specularIntensityMap:ue,transmission:wt,transmissionMap:B,thicknessMap:ft,gradientMap:Z,opaque:b.transparent===!1&&b.blending===Xs&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:xt,alphaHash:mt,combine:b.combine,mapUv:he&&x(b.map.channel),aoMapUv:k&&x(b.aoMap.channel),lightMapUv:sn&&x(b.lightMap.channel),bumpMapUv:$t&&x(b.bumpMap.channel),normalMapUv:Kt&&x(b.normalMap.channel),displacementMapUv:Pt&&x(b.displacementMap.channel),emissiveMapUv:fe&&x(b.emissiveMap.channel),metalnessMapUv:Ct&&x(b.metalnessMap.channel),roughnessMapUv:P&&x(b.roughnessMap.channel),anisotropyMapUv:pt&&x(b.anisotropyMap.channel),clearcoatMapUv:_t&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:vt&&x(b.sheenRoughnessMap.channel),specularMapUv:jt&&x(b.specularMap.channel),specularColorMapUv:Gt&&x(b.specularColorMap.channel),specularIntensityMapUv:ue&&x(b.specularIntensityMap.channel),transmissionMapUv:B&&x(b.transmissionMap.channel),thicknessMapUv:ft&&x(b.thicknessMap.channel),alphaMapUv:Q&&x(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Kt||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(he||Q),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Rt,skinning:I.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:tt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:be,decodeVideoTexture:he&&b.map.isVideoTexture===!0&&ee.getTransfer(b.map.colorSpace)===ce,decodeVideoTextureEmissive:fe&&b.emissiveMap.isVideoTexture===!0&&ee.getTransfer(b.emissiveMap.colorSpace)===ce,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ke,flipSided:b.side===He,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:kt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&b.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(v(S,b),_(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function _(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let S=g[b.type],L;if(S){let M=kn[S];L=Ng.clone(M.uniforms)}else L=b.uniforms;return L}function A(b,S){let L;for(let M=0,I=h.length;M<I;M++){let D=h[M];if(D.cacheKey===S){L=D,++L.usedTimes;break}}return L===void 0&&(L=new Gy(n,S,b,r),h.push(L)),L}function R(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:R,releaseShaderCache:T,programs:h,dispose:C}}function qy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Yy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Fd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Od(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,u,f,g,x,m){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function a(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||Yy),i.length>1&&i.sort(u||Fd),s.length>1&&s.sort(u||Fd)}function h(){for(let d=t,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Zy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Od,n.set(i,[o])):s>=r.length?(o=new Od,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function $y(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Xt};break;case"SpotLight":e={position:new U,direction:new U,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function Jy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ky=0;function jy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Qy(n){let t=new $y,e=Jy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new le,o=new le;function a(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,_=0,y=0,A=0,R=0,T=0;c.sort(jy);for(let b=0,S=c.length;b<S;b++){let L=c[b],M=L.color,I=L.intensity,D=L.distance,O=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=M.r*I,d+=M.g*I,u+=M.b*I;else if(L.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(L.sh.coefficients[N],I);T++}else if(L.isDirectionalLight){let N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,F=e.get(L);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=O,i.directionalShadowMatrix[f]=L.shadow.matrix,v++}i.directional[f]=N,f++}else if(L.isSpotLight){let N=t.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(M).multiplyScalar(I),N.distance=D,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,i.spot[x]=N;let V=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,V.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[x]=V.matrix,L.castShadow){let F=e.get(L);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=O,y++}x++}else if(L.isRectAreaLight){let N=t.get(L);N.color.copy(M).multiplyScalar(I),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=N,m++}else if(L.isPointLight){let N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){let V=L.shadow,F=e.get(L);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,F.shadowCameraNear=V.camera.near,F.shadowCameraFar=V.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=L.shadow.matrix,_++}i.point[g]=N,g++}else if(L.isHemisphereLight){let N=t.get(L);N.skyColor.copy(L.color).multiplyScalar(I),N.groundColor.copy(L.groundColor).multiplyScalar(I),i.hemi[p]=N,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==A||C.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+A-R,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=T,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=A,C.numLightProbes=T,i.version=Ky++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let _=c[p];if(_.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(_.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Bd(n){let t=new Qy(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function tv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Bd(n),t.set(s,[a])):r>=o.length?(a=new Bd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Nc=class extends Li{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fc=class extends Li{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nv=`uniform sampler2D shadow_pass;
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
}`;function iv(n,t,e){let i=new us,s=new qt,r=new qt,o=new re,a=new Nc({depthPacking:Ym}),l=new Fc,c={},h=e.maxTextureSize,d={[Ii]:He,[He]:Ii,[ke]:ke},u=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:ev,fragmentShader:nv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Re;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Jt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jd;let p=this.type;this.render=function(R,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),M=n.state;M.setBlending(Ri),M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);let I=p!==ni&&this.type===ni,D=p===ni&&this.type!==ni;for(let O=0,N=R.length;O<N;O++){let V=R[O],F=V.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let q=F.getFrameExtents();if(s.multiply(q),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,F.mapSize.y=r.y)),F.map===null||I===!0||D===!0){let it=this.type!==ni?{minFilter:In,magFilter:In}:{};F.map!==null&&F.map.dispose(),F.map=new ai(s.x,s.y,it),F.map.texture.name=V.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let $=F.getViewportCount();for(let it=0;it<$;it++){let tt=F.getViewport(it);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),M.viewport(o),F.updateMatrices(V,it),i=F.getFrustum(),y(T,C,F.camera,V,this.type)}F.isPointLightShadow!==!0&&this.type===ni&&v(F,C),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,L)};function v(R,T){let C=t.update(x);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ai(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(T,null,C,u,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(T,null,C,f,x,null)}function _(R,T,C,b){let S=null,L=C.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)S=L;else if(S=C.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let M=S.uuid,I=T.uuid,D=c[M];D===void 0&&(D={},c[M]=D);let O=D[I];O===void 0&&(O=S.clone(),D[I]=O,T.addEventListener("dispose",A)),S=O}if(S.visible=T.visible,S.wireframe=T.wireframe,b===ni?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:d[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let M=n.properties.get(S);M.light=C}return S}function y(R,T,C,b,S){if(R.visible===!1)return;if(R.layers.test(T.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===ni)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,R.matrixWorld);let I=t.update(R),D=R.material;if(Array.isArray(D)){let O=I.groups;for(let N=0,V=O.length;N<V;N++){let F=O[N],q=D[F.materialIndex];if(q&&q.visible){let $=_(R,q,b,S);R.onBeforeShadow(n,R,T,C,I,$,F),n.renderBufferDirect(C,null,I,$,R,F),R.onAfterShadow(n,R,T,C,I,$,F)}}}else if(D.visible){let O=_(R,D,b,S);R.onBeforeShadow(n,R,T,C,I,O,null),n.renderBufferDirect(C,null,I,O,R,null),R.onAfterShadow(n,R,T,C,I,O,null)}}let M=R.children;for(let I=0,D=M.length;I<D;I++)y(M[I],T,C,b,S)}function A(R){R.target.removeEventListener("dispose",A);for(let C in c){let b=c[C],S=R.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var sv={[kl]:Hl,[Vl]:Xl,[Gl]:ql,[$s]:Wl,[Hl]:kl,[Xl]:Vl,[ql]:Gl,[Wl]:$s};function rv(n,t){function e(){let B=!1,ft=new re,Z=null,Q=new re(0,0,0,0);return{setMask:function(xt){Z!==xt&&!B&&(n.colorMask(xt,xt,xt,xt),Z=xt)},setLocked:function(xt){B=xt},setClear:function(xt,mt,kt,be,Oe){Oe===!0&&(xt*=be,mt*=be,kt*=be),ft.set(xt,mt,kt,be),Q.equals(ft)===!1&&(n.clearColor(xt,mt,kt,be),Q.copy(ft))},reset:function(){B=!1,Z=null,Q.set(-1,0,0,0)}}}function i(){let B=!1,ft=!1,Z=null,Q=null,xt=null;return{setReversed:function(mt){if(ft!==mt){let kt=t.get("EXT_clip_control");ft?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);let be=xt;xt=null,this.setClear(be)}ft=mt},getReversed:function(){return ft},setTest:function(mt){mt?ht(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(mt){Z!==mt&&!B&&(n.depthMask(mt),Z=mt)},setFunc:function(mt){if(ft&&(mt=sv[mt]),Q!==mt){switch(mt){case kl:n.depthFunc(n.NEVER);break;case Hl:n.depthFunc(n.ALWAYS);break;case Vl:n.depthFunc(n.LESS);break;case $s:n.depthFunc(n.LEQUAL);break;case Gl:n.depthFunc(n.EQUAL);break;case Wl:n.depthFunc(n.GEQUAL);break;case Xl:n.depthFunc(n.GREATER);break;case ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=mt}},setLocked:function(mt){B=mt},setClear:function(mt){xt!==mt&&(ft&&(mt=1-mt),n.clearDepth(mt),xt=mt)},reset:function(){B=!1,Z=null,Q=null,xt=null,ft=!1}}}function s(){let B=!1,ft=null,Z=null,Q=null,xt=null,mt=null,kt=null,be=null,Oe=null;return{setTest:function(ae){B||(ae?ht(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(ae){ft!==ae&&!B&&(n.stencilMask(ae),ft=ae)},setFunc:function(ae,En,$n){(Z!==ae||Q!==En||xt!==$n)&&(n.stencilFunc(ae,En,$n),Z=ae,Q=En,xt=$n)},setOp:function(ae,En,$n){(mt!==ae||kt!==En||be!==$n)&&(n.stencilOp(ae,En,$n),mt=ae,kt=En,be=$n)},setLocked:function(ae){B=ae},setClear:function(ae){Oe!==ae&&(n.clearStencil(ae),Oe=ae)},reset:function(){B=!1,ft=null,Z=null,Q=null,xt=null,mt=null,kt=null,be=null,Oe=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,A=null,R=null,T=new Xt(0,0,0),C=0,b=!1,S=null,L=null,M=null,I=null,D=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=V>=2);let q=null,$={},it=n.getParameter(n.SCISSOR_BOX),tt=n.getParameter(n.VIEWPORT),At=new re().fromArray(it),Y=new re().fromArray(tt);function K(B,ft,Z,Q){let xt=new Uint8Array(4),mt=n.createTexture();n.bindTexture(B,mt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<Z;kt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(ft+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return mt}let dt={};dt[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(n.DEPTH_TEST),o.setFunc($s),$t(!1),Kt(ku),ht(n.CULL_FACE),k(Ri);function ht(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function Rt(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function Ut(B,ft){return d[B]!==ft?(n.bindFramebuffer(B,ft),d[B]=ft,B===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ft),B===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function Nt(B,ft){let Z=f,Q=!1;if(B){Z=u.get(ft),Z===void 0&&(Z=[],u.set(ft,Z));let xt=B.textures;if(Z.length!==xt.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,kt=xt.length;mt<kt;mt++)Z[mt]=n.COLOR_ATTACHMENT0+mt;Z.length=xt.length,Q=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,Q=!0);Q&&n.drawBuffers(Z)}function he(B){return g!==B?(n.useProgram(B),g=B,!0):!1}let Yt={[is]:n.FUNC_ADD,[vm]:n.FUNC_SUBTRACT,[Mm]:n.FUNC_REVERSE_SUBTRACT};Yt[bm]=n.MIN,Yt[Sm]=n.MAX;let _e={[Em]:n.ZERO,[wm]:n.ONE,[Tm]:n.SRC_COLOR,[Bl]:n.SRC_ALPHA,[Lm]:n.SRC_ALPHA_SATURATE,[Im]:n.DST_COLOR,[Rm]:n.DST_ALPHA,[Am]:n.ONE_MINUS_SRC_COLOR,[zl]:n.ONE_MINUS_SRC_ALPHA,[Pm]:n.ONE_MINUS_DST_COLOR,[Cm]:n.ONE_MINUS_DST_ALPHA,[Dm]:n.CONSTANT_COLOR,[Um]:n.ONE_MINUS_CONSTANT_COLOR,[Nm]:n.CONSTANT_ALPHA,[Fm]:n.ONE_MINUS_CONSTANT_ALPHA};function k(B,ft,Z,Q,xt,mt,kt,be,Oe,ae){if(B===Ri){x===!0&&(Rt(n.BLEND),x=!1);return}if(x===!1&&(ht(n.BLEND),x=!0),B!==ym){if(B!==m||ae!==b){if((p!==is||y!==is)&&(n.blendEquation(n.FUNC_ADD),p=is,y=is),ae)switch(B){case Xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hu:n.blendFunc(n.ONE,n.ONE);break;case Vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,_=null,A=null,R=null,T.set(0,0,0),C=0,m=B,b=ae}return}xt=xt||ft,mt=mt||Z,kt=kt||Q,(ft!==p||xt!==y)&&(n.blendEquationSeparate(Yt[ft],Yt[xt]),p=ft,y=xt),(Z!==v||Q!==_||mt!==A||kt!==R)&&(n.blendFuncSeparate(_e[Z],_e[Q],_e[mt],_e[kt]),v=Z,_=Q,A=mt,R=kt),(be.equals(T)===!1||Oe!==C)&&(n.blendColor(be.r,be.g,be.b,Oe),T.copy(be),C=Oe),m=B,b=!1}function sn(B,ft){B.side===ke?Rt(n.CULL_FACE):ht(n.CULL_FACE);let Z=B.side===He;ft&&(Z=!Z),$t(Z),B.blending===Xs&&B.transparent===!1?k(Ri):k(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Q=B.stencilWrite;a.setTest(Q),Q&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),fe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function $t(B){S!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),S=B)}function Kt(B){B!==xm?(ht(n.CULL_FACE),B!==L&&(B===ku?n.cullFace(n.BACK):B===_m?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),L=B}function Pt(B){B!==M&&(N&&n.lineWidth(B),M=B)}function fe(B,ft,Z){B?(ht(n.POLYGON_OFFSET_FILL),(I!==ft||D!==Z)&&(n.polygonOffset(ft,Z),I=ft,D=Z)):Rt(n.POLYGON_OFFSET_FILL)}function Ct(B){B?ht(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function P(B){B===void 0&&(B=n.TEXTURE0+O-1),q!==B&&(n.activeTexture(B),q=B)}function E(B,ft,Z){Z===void 0&&(q===null?Z=n.TEXTURE0+O-1:Z=q);let Q=$[Z];Q===void 0&&(Q={type:void 0,texture:void 0},$[Z]=Q),(Q.type!==B||Q.texture!==ft)&&(q!==Z&&(n.activeTexture(Z),q=Z),n.bindTexture(B,ft||dt[B]),Q.type=B,Q.texture=ft)}function G(){let B=$[q];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function nt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function wt(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _t(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ot(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function yt(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Lt(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ft(B){At.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),At.copy(B))}function vt(B){Y.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Y.copy(B))}function jt(B,ft){let Z=c.get(ft);Z===void 0&&(Z=new WeakMap,c.set(ft,Z));let Q=Z.get(B);Q===void 0&&(Q=n.getUniformBlockIndex(ft,B.name),Z.set(B,Q))}function Gt(B,ft){let Q=c.get(ft).get(B);l.get(ft)!==Q&&(n.uniformBlockBinding(ft,Q,B.__bindingPointIndex),l.set(ft,Q))}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},q=null,$={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,A=null,R=null,T=new Xt(0,0,0),C=0,b=!1,S=null,L=null,M=null,I=null,D=null,At.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Rt,bindFramebuffer:Ut,drawBuffers:Nt,useProgram:he,setBlending:k,setMaterial:sn,setFlipSided:$t,setCullFace:Kt,setLineWidth:Pt,setPolygonOffset:fe,setScissorTest:Ct,activeTexture:P,bindTexture:E,unbindTexture:G,compressedTexImage2D:j,compressedTexImage3D:nt,texImage2D:yt,texImage3D:Lt,updateUBOMapping:jt,uniformBlockBinding:Gt,texStorage2D:te,texStorage3D:ot,texSubImage2D:J,texSubImage3D:wt,compressedTexSubImage2D:pt,compressedTexSubImage3D:_t,scissor:Ft,viewport:vt,reset:ue}}function zd(n,t,e,i){let s=ov(i);switch(e){case rf:return n*t;case af:return n*t;case lf:return n*t*2;case cf:return n*t/s.components*s.byteLength;case lh:return n*t/s.components*s.byteLength;case hf:return n*t*2/s.components*s.byteLength;case ch:return n*t*2/s.components*s.byteLength;case of:return n*t*3/s.components*s.byteLength;case Cn:return n*t*4/s.components*s.byteLength;case hh:return n*t*4/s.components*s.byteLength;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qo:case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jl:case tc:return Math.max(n,16)*Math.max(t,8)/4;case Kl:case Ql:return Math.max(n,8)*Math.max(t,8)/2;case ec:case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zo:case _c:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case uf:case vc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Mc:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ov(n){switch(n){case oi:case ef:return{byteLength:1,components:1};case Hr:case nf:case $r:return{byteLength:2,components:1};case oh:case ah:return{byteLength:2,components:4};case ls:case rh:case ii:return{byteLength:4,components:1};case sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function av(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return f?new OffscreenCanvas(P,E):jo("canvas")}function x(P,E,G){let j=1,nt=Ct(P);if((nt.width>G||nt.height>G)&&(j=G/Math.max(nt.width,nt.height)),j<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let J=Math.floor(j*nt.width),wt=Math.floor(j*nt.height);d===void 0&&(d=g(J,wt));let pt=E?g(J,wt):d;return pt.width=J,pt.height=wt,pt.getContext("2d").drawImage(P,0,0,J,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+wt+")."),pt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(P,E,G,j,nt=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=E;if(E===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),E===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),E===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),E===n.RGBA){let wt=nt?ga:ee.getTransfer(j);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=wt===ce?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(P,E){let G;return P?E===null||E===ls||E===js?G=n.DEPTH24_STENCIL8:E===ii?G=n.DEPTH32F_STENCIL8:E===Hr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ls||E===js?G=n.DEPTH_COMPONENT24:E===ii?G=n.DEPTH_COMPONENT32F:E===Hr&&(G=n.DEPTH_COMPONENT16),G}function A(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==In&&P.minFilter!==Hn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function R(P){let E=P.target;E.removeEventListener("dispose",R),C(E),E.isVideoTexture&&h.delete(E)}function T(P){let E=P.target;E.removeEventListener("dispose",T),S(E)}function C(P){let E=i.get(P);if(E.__webglInit===void 0)return;let G=P.source,j=u.get(G);if(j){let nt=j[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(P),Object.keys(j).length===0&&u.delete(G)}i.remove(P)}function b(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let G=P.source,j=u.get(G);delete j[E.__cacheKey],o.memory.textures--}function S(P){let E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let nt=0;nt<E.__webglFramebuffer[j].length;nt++)n.deleteFramebuffer(E.__webglFramebuffer[j][nt]);else n.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)n.deleteFramebuffer(E.__webglFramebuffer[j]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=P.textures;for(let j=0,nt=G.length;j<nt;j++){let J=i.get(G[j]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(G[j])}i.remove(P)}let L=0;function M(){L=0}function I(){let P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function D(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function O(P,E){let G=i.get(P);if(P.isVideoTexture&&Pt(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){let j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,P,E);return}}e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function N(P,E){let G=i.get(P);if(P.version>0&&G.__version!==P.version){Y(G,P,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function V(P,E){let G=i.get(P);if(P.version>0&&G.__version!==P.version){Y(G,P,E);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function F(P,E){let G=i.get(P);if(P.version>0&&G.__version!==P.version){K(G,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let q={[$l]:n.REPEAT,[os]:n.CLAMP_TO_EDGE,[Jl]:n.MIRRORED_REPEAT},$={[In]:n.NEAREST,[Xm]:n.NEAREST_MIPMAP_NEAREST,[_o]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[al]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},it={[$m]:n.NEVER,[eg]:n.ALWAYS,[Jm]:n.LESS,[gf]:n.LEQUAL,[Km]:n.EQUAL,[tg]:n.GEQUAL,[jm]:n.GREATER,[Qm]:n.NOTEQUAL};function tt(P,E){if(E.type===ii&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Hn||E.magFilter===al||E.magFilter===_o||E.magFilter===as||E.minFilter===Hn||E.minFilter===al||E.minFilter===_o||E.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,q[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,q[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,q[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,$[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,$[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,it[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===In||E.minFilter!==_o&&E.minFilter!==as||E.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function At(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",R));let j=E.source,nt=u.get(j);nt===void 0&&(nt={},u.set(j,nt));let J=D(E);if(J!==P.__cacheKey){nt[J]===void 0&&(nt[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),nt[J].usedTimes++;let wt=nt[P.__cacheKey];wt!==void 0&&(nt[P.__cacheKey].usedTimes--,wt.usedTimes===0&&b(E)),P.__cacheKey=J,P.__webglTexture=nt[J].texture}return G}function Y(P,E,G){let j=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(j=n.TEXTURE_3D);let nt=At(P,E),J=E.source;e.bindTexture(j,P.__webglTexture,n.TEXTURE0+G);let wt=i.get(J);if(J.version!==wt.__version||nt===!0){e.activeTexture(n.TEXTURE0+G);let pt=ee.getPrimaries(ee.workingColorSpace),_t=E.colorSpace===Ti?null:ee.getPrimaries(E.colorSpace),te=E.colorSpace===Ti||pt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ot=x(E.image,!1,s.maxTextureSize);ot=fe(E,ot);let yt=r.convert(E.format,E.colorSpace),Lt=r.convert(E.type),Ft=_(E.internalFormat,yt,Lt,E.colorSpace,E.isVideoTexture);tt(j,E);let vt,jt=E.mipmaps,Gt=E.isVideoTexture!==!0,ue=wt.__version===void 0||nt===!0,B=J.dataReady,ft=A(E,ot);if(E.isDepthTexture)Ft=y(E.format===Qs,E.type),ue&&(Gt?e.texStorage2D(n.TEXTURE_2D,1,Ft,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Ft,ot.width,ot.height,0,yt,Lt,null));else if(E.isDataTexture)if(jt.length>0){Gt&&ue&&e.texStorage2D(n.TEXTURE_2D,ft,Ft,jt[0].width,jt[0].height);for(let Z=0,Q=jt.length;Z<Q;Z++)vt=jt[Z],Gt?B&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,vt.width,vt.height,yt,Lt,vt.data):e.texImage2D(n.TEXTURE_2D,Z,Ft,vt.width,vt.height,0,yt,Lt,vt.data);E.generateMipmaps=!1}else Gt?(ue&&e.texStorage2D(n.TEXTURE_2D,ft,Ft,ot.width,ot.height),B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,yt,Lt,ot.data)):e.texImage2D(n.TEXTURE_2D,0,Ft,ot.width,ot.height,0,yt,Lt,ot.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Gt&&ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Ft,jt[0].width,jt[0].height,ot.depth);for(let Z=0,Q=jt.length;Z<Q;Z++)if(vt=jt[Z],E.format!==Cn)if(yt!==null)if(Gt){if(B)if(E.layerUpdates.size>0){let xt=zd(vt.width,vt.height,E.format,E.type);for(let mt of E.layerUpdates){let kt=vt.data.subarray(mt*xt/vt.data.BYTES_PER_ELEMENT,(mt+1)*xt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,mt,vt.width,vt.height,1,yt,kt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,vt.width,vt.height,ot.depth,yt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Ft,vt.width,vt.height,ot.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,vt.width,vt.height,ot.depth,yt,Lt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,Ft,vt.width,vt.height,ot.depth,0,yt,Lt,vt.data)}else{Gt&&ue&&e.texStorage2D(n.TEXTURE_2D,ft,Ft,jt[0].width,jt[0].height);for(let Z=0,Q=jt.length;Z<Q;Z++)vt=jt[Z],E.format!==Cn?yt!==null?Gt?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,vt.width,vt.height,yt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,Ft,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?B&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,vt.width,vt.height,yt,Lt,vt.data):e.texImage2D(n.TEXTURE_2D,Z,Ft,vt.width,vt.height,0,yt,Lt,vt.data)}else if(E.isDataArrayTexture)if(Gt){if(ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Ft,ot.width,ot.height,ot.depth),B)if(E.layerUpdates.size>0){let Z=zd(ot.width,ot.height,E.format,E.type);for(let Q of E.layerUpdates){let xt=ot.data.subarray(Q*Z/ot.data.BYTES_PER_ELEMENT,(Q+1)*Z/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,ot.width,ot.height,1,yt,Lt,xt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,yt,Lt,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,ot.width,ot.height,ot.depth,0,yt,Lt,ot.data);else if(E.isData3DTexture)Gt?(ue&&e.texStorage3D(n.TEXTURE_3D,ft,Ft,ot.width,ot.height,ot.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,yt,Lt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,ot.width,ot.height,ot.depth,0,yt,Lt,ot.data);else if(E.isFramebufferTexture){if(ue)if(Gt)e.texStorage2D(n.TEXTURE_2D,ft,Ft,ot.width,ot.height);else{let Z=ot.width,Q=ot.height;for(let xt=0;xt<ft;xt++)e.texImage2D(n.TEXTURE_2D,xt,Ft,Z,Q,0,yt,Lt,null),Z>>=1,Q>>=1}}else if(jt.length>0){if(Gt&&ue){let Z=Ct(jt[0]);e.texStorage2D(n.TEXTURE_2D,ft,Ft,Z.width,Z.height)}for(let Z=0,Q=jt.length;Z<Q;Z++)vt=jt[Z],Gt?B&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,yt,Lt,vt):e.texImage2D(n.TEXTURE_2D,Z,Ft,yt,Lt,vt);E.generateMipmaps=!1}else if(Gt){if(ue){let Z=Ct(ot);e.texStorage2D(n.TEXTURE_2D,ft,Ft,Z.width,Z.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Lt,ot)}else e.texImage2D(n.TEXTURE_2D,0,Ft,yt,Lt,ot);m(E)&&p(j),wt.__version=J.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function K(P,E,G){if(E.image.length!==6)return;let j=At(P,E),nt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);let J=i.get(nt);if(nt.version!==J.__version||j===!0){e.activeTexture(n.TEXTURE0+G);let wt=ee.getPrimaries(ee.workingColorSpace),pt=E.colorSpace===Ti?null:ee.getPrimaries(E.colorSpace),_t=E.colorSpace===Ti||wt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let te=E.isCompressedTexture||E.image[0].isCompressedTexture,ot=E.image[0]&&E.image[0].isDataTexture,yt=[];for(let Q=0;Q<6;Q++)!te&&!ot?yt[Q]=x(E.image[Q],!0,s.maxCubemapSize):yt[Q]=ot?E.image[Q].image:E.image[Q],yt[Q]=fe(E,yt[Q]);let Lt=yt[0],Ft=r.convert(E.format,E.colorSpace),vt=r.convert(E.type),jt=_(E.internalFormat,Ft,vt,E.colorSpace),Gt=E.isVideoTexture!==!0,ue=J.__version===void 0||j===!0,B=nt.dataReady,ft=A(E,Lt);tt(n.TEXTURE_CUBE_MAP,E);let Z;if(te){Gt&&ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,jt,Lt.width,Lt.height);for(let Q=0;Q<6;Q++){Z=yt[Q].mipmaps;for(let xt=0;xt<Z.length;xt++){let mt=Z[xt];E.format!==Cn?Ft!==null?Gt?B&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,0,0,mt.width,mt.height,Ft,mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,jt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,0,0,mt.width,mt.height,Ft,vt,mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,jt,mt.width,mt.height,0,Ft,vt,mt.data)}}}else{if(Z=E.mipmaps,Gt&&ue){Z.length>0&&ft++;let Q=Ct(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,jt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ot){Gt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,yt[Q].width,yt[Q].height,Ft,vt,yt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,yt[Q].width,yt[Q].height,0,Ft,vt,yt[Q].data);for(let xt=0;xt<Z.length;xt++){let kt=Z[xt].image[Q].image;Gt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,0,0,kt.width,kt.height,Ft,vt,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,jt,kt.width,kt.height,0,Ft,vt,kt.data)}}else{Gt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ft,vt,yt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,Ft,vt,yt[Q]);for(let xt=0;xt<Z.length;xt++){let mt=Z[xt];Gt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,0,0,Ft,vt,mt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,jt,Ft,vt,mt.image[Q])}}}m(E)&&p(n.TEXTURE_CUBE_MAP),J.__version=nt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function dt(P,E,G,j,nt,J){let wt=r.convert(G.format,G.colorSpace),pt=r.convert(G.type),_t=_(G.internalFormat,wt,pt,G.colorSpace),te=i.get(E),ot=i.get(G);if(ot.__renderTarget=E,!te.__hasExternalTextures){let yt=Math.max(1,E.width>>J),Lt=Math.max(1,E.height>>J);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,_t,yt,Lt,E.depth,0,wt,pt,null):e.texImage2D(nt,J,_t,yt,Lt,0,wt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Kt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,nt,ot.__webglTexture,0,$t(E)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,nt,ot.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(P,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let j=E.depthTexture,nt=j&&j.isDepthTexture?j.type:null,J=y(E.stencilBuffer,nt),wt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=$t(E);Kt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,J,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,J,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,J,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,P)}else{let j=E.textures;for(let nt=0;nt<j.length;nt++){let J=j[nt],wt=r.convert(J.format,J.colorSpace),pt=r.convert(J.type),_t=_(J.internalFormat,wt,pt,J.colorSpace),te=$t(E);G&&Kt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,_t,E.width,E.height):Kt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,_t,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,_t,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(E.depthTexture);j.__renderTarget=E,(!j.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);let nt=j.__webglTexture,J=$t(E);if(E.depthTexture.format===qs)Kt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(E.depthTexture.format===Qs)Kt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Ut(P){let E=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let j=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),j){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,j.removeEventListener("dispose",nt)};j.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=j}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Rt(E.__webglFramebuffer,P)}else if(G){E.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[j]),E.__webglDepthbuffer[j]===void 0)E.__webglDepthbuffer[j]=n.createRenderbuffer(),ht(E.__webglDepthbuffer[j],P,!1);else{let nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,J)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ht(E.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(P,E,G){let j=i.get(P);E!==void 0&&dt(j.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ut(P)}function he(P){let E=P.texture,G=i.get(P),j=i.get(E);P.addEventListener("dispose",T);let nt=P.textures,J=P.isWebGLCubeRenderTarget===!0,wt=nt.length>1;if(wt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=E.version,o.memory.textures++),J){G.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[pt]=[];for(let _t=0;_t<E.mipmaps.length;_t++)G.__webglFramebuffer[pt][_t]=n.createFramebuffer()}else G.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let pt=0;pt<E.mipmaps.length;pt++)G.__webglFramebuffer[pt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(wt)for(let pt=0,_t=nt.length;pt<_t;pt++){let te=i.get(nt[pt]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Kt(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pt=0;pt<nt.length;pt++){let _t=nt[pt];G.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[pt]);let te=r.convert(_t.format,_t.colorSpace),ot=r.convert(_t.type),yt=_(_t.internalFormat,te,ot,_t.colorSpace,P.isXRRenderTarget===!0),Lt=$t(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,yt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,G.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ht(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),tt(n.TEXTURE_CUBE_MAP,E);for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0)for(let _t=0;_t<E.mipmaps.length;_t++)dt(G.__webglFramebuffer[pt][_t],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,_t);else dt(G.__webglFramebuffer[pt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(E)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let pt=0,_t=nt.length;pt<_t;pt++){let te=nt[pt],ot=i.get(te);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),tt(n.TEXTURE_2D,te),dt(G.__webglFramebuffer,P,te,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,0),m(te)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,j.__webglTexture),tt(pt,E),E.mipmaps&&E.mipmaps.length>0)for(let _t=0;_t<E.mipmaps.length;_t++)dt(G.__webglFramebuffer[_t],P,E,n.COLOR_ATTACHMENT0,pt,_t);else dt(G.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,pt,0);m(E)&&p(pt),e.unbindTexture()}P.depthBuffer&&Ut(P)}function Yt(P){let E=P.textures;for(let G=0,j=E.length;G<j;G++){let nt=E[G];if(m(nt)){let J=v(P),wt=i.get(nt).__webglTexture;e.bindTexture(J,wt),p(J),e.unbindTexture()}}}let _e=[],k=[];function sn(P){if(P.samples>0){if(Kt(P)===!1){let E=P.textures,G=P.width,j=P.height,nt=n.COLOR_BUFFER_BIT,J=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(P),pt=E.length>1;if(pt)for(let _t=0;_t<E.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let _t=0;_t<E.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let te=i.get(E[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,G,j,0,0,G,j,nt,n.NEAREST),l===!0&&(_e.length=0,k.length=0,_e.push(n.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.resolveDepthBuffer===!1&&(_e.push(J),k.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let _t=0;_t<E.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let te=i.get(E[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,te,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function $t(P){return Math.min(s.maxSamples,P.samples)}function Kt(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Pt(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function fe(P,E){let G=P.colorSpace,j=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==or&&G!==Ti&&(ee.getTransfer(G)===ce?(j!==Cn||nt!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function Ct(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=M,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=F,this.rebindTextures=Nt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=sn,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Kt}function lv(n,t){function e(i,s=Ti){let r,o=ee.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===oh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ah)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ef)return n.BYTE;if(i===nf)return n.SHORT;if(i===Hr)return n.UNSIGNED_SHORT;if(i===rh)return n.INT;if(i===ls)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===$r)return n.HALF_FLOAT;if(i===rf)return n.ALPHA;if(i===of)return n.RGB;if(i===Cn)return n.RGBA;if(i===af)return n.LUMINANCE;if(i===lf)return n.LUMINANCE_ALPHA;if(i===qs)return n.DEPTH_COMPONENT;if(i===Qs)return n.DEPTH_STENCIL;if(i===cf)return n.RED;if(i===lh)return n.RED_INTEGER;if(i===hf)return n.RG;if(i===ch)return n.RG_INTEGER;if(i===hh)return n.RGBA_INTEGER;if(i===Wo||i===Xo||i===qo||i===Yo)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kl||i===jl||i===Ql||i===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ec||i===nc||i===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ec||i===nc)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ic)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ac)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zo||i===_c||i===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zo)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uf||i===vc||i===Mc||i===bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Oc=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ai=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},cv={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ai;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uv=`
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

}`,Bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Gn({vertexShader:hv,fragmentShader:uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new ra(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends Pi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=new Bc,m=e.getContextAttributes(),p=null,v=null,_=[],y=[],A=new qt,R=null,T=new De;T.viewport=new re;let C=new De;C.viewport=new re;let b=[T,C],S=new Oc,L=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=_[Y];return K===void 0&&(K=new kr,_[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=_[Y];return K===void 0&&(K=new kr,_[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=_[Y];return K===void 0&&(K=new kr,_[Y]=K),K.getHandSpace()};function I(Y){let K=y.indexOf(Y.inputSource);if(K===-1)return;let dt=_[K];dt!==void 0&&(dt.update(Y.inputSource,Y.frame,c||o),dt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",O);for(let Y=0;Y<_.length;Y++){let K=y[Y];K!==null&&(y[Y]=null,_[Y].disconnect(K))}L=null,M=null,x.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,v=null,At.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",D),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let K={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ai(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let K=null,dt=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=m.stencil?Qs:qs,dt=m.stencil?js:ls);let Rt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new ai(u.textureWidth,u.textureHeight,{format:Cn,type:oi,depthTexture:new oa(u.textureWidth,u.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(Y){for(let K=0;K<Y.removed.length;K++){let dt=Y.removed[K],ht=y.indexOf(dt);ht>=0&&(y[ht]=null,_[ht].disconnect(dt))}for(let K=0;K<Y.added.length;K++){let dt=Y.added[K],ht=y.indexOf(dt);if(ht===-1){for(let Ut=0;Ut<_.length;Ut++)if(Ut>=y.length){y.push(dt),ht=Ut;break}else if(y[Ut]===null){y[Ut]=dt,ht=Ut;break}if(ht===-1)break}let Rt=_[ht];Rt&&Rt.connect(dt)}}let N=new U,V=new U;function F(Y,K,dt){N.setFromMatrixPosition(K.matrixWorld),V.setFromMatrixPosition(dt.matrixWorld);let ht=N.distanceTo(V),Rt=K.projectionMatrix.elements,Ut=dt.projectionMatrix.elements,Nt=Rt[14]/(Rt[10]-1),he=Rt[14]/(Rt[10]+1),Yt=(Rt[9]+1)/Rt[5],_e=(Rt[9]-1)/Rt[5],k=(Rt[8]-1)/Rt[0],sn=(Ut[8]+1)/Ut[0],$t=Nt*k,Kt=Nt*sn,Pt=ht/(-k+sn),fe=Pt*-k;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(fe),Y.translateZ(Pt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Rt[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Ct=Nt+Pt,P=he+Pt,E=$t-fe,G=Kt+(ht-fe),j=Yt*he/P*Ct,nt=_e*he/P*Ct;Y.projectionMatrix.makePerspective(E,G,j,nt,Ct,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function q(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,dt=Y.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(dt=x.depthFar)),S.near=C.near=T.near=K,S.far=C.far=T.far=dt,(L!==S.near||M!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,M=S.far),T.layers.mask=Y.layers.mask|2,C.layers.mask=Y.layers.mask|4,S.layers.mask=T.layers.mask|C.layers.mask;let ht=Y.parent,Rt=S.cameras;q(S,ht);for(let Ut=0;Ut<Rt.length;Ut++)q(Rt[Ut],ht);Rt.length===2?F(S,T,C):S.projectionMatrix.copy(T.projectionMatrix),$(Y,S,ht)};function $(Y,K,dt){dt===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(dt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let it=null;function tt(Y,K){if(h=K.getViewerPose(c||o),g=K,h!==null){let dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let ht=!1;dt.length!==S.cameras.length&&(S.cameras.length=0,ht=!0);for(let Ut=0;Ut<dt.length;Ut++){let Nt=dt[Ut],he=null;if(f!==null)he=f.getViewport(Nt);else{let _e=d.getViewSubImage(u,Nt);he=_e.viewport,Ut===0&&(t.setRenderTargetTextures(v,_e.colorTexture,u.ignoreDepthValues?void 0:_e.depthStencilTexture),t.setRenderTarget(v))}let Yt=b[Ut];Yt===void 0&&(Yt=new De,Yt.layers.enable(Ut),Yt.viewport=new re,b[Ut]=Yt),Yt.matrix.fromArray(Nt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Nt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(he.x,he.y,he.width,he.height),Ut===0&&(S.matrix.copy(Yt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ht===!0&&S.cameras.push(Yt)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let Ut=d.getDepthInformation(dt[0]);Ut&&Ut.isValid&&Ut.texture&&x.init(t,Ut,s.renderState)}}for(let dt=0;dt<_.length;dt++){let ht=y[dt],Rt=_[dt];ht!==null&&Rt!==void 0&&Rt.update(ht,K,c||o)}it&&it(Y,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let At=new vf;At.setAnimationLoop(tt),this.setAnimationLoop=function(Y){it=Y},this.dispose=function(){}}},es=new Vn,dv=new le;function fv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,yf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===He&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===He&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),_=v.envMap,y=v.envMapRotation;_&&(m.envMap.value=_,es.copy(y),es.x*=-1,es.y*=-1,es.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),m.envMapRotation.value.setFromMatrix4(dv.makeRotationFromEuler(es)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function pv(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function c(v,_){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));let A=_.program;i.updateUBOMapping(v,A);let R=t.render.frame;r[v.id]!==R&&(u(v),r[v.id]=R)}function h(v){let _=d();v.__bindingPointIndex=_;let y=n.createBuffer(),A=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,A,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let _=s[v.id],y=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let R=0,T=y.length;R<T;R++){let C=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,S=C.length;b<S;b++){let L=C[b];if(f(L,R,b,A)===!0){let M=L.__offset,I=Array.isArray(L.value)?L.value:[L.value],D=0;for(let O=0;O<I.length;O++){let N=I[O],V=x(N);typeof N=="number"||typeof N=="boolean"?(L.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,M+D,L.__data)):N.isMatrix3?(L.__data[0]=N.elements[0],L.__data[1]=N.elements[1],L.__data[2]=N.elements[2],L.__data[3]=0,L.__data[4]=N.elements[3],L.__data[5]=N.elements[4],L.__data[6]=N.elements[5],L.__data[7]=0,L.__data[8]=N.elements[6],L.__data[9]=N.elements[7],L.__data[10]=N.elements[8],L.__data[11]=0):(N.toArray(L.__data,D),D+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,M,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,_,y,A){let R=v.value,T=_+"_"+y;if(A[T]===void 0)return typeof R=="number"||typeof R=="boolean"?A[T]=R:A[T]=R.clone(),!0;{let C=A[T];if(typeof R=="number"||typeof R=="boolean"){if(C!==R)return A[T]=R,!0}else if(C.equals(R)===!1)return C.copy(R),!0}return!1}function g(v){let _=v.uniforms,y=0,A=16;for(let T=0,C=_.length;T<C;T++){let b=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,L=b.length;S<L;S++){let M=b[S],I=Array.isArray(M.value)?M.value:[M.value];for(let D=0,O=I.length;D<O;D++){let N=I[D],V=x(N),F=y%A,q=F%V.boundary,$=F+q;y+=q,$!==0&&A-$<V.storage&&(y+=A-$),M.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),M.__offset=y,y+=V.storage}}}let R=y%A;return R>0&&(y+=A-R),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var aa=class{constructor(t={}){let{canvas:e=_g(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=Ci,this.toneMappingExposure=1;let y=this,A=!1,R=0,T=0,C=null,b=-1,S=null,L=new re,M=new re,I=null,D=new Xt(0),O=0,N=e.width,V=e.height,F=1,q=null,$=null,it=new re(0,0,N,V),tt=new re(0,0,N,V),At=!1,Y=new us,K=!1,dt=!1,ht=new le,Rt=new le,Ut=new U,Nt=new re,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function _e(){return C===null?F:1}let k=i;function sn(w,z){return e.getContext(w,z)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nh}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),k===null){let z="webgl2";if(k=sn(z,w),k===null)throw sn(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let $t,Kt,Pt,fe,Ct,P,E,G,j,nt,J,wt,pt,_t,te,ot,yt,Lt,Ft,vt,jt,Gt,ue,B;function ft(){$t=new I_(k),$t.init(),Gt=new lv(k,$t),Kt=new E_(k,$t,t,Gt),Pt=new rv(k,$t),Kt.reverseDepthBuffer&&u&&Pt.buffers.depth.setReversed(!0),fe=new D_(k),Ct=new qy,P=new av(k,$t,Pt,Ct,Kt,Gt,fe),E=new T_(y),G=new C_(y),j=new kg(k),ue=new b_(k,j),nt=new P_(k,j,fe,ue),J=new N_(k,nt,j,fe),Ft=new U_(k,Kt,P),ot=new w_(Ct),wt=new Xy(y,E,G,$t,Kt,ue,ot),pt=new fv(y,Ct),_t=new Zy,te=new tv($t),Lt=new M_(y,E,G,Pt,J,f,l),yt=new iv(y,J,Kt),B=new pv(k,fe,Kt,Pt),vt=new S_(k,$t,fe),jt=new L_(k,$t,fe),fe.programs=wt.programs,y.capabilities=Kt,y.extensions=$t,y.properties=Ct,y.renderLists=_t,y.shadowMap=yt,y.state=Pt,y.info=fe}ft();let Z=new zc(y,k);this.xr=Z,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=$t.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=$t.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(w){w!==void 0&&(F=w,this.setSize(N,V,!1))},this.getSize=function(w){return w.set(N,V)},this.setSize=function(w,z,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=w,V=z,e.width=Math.floor(w*F),e.height=Math.floor(z*F),W===!0&&(e.style.width=w+"px",e.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(N*F,V*F).floor()},this.setDrawingBufferSize=function(w,z,W){N=w,V=z,F=W,e.width=Math.floor(w*W),e.height=Math.floor(z*W),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(it)},this.setViewport=function(w,z,W,X){w.isVector4?it.set(w.x,w.y,w.z,w.w):it.set(w,z,W,X),Pt.viewport(L.copy(it).multiplyScalar(F).round())},this.getScissor=function(w){return w.copy(tt)},this.setScissor=function(w,z,W,X){w.isVector4?tt.set(w.x,w.y,w.z,w.w):tt.set(w,z,W,X),Pt.scissor(M.copy(tt).multiplyScalar(F).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(w){Pt.setScissorTest(At=w)},this.setOpaqueSort=function(w){q=w},this.setTransparentSort=function(w){$=w},this.getClearColor=function(w){return w.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(w=!0,z=!0,W=!0){let X=0;if(w){let H=!1;if(C!==null){let lt=C.texture.format;H=lt===hh||lt===ch||lt===lh}if(H){let lt=C.texture.type,gt=lt===oi||lt===ls||lt===Hr||lt===js||lt===oh||lt===ah,bt=Lt.getClearColor(),St=Lt.getClearAlpha(),Ot=bt.r,Ht=bt.g,Et=bt.b;gt?(g[0]=Ot,g[1]=Ht,g[2]=Et,g[3]=St,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=Ot,x[1]=Ht,x[2]=Et,x[3]=St,k.clearBufferiv(k.COLOR,0,x))}else X|=k.COLOR_BUFFER_BIT}z&&(X|=k.DEPTH_BUFFER_BIT),W&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),_t.dispose(),te.dispose(),Ct.dispose(),E.dispose(),G.dispose(),J.dispose(),ue.dispose(),B.dispose(),wt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Lu),Z.removeEventListener("sessionend",Du),$i.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let w=fe.autoReset,z=yt.enabled,W=yt.autoUpdate,X=yt.needsUpdate,H=yt.type;ft(),fe.autoReset=w,yt.enabled=z,yt.autoUpdate=W,yt.needsUpdate=X,yt.type=H}function mt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function kt(w){let z=w.target;z.removeEventListener("dispose",kt),be(z)}function be(w){Oe(w),Ct.remove(w)}function Oe(w){let z=Ct.get(w).programs;z!==void 0&&(z.forEach(function(W){wt.releaseProgram(W)}),w.isShaderMaterial&&wt.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,W,X,H,lt){z===null&&(z=he);let gt=H.isMesh&&H.matrixWorld.determinant()<0,bt=pm(w,z,W,X,H);Pt.setMaterial(X,gt);let St=W.index,Ot=1;if(X.wireframe===!0){if(St=nt.getWireframeAttribute(W),St===void 0)return;Ot=2}let Ht=W.drawRange,Et=W.attributes.position,ne=Ht.start*Ot,de=(Ht.start+Ht.count)*Ot;lt!==null&&(ne=Math.max(ne,lt.start*Ot),de=Math.min(de,(lt.start+lt.count)*Ot)),St!==null?(ne=Math.max(ne,0),de=Math.min(de,St.count)):Et!=null&&(ne=Math.max(ne,0),de=Math.min(de,Et.count));let pe=de-ne;if(pe<0||pe===1/0)return;ue.setup(H,X,bt,W,St);let rn,ie=vt;if(St!==null&&(rn=j.get(St),ie=jt,ie.setIndex(rn)),H.isMesh)X.wireframe===!0?(Pt.setLineWidth(X.wireframeLinewidth*_e()),ie.setMode(k.LINES)):ie.setMode(k.TRIANGLES);else if(H.isLine){let Tt=X.linewidth;Tt===void 0&&(Tt=1),Pt.setLineWidth(Tt*_e()),H.isLineSegments?ie.setMode(k.LINES):H.isLineLoop?ie.setMode(k.LINE_LOOP):ie.setMode(k.LINE_STRIP)}else H.isPoints?ie.setMode(k.POINTS):H.isSprite&&ie.setMode(k.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ie.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))ie.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Tt=H._multiDrawStarts,Jn=H._multiDrawCounts,se=H._multiDrawCount,wn=St?j.get(St).bytesPerElement:1,As=Ct.get(X).currentProgram.getUniforms();for(let hn=0;hn<se;hn++)As.setValue(k,"_gl_DrawID",hn),ie.render(Tt[hn]/wn,Jn[hn])}else if(H.isInstancedMesh)ie.renderInstances(ne,pe,H.count);else if(W.isInstancedBufferGeometry){let Tt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Jn=Math.min(W.instanceCount,Tt);ie.renderInstances(ne,pe,Jn)}else ie.render(ne,pe)};function ae(w,z,W){w.transparent===!0&&w.side===ke&&w.forceSinglePass===!1?(w.side=He,w.needsUpdate=!0,xo(w,z,W),w.side=Ii,w.needsUpdate=!0,xo(w,z,W),w.side=ke):xo(w,z,W)}this.compile=function(w,z,W=null){W===null&&(W=w),p=te.get(W),p.init(z),_.push(p),W.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),w!==W&&w.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let X=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let lt=H.material;if(lt)if(Array.isArray(lt))for(let gt=0;gt<lt.length;gt++){let bt=lt[gt];ae(bt,W,H),X.add(bt)}else ae(lt,W,H),X.add(lt)}),_.pop(),p=null,X},this.compileAsync=function(w,z,W=null){let X=this.compile(w,z,W);return new Promise(H=>{function lt(){if(X.forEach(function(gt){Ct.get(gt).currentProgram.isReady()&&X.delete(gt)}),X.size===0){H(w);return}setTimeout(lt,10)}$t.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let En=null;function $n(w){En&&En(w)}function Lu(){$i.stop()}function Du(){$i.start()}let $i=new vf;$i.setAnimationLoop($n),typeof self!="undefined"&&$i.setContext(self),this.setAnimationLoop=function(w){En=w,Z.setAnimationLoop(w),w===null?$i.stop():$i.start()},Z.addEventListener("sessionstart",Lu),Z.addEventListener("sessionend",Du),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(z),z=Z.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,z,C),p=te.get(w,_.length),p.init(z),_.push(p),Rt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Y.setFromProjectionMatrix(Rt),dt=this.localClippingEnabled,K=ot.init(this.clippingPlanes,dt),m=_t.get(w,v.length),m.init(),v.push(m),Z.enabled===!0&&Z.isPresenting===!0){let lt=y.xr.getDepthSensingMesh();lt!==null&&ol(lt,z,-1/0,y.sortObjects)}ol(w,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(q,$),Yt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Yt&&Lt.addToRenderList(m,w),this.info.render.frame++,K===!0&&ot.beginShadows();let W=p.state.shadowsArray;yt.render(W,w,z),K===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,H=m.transmissive;if(p.setupLights(),z.isArrayCamera){let lt=z.cameras;if(H.length>0)for(let gt=0,bt=lt.length;gt<bt;gt++){let St=lt[gt];Nu(X,H,w,St)}Yt&&Lt.render(w);for(let gt=0,bt=lt.length;gt<bt;gt++){let St=lt[gt];Uu(m,w,St,St.viewport)}}else H.length>0&&Nu(X,H,w,z),Yt&&Lt.render(w),Uu(m,w,z);C!==null&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(y,w,z),ue.resetDefaultState(),b=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],K===!0&&ot.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function ol(w,z,W,X){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){X&&Nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Rt);let gt=J.update(w),bt=w.material;bt.visible&&m.push(w,gt,bt,W,Nt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){let gt=J.update(w),bt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Nt.copy(w.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Nt.copy(gt.boundingSphere.center)),Nt.applyMatrix4(w.matrixWorld).applyMatrix4(Rt)),Array.isArray(bt)){let St=gt.groups;for(let Ot=0,Ht=St.length;Ot<Ht;Ot++){let Et=St[Ot],ne=bt[Et.materialIndex];ne&&ne.visible&&m.push(w,gt,ne,W,Nt.z,Et)}}else bt.visible&&m.push(w,gt,bt,W,Nt.z,null)}}let lt=w.children;for(let gt=0,bt=lt.length;gt<bt;gt++)ol(lt[gt],z,W,X)}function Uu(w,z,W,X){let H=w.opaque,lt=w.transmissive,gt=w.transparent;p.setupLightsView(W),K===!0&&ot.setGlobalState(y.clippingPlanes,W),X&&Pt.viewport(L.copy(X)),H.length>0&&go(H,z,W),lt.length>0&&go(lt,z,W),gt.length>0&&go(gt,z,W),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Nu(w,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new ai(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?$r:oi,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let lt=p.state.transmissionRenderTarget[X.id],gt=X.viewport||L;lt.setSize(gt.z,gt.w);let bt=y.getRenderTarget();y.setRenderTarget(lt),y.getClearColor(D),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),Yt&&Lt.render(W);let St=y.toneMapping;y.toneMapping=Ci;let Ot=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),K===!0&&ot.setGlobalState(y.clippingPlanes,X),go(w,W,X),P.updateMultisampleRenderTarget(lt),P.updateRenderTargetMipmap(lt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Et=0,ne=z.length;Et<ne;Et++){let de=z[Et],pe=de.object,rn=de.geometry,ie=de.material,Tt=de.group;if(ie.side===ke&&pe.layers.test(X.layers)){let Jn=ie.side;ie.side=He,ie.needsUpdate=!0,Fu(pe,W,X,rn,ie,Tt),ie.side=Jn,ie.needsUpdate=!0,Ht=!0}}Ht===!0&&(P.updateMultisampleRenderTarget(lt),P.updateRenderTargetMipmap(lt))}y.setRenderTarget(bt),y.setClearColor(D,O),Ot!==void 0&&(X.viewport=Ot),y.toneMapping=St}function go(w,z,W){let X=z.isScene===!0?z.overrideMaterial:null;for(let H=0,lt=w.length;H<lt;H++){let gt=w[H],bt=gt.object,St=gt.geometry,Ot=X===null?gt.material:X,Ht=gt.group;bt.layers.test(W.layers)&&Fu(bt,z,W,St,Ot,Ht)}}function Fu(w,z,W,X,H,lt){w.onBeforeRender(y,z,W,X,H,lt),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(y,z,W,X,w,lt),H.transparent===!0&&H.side===ke&&H.forceSinglePass===!1?(H.side=He,H.needsUpdate=!0,y.renderBufferDirect(W,z,X,H,w,lt),H.side=Ii,H.needsUpdate=!0,y.renderBufferDirect(W,z,X,H,w,lt),H.side=ke):y.renderBufferDirect(W,z,X,H,w,lt),w.onAfterRender(y,z,W,X,H,lt)}function xo(w,z,W){z.isScene!==!0&&(z=he);let X=Ct.get(w),H=p.state.lights,lt=p.state.shadowsArray,gt=H.state.version,bt=wt.getParameters(w,H.state,lt,z,W),St=wt.getProgramCacheKey(bt),Ot=X.programs;X.environment=w.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(w.isMeshStandardMaterial?G:E).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Ot===void 0&&(w.addEventListener("dispose",kt),Ot=new Map,X.programs=Ot);let Ht=Ot.get(St);if(Ht!==void 0){if(X.currentProgram===Ht&&X.lightsStateVersion===gt)return Bu(w,bt),Ht}else bt.uniforms=wt.getUniforms(w),w.onBeforeCompile(bt,y),Ht=wt.acquireProgram(bt,St),Ot.set(St,Ht),X.uniforms=bt.uniforms;let Et=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Et.clippingPlanes=ot.uniform),Bu(w,bt),X.needsLights=gm(w),X.lightsStateVersion=gt,X.needsLights&&(Et.ambientLightColor.value=H.state.ambient,Et.lightProbe.value=H.state.probe,Et.directionalLights.value=H.state.directional,Et.directionalLightShadows.value=H.state.directionalShadow,Et.spotLights.value=H.state.spot,Et.spotLightShadows.value=H.state.spotShadow,Et.rectAreaLights.value=H.state.rectArea,Et.ltc_1.value=H.state.rectAreaLTC1,Et.ltc_2.value=H.state.rectAreaLTC2,Et.pointLights.value=H.state.point,Et.pointLightShadows.value=H.state.pointShadow,Et.hemisphereLights.value=H.state.hemi,Et.directionalShadowMap.value=H.state.directionalShadowMap,Et.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Et.spotShadowMap.value=H.state.spotShadowMap,Et.spotLightMatrix.value=H.state.spotLightMatrix,Et.spotLightMap.value=H.state.spotLightMap,Et.pointShadowMap.value=H.state.pointShadowMap,Et.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=Ht,X.uniformsList=null,Ht}function Ou(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=Zs.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Bu(w,z){let W=Ct.get(w);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function pm(w,z,W,X,H){z.isScene!==!0&&(z=he),P.resetTextureUnits();let lt=z.fog,gt=X.isMeshStandardMaterial?z.environment:null,bt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:or,St=(X.isMeshStandardMaterial?G:E).get(X.envMap||gt),Ot=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ht=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Et=!!W.morphAttributes.position,ne=!!W.morphAttributes.normal,de=!!W.morphAttributes.color,pe=Ci;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(pe=y.toneMapping);let rn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ie=rn!==void 0?rn.length:0,Tt=Ct.get(X),Jn=p.state.lights;if(K===!0&&(dt===!0||w!==S)){let mn=w===S&&X.id===b;ot.setState(X,w,mn)}let se=!1;X.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==Jn.state.version||Tt.outputColorSpace!==bt||H.isBatchedMesh&&Tt.batching===!1||!H.isBatchedMesh&&Tt.batching===!0||H.isBatchedMesh&&Tt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Tt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Tt.instancing===!1||!H.isInstancedMesh&&Tt.instancing===!0||H.isSkinnedMesh&&Tt.skinning===!1||!H.isSkinnedMesh&&Tt.skinning===!0||H.isInstancedMesh&&Tt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Tt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Tt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Tt.instancingMorph===!1&&H.morphTexture!==null||Tt.envMap!==St||X.fog===!0&&Tt.fog!==lt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==ot.numPlanes||Tt.numIntersection!==ot.numIntersection)||Tt.vertexAlphas!==Ot||Tt.vertexTangents!==Ht||Tt.morphTargets!==Et||Tt.morphNormals!==ne||Tt.morphColors!==de||Tt.toneMapping!==pe||Tt.morphTargetsCount!==ie)&&(se=!0):(se=!0,Tt.__version=X.version);let wn=Tt.currentProgram;se===!0&&(wn=xo(X,z,H));let As=!1,hn=!1,Rr=!1,me=wn.getUniforms(),zn=Tt.uniforms;if(Pt.useProgram(wn.program)&&(As=!0,hn=!0,Rr=!0),X.id!==b&&(b=X.id,hn=!0),As||S!==w){Pt.buffers.depth.getReversed()?(ht.copy(w.projectionMatrix),vg(ht),Mg(ht),me.setValue(k,"projectionMatrix",ht)):me.setValue(k,"projectionMatrix",w.projectionMatrix),me.setValue(k,"viewMatrix",w.matrixWorldInverse);let _i=me.map.cameraPosition;_i!==void 0&&_i.setValue(k,Ut.setFromMatrixPosition(w.matrixWorld)),Kt.logarithmicDepthBuffer&&me.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&me.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,hn=!0,Rr=!0)}if(H.isSkinnedMesh){me.setOptional(k,H,"bindMatrix"),me.setOptional(k,H,"bindMatrixInverse");let mn=H.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),me.setValue(k,"boneTexture",mn.boneTexture,P))}H.isBatchedMesh&&(me.setOptional(k,H,"batchingTexture"),me.setValue(k,"batchingTexture",H._matricesTexture,P),me.setOptional(k,H,"batchingIdTexture"),me.setValue(k,"batchingIdTexture",H._indirectTexture,P),me.setOptional(k,H,"batchingColorTexture"),H._colorsTexture!==null&&me.setValue(k,"batchingColorTexture",H._colorsTexture,P));let Cr=W.morphAttributes;if((Cr.position!==void 0||Cr.normal!==void 0||Cr.color!==void 0)&&Ft.update(H,W,wn),(hn||Tt.receiveShadow!==H.receiveShadow)&&(Tt.receiveShadow=H.receiveShadow,me.setValue(k,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(zn.envMap.value=St,zn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(zn.envMapIntensity.value=z.environmentIntensity),hn&&(me.setValue(k,"toneMappingExposure",y.toneMappingExposure),Tt.needsLights&&mm(zn,Rr),lt&&X.fog===!0&&pt.refreshFogUniforms(zn,lt),pt.refreshMaterialUniforms(zn,X,F,V,p.state.transmissionRenderTarget[w.id]),Zs.upload(k,Ou(Tt),zn,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Zs.upload(k,Ou(Tt),zn,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&me.setValue(k,"center",H.center),me.setValue(k,"modelViewMatrix",H.modelViewMatrix),me.setValue(k,"normalMatrix",H.normalMatrix),me.setValue(k,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let mn=X.uniformsGroups;for(let _i=0,yi=mn.length;_i<yi;_i++){let zu=mn[_i];B.update(zu,wn),B.bind(zu,wn)}}return wn}function mm(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function gm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,z,W){Ct.get(w.texture).__webglTexture=z,Ct.get(w.depthTexture).__webglTexture=W;let X=Ct.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||$t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,z){let W=Ct.get(w);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,W=0){C=w,R=z,T=W;let X=!0,H=null,lt=!1,gt=!1;if(w){let St=Ct.get(w);if(St.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(k.FRAMEBUFFER,null),X=!1;else if(St.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(St.__hasExternalTextures)P.rebindTextures(w,Ct.get(w.texture).__webglTexture,Ct.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Et=w.depthTexture;if(St.__boundDepthTexture!==Et){if(Et!==null&&Ct.has(Et)&&(w.width!==Et.image.width||w.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}let Ot=w.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(gt=!0);let Ht=Ct.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ht[z])?H=Ht[z][W]:H=Ht[z],lt=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?H=Ct.get(w).__webglMultisampledFramebuffer:Array.isArray(Ht)?H=Ht[W]:H=Ht,L.copy(w.viewport),M.copy(w.scissor),I=w.scissorTest}else L.copy(it).multiplyScalar(F).floor(),M.copy(tt).multiplyScalar(F).floor(),I=At;if(Pt.bindFramebuffer(k.FRAMEBUFFER,H)&&X&&Pt.drawBuffers(w,H),Pt.viewport(L),Pt.scissor(M),Pt.setScissorTest(I),lt){let St=Ct.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,St.__webglTexture,W)}else if(gt){let St=Ct.get(w.texture),Ot=z||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,St.__webglTexture,W||0,Ot)}b=-1},this.readRenderTargetPixels=function(w,z,W,X,H,lt,gt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt){Pt.bindFramebuffer(k.FRAMEBUFFER,bt);try{let St=w.texture,Ot=St.format,Ht=St.type;if(!Kt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-X&&W>=0&&W<=w.height-H&&k.readPixels(z,W,X,H,Gt.convert(Ot),Gt.convert(Ht),lt)}finally{let St=C!==null?Ct.get(C).__webglFramebuffer:null;Pt.bindFramebuffer(k.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(w,z,W,X,H,lt,gt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt){let St=w.texture,Ot=St.format,Ht=St.type;if(!Kt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=w.width-X&&W>=0&&W<=w.height-H){Pt.bindFramebuffer(k.FRAMEBUFFER,bt);let Et=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Et),k.bufferData(k.PIXEL_PACK_BUFFER,lt.byteLength,k.STREAM_READ),k.readPixels(z,W,X,H,Gt.convert(Ot),Gt.convert(Ht),0);let ne=C!==null?Ct.get(C).__webglFramebuffer:null;Pt.bindFramebuffer(k.FRAMEBUFFER,ne);let de=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await yg(k,de,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Et),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,lt),k.deleteBuffer(Et),k.deleteSync(de),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,z=null,W=0){w.isTexture!==!0&&(Fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,w=arguments[1]);let X=Math.pow(2,-W),H=Math.floor(w.image.width*X),lt=Math.floor(w.image.height*X),gt=z!==null?z.x:0,bt=z!==null?z.y:0;P.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,gt,bt,H,lt),Pt.unbindTexture()},this.copyTextureToTexture=function(w,z,W=null,X=null,H=0){w.isTexture!==!0&&(Fr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],z=arguments[2],H=arguments[3]||0,W=null);let lt,gt,bt,St,Ot,Ht,Et,ne,de,pe=w.isCompressedTexture?w.mipmaps[H]:w.image;W!==null?(lt=W.max.x-W.min.x,gt=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,St=W.min.x,Ot=W.min.y,Ht=W.isBox3?W.min.z:0):(lt=pe.width,gt=pe.height,bt=pe.depth||1,St=0,Ot=0,Ht=0),X!==null?(Et=X.x,ne=X.y,de=X.z):(Et=0,ne=0,de=0);let rn=Gt.convert(z.format),ie=Gt.convert(z.type),Tt;z.isData3DTexture?(P.setTexture3D(z,0),Tt=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(P.setTexture2DArray(z,0),Tt=k.TEXTURE_2D_ARRAY):(P.setTexture2D(z,0),Tt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let Jn=k.getParameter(k.UNPACK_ROW_LENGTH),se=k.getParameter(k.UNPACK_IMAGE_HEIGHT),wn=k.getParameter(k.UNPACK_SKIP_PIXELS),As=k.getParameter(k.UNPACK_SKIP_ROWS),hn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,pe.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pe.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,St),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ot),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ht);let Rr=w.isDataArrayTexture||w.isData3DTexture,me=z.isDataArrayTexture||z.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let zn=Ct.get(w),Cr=Ct.get(z),mn=Ct.get(zn.__renderTarget),_i=Ct.get(Cr.__renderTarget);Pt.bindFramebuffer(k.READ_FRAMEBUFFER,mn.__webglFramebuffer),Pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,_i.__webglFramebuffer);for(let yi=0;yi<bt;yi++)Rr&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(w).__webglTexture,H,Ht+yi),w.isDepthTexture?(me&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(z).__webglTexture,H,de+yi),k.blitFramebuffer(St,Ot,lt,gt,Et,ne,lt,gt,k.DEPTH_BUFFER_BIT,k.NEAREST)):me?k.copyTexSubImage3D(Tt,H,Et,ne,de+yi,St,Ot,lt,gt):k.copyTexSubImage2D(Tt,H,Et,ne,de+yi,St,Ot,lt,gt);Pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else me?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(Tt,H,Et,ne,de,lt,gt,bt,rn,ie,pe.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Tt,H,Et,ne,de,lt,gt,bt,rn,pe.data):k.texSubImage3D(Tt,H,Et,ne,de,lt,gt,bt,rn,ie,pe):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,H,Et,ne,lt,gt,rn,ie,pe.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,H,Et,ne,pe.width,pe.height,rn,pe.data):k.texSubImage2D(k.TEXTURE_2D,H,Et,ne,lt,gt,rn,ie,pe);k.pixelStorei(k.UNPACK_ROW_LENGTH,Jn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,se),k.pixelStorei(k.UNPACK_SKIP_PIXELS,wn),k.pixelStorei(k.UNPACK_SKIP_ROWS,As),k.pixelStorei(k.UNPACK_SKIP_IMAGES,hn),H===0&&z.generateMipmaps&&k.generateMipmap(Tt),Pt.unbindTexture()},this.copyTextureToTexture3D=function(w,z,W=null,X=null,H=0){return w.isTexture!==!0&&(Fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,w=arguments[2],z=arguments[3],H=arguments[4]||0),Fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,z,W,X,H)},this.initRenderTarget=function(w){Ct.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),Pt.unbindTexture()},this.resetState=function(){R=0,T=0,C=null,Pt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var sr=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Di=class extends Li{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},la=new U,ca=new U,kd=new le,Ur=new cs,zo=new tr,Nl=new U,Hd=new U,kc=class extends Ve{constructor(t=new Re,e=new Di){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)la.fromBufferAttribute(e,s-1),ca.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=la.distanceTo(ca);t.setAttribute("lineDistance",new Ke(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,t.ray.intersectsSphere(zo)===!1)return;kd.copy(s).invert(),Ur.copy(t.ray).applyMatrix4(kd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),v=h.getX(x+1),_=ko(this,t,Ur,l,p,v);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=ko(this,t,Ur,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=ko(this,t,Ur,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=ko(this,t,Ur,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ko(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(la.fromBufferAttribute(o,s),ca.fromBufferAttribute(o,r),e.distanceSqToSegment(la,ca,Nl,Hd)>i)return;Nl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Nl);if(!(l<t.near||l>t.far))return{distance:l,point:Hd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Vd=new U,Gd=new U,Wr=class extends kc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Vd.fromBufferAttribute(e,s),Gd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Vd.distanceTo(Gd);t.setAttribute("lineDistance",new Ke(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var mv={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=wf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(i&&(r=vv(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)d=n[g],u=n[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Xr(r,o,e,a,l,f,0),o}};function wf(n,t,e,i,s){let r,o;if(s===Pv(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Wd(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Wd(r,n[r],n[r+1],o);return o&&_a(o,o.next)&&(Yr(o),o=o.next),o}function ds(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(_a(e,e.next)||ye(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Xr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&wv(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?xv(n,i,s,r):gv(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Yr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=_v(ds(n),t,e),Xr(n,t,e,i,s,r,2)):o===2&&yv(n,t,e,i,s,r):Xr(ds(n),t,e,i,s,r,1);break}}}function gv(n){let t=n.prev,e=n,i=n.next;if(ye(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Ws(s,a,r,l,o,c,g.x,g.y)&&ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function xv(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,x=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=Hc(f,g,t,e,i),v=Hc(x,m,t,e,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=p&&y&&y.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ws(a,h,l,d,c,u,_.x,_.y)&&ye(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ws(a,h,l,d,c,u,y.x,y.y)&&ye(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ws(a,h,l,d,c,u,_.x,_.y)&&ye(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ws(a,h,l,d,c,u,y.x,y.y)&&ye(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function _v(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!_a(s,r)&&Tf(s,i,i.next,r)&&qr(s,r)&&qr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Yr(i),Yr(i.next),i=n=r),i=i.next}while(i!==n);return ds(i)}function yv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Rv(o,a)){let l=Af(o,a);o=ds(o,o.next),l=ds(l,l.next),Xr(o,t,e,i,s,r,0),Xr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function vv(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=wf(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Av(c));for(s.sort(Mv),r=0;r<s.length;r++)e=bv(s[r],e);return e}function Mv(n,t){return n.x-t.x}function bv(n,t){let e=Sv(n,t);if(!e)return t;let i=Af(e,n);return ds(i,i.next),ds(e,e.next)}function Sv(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ws(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),qr(e,n)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Ev(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function Ev(n,t){return ye(n.prev,n,t.prev)<0&&ye(t.next,n,n.next)<0}function wv(n,t,e,i){let s=n;do s.z===0&&(s.z=Hc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Tv(s)}function Tv(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Hc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Av(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ws(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Rv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Cv(n,t)&&(qr(n,t)&&qr(t,n)&&Iv(n,t)&&(ye(n.prev,n,t.prev)||ye(n,t.prev,t))||_a(n,t)&&ye(n.prev,n,n.next)>0&&ye(t.prev,t,t.next)>0)}function ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function _a(n,t){return n.x===t.x&&n.y===t.y}function Tf(n,t,e,i){let s=Vo(ye(n,t,e)),r=Vo(ye(n,t,i)),o=Vo(ye(e,i,n)),a=Vo(ye(e,i,t));return!!(s!==r&&o!==a||s===0&&Ho(n,e,t)||r===0&&Ho(n,i,t)||o===0&&Ho(e,n,i)||a===0&&Ho(e,t,i))}function Ho(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Vo(n){return n>0?1:n<0?-1:0}function Cv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Tf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function qr(n,t){return ye(n.prev,n,n.next)<0?ye(n,t,n.next)>=0&&ye(n,n.prev,t)>=0:ye(n,t,n.prev)<0||ye(n,n.next,t)<0}function Iv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Af(n,t){let e=new Vc(n.i,n.x,n.y),i=new Vc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Wd(n,t,e,i){let s=new Vc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Yr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Pv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Wn=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Xd(t),qd(i,t);let o=t.length;e.forEach(Xd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,qd(i,e[l]);let a=mv.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Xd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function qd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ue=class extends Li{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=df,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Go(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Lv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var rr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gc=class extends rr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wu,endingEnd:Wu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xu:r=t,a=2*e-i;break;case qu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xu:o=t,l=2*i-e;break;case qu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+v*o[c+A]+_*o[l+A]+y*o[d+A];return r}},Wc=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Xc=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Go(e,this.TimeBufferType),this.values=Go(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Go(t.times,Array),values:Go(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $o:e=this.InterpolantFactoryMethodDiscrete;break;case Sc:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return Sc;case this.InterpolantFactoryMethodSmooth:return ll}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Lv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ll,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Sc;var fs=class extends Ln{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=$o;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends Ln{};qc.prototype.ValueTypeName="color";var Yc=class extends Ln{};Yc.prototype.ValueTypeName="number";var Zc=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ha=class extends Ln{InterpolantFactoryMethodLinear(t){return new Zc(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Ln{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=$o;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends Ln{};$c.prototype.ValueTypeName="vector";var Jc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Dv=new Jc,Kc=class{constructor(t){this.manager=t!==void 0?t:Dv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ua=class extends Zr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Fl=new le,Yd=new U,Zd=new U,da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Yd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yd),Zd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zd),e.updateMatrixWorld(),Fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $d=new le,Nr=new U,Ol=new U,jc=class extends da{constructor(){super(new De(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qt(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Nr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Nr),Ol.copy(i.position),Ol.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ol),i.updateMatrixWorld(),s.makeTranslation(-Nr.x,-Nr.y,-Nr.z),$d.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix($d)}},fa=class extends Zr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new jc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Qc=class extends da{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends Zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Qc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var fh="\\[\\]\\.:\\/",Uv=new RegExp("["+fh+"]","g"),ph="[^"+fh+"]",Nv="[^"+fh.replace("\\.","")+"]",Fv=/((?:WC+[\/:])*)/.source.replace("WC",ph),Ov=/(WCOD+)?/.source.replace("WCOD",Nv),Bv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),zv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),kv=new RegExp("^"+Fv+Ov+Bv+zv+"$"),Hv=["material","materials","bones","map"],th=class{constructor(t,e,i){let s=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Uv,"")}static parseTrackName(t){let e=kv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Hv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=th;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Eb=new Float32Array(1);var Jd=new le,ms=class{constructor(t,e,i=0,s=1/0){this.ray=new cs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jd),this}intersectObject(t,e=!0,i=[]){return eh(t,this,i,e),i.sort(Kd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)eh(t[s],this,i,e);return i.sort(Kd),i}};function Kd(n,t){return n.distance-t.distance}function eh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)eh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nh}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nh);var va=class extends sr{constructor(){super();let t=new hs;t.deleteAttribute("uv");let e=new Ue({side:He}),i=new Ue,s=new fa(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Jt(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Jt(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Jt(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Jt(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Jt(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new Jt(t,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let u=new Jt(t,cr(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let f=new Jt(t,cr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new Jt(t,cr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Jt(t,cr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new Jt(t,cr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Jt(t,cr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function cr(n){let t=new li;return t.color.setScalar(n),t}var mh=.001,Ui=(n,t)=>{let e=n.length||64;for(;e<t;)e*=2;let i=new n.constructor(e);return i.set(n),i},Ni=class{constructor(t=256){this.P=new Float32Array(t*3),this.N=new Float32Array(t*3),this.I=new Uint32Array(t*2),this.E=new Float32Array(t*3),this.nv=0,this.ni=0,this.ne=0,this.ranges=[],this.eranges=[]}reset(){return this.nv=this.ni=this.ne=0,this.ranges=[],this.eranges=[],this}get vcount(){return this.nv}begin(){return[this.ni,this.ne]}end(t,e){this.ni>t[0]&&this.ranges.push([t[0],this.ni,e]),this.ne>t[1]&&this.eranges.push([t[1]/3,this.ne/3,e])}vert(t,e){let i=this.nv*3;return i+3>this.P.length&&(this.P=Ui(this.P,i+3),this.N=Ui(this.N,i+3)),this.P[i]=t[0],this.P[i+1]=t[1],this.P[i+2]=t[2],this.N[i]=e[0],this.N[i+1]=e[1],this.N[i+2]=e[2],this.nv++}index(t,e,i){this.ni+3>this.I.length&&(this.I=Ui(this.I,this.ni+3)),this.I[this.ni++]=t,this.I[this.ni++]=e,this.I[this.ni++]=i}quad(t,e,i,s,r){let o=this.vert(t,r);this.vert(e,r),this.vert(i,r),this.vert(s,r),this.index(o,o+1,o+2),this.index(o,o+2,o+3)}tri(t,e,i,s){let r=this.vert(t,s);this.vert(e,s),this.vert(i,s),this.index(r,r+1,r+2)}line(t,e){let i=this.ne;i+6>this.E.length&&(this.E=Ui(this.E,i+6)),this.E[i]=t[0],this.E[i+1]=t[1],this.E[i+2]=t[2],this.E[i+3]=e[0],this.E[i+4]=e[1],this.E[i+5]=e[2],this.ne+=6}append(t,e,i,s,r){var p;let o=this.nv,a=this.ni,l=this.ne,c=t.nv*3;(o+t.nv)*3>this.P.length&&(this.P=Ui(this.P,(o+t.nv)*3),this.N=Ui(this.N,(o+t.nv)*3)),a+t.ni>this.I.length&&(this.I=Ui(this.I,a+t.ni)),l+t.ne>this.E.length&&(this.E=Ui(this.E,l+t.ne));let h=this.P,d=t.P,u=o*3;for(let v=0;v<c;v+=3)h[u++]=d[v]+e,h[u++]=d[v+1]+i,h[u++]=d[v+2]+s;this.N.set(t.N.subarray(0,c),o*3);let f=this.I,g=t.I;for(let v=0,_=a;v<t.ni;v++)f[_++]=g[v]+o;let x=this.E,m=t.E;u=l;for(let v=0;v<t.ne;v+=3)x[u++]=m[v]+e,x[u++]=m[v+1]+i,x[u++]=m[v+2]+s;this.nv+=t.nv,this.ni+=t.ni,this.ne+=t.ne;for(let v of t.ranges)this.ranges.push([v[0]+a,v[1]+a,r,((p=v[2])==null?void 0:p.op)||null]);for(let v of t.eranges)this.eranges.push([v[0]+l/3,v[1]+l/3,r])}refine(t,e){e.reset();let i=this.P,s=this.N,r=this.I,o=t*t,a=(d,u)=>(d[0]-u[0])**2+(d[2]-u[2])**2,l=(d,u)=>[(d[0]+u[0])/2,(d[1]+u[1])/2,(d[2]+u[2])/2],c=(d,u,f,g,x)=>{let m=a(d,u)>o,p=a(u,f)>o,v=a(f,d)>o;if(x>9||!(m||p||v)){e.tri(d,u,f,g);return}if(x++,m&&p&&v){let _=l(d,u),y=l(u,f),A=l(f,d);c(d,_,A,g,x),c(_,u,y,g,x),c(A,y,f,g,x),c(_,y,A,g,x);return}if(m&&p){let _=l(d,u),y=l(u,f);c(_,u,y,g,x),c(d,_,y,g,x),c(d,y,f,g,x);return}if(p&&v){c(u,f,d,g,x-1);return}if(v&&m){c(f,d,u,g,x-1);return}if(m){let _=l(d,u);c(d,_,f,g,x),c(_,u,f,g,x);return}p?c(u,f,d,g,x-1):c(f,d,u,g,x-1)},h=d=>[i[d*3],i[d*3+1],i[d*3+2]];for(let d of this.ranges){let u=e.begin();for(let f=d[0];f<d[1];f+=3){let g=r[f];c(h(g),h(r[f+1]),h(r[f+2]),[s[g*3],s[g*3+1],s[g*3+2]],0)}e.end(u,d[2])}for(let d of this.eranges){let u=e.begin(),f=this.E;for(let g=d[0]*3;g<d[1]*3;g+=6){let x=[f[g],f[g+1],f[g+2]],m=[f[g+3],f[g+4],f[g+5]],p=Math.max(1,Math.ceil(Math.hypot(m[0]-x[0],m[2]-x[2])/t)),v=x;for(let _=1;_<=p;_++){let y=_/p,A=_===p?m:[x[0]+(m[0]-x[0])*y,x[1]+(m[1]-x[1])*y,x[2]+(m[2]-x[2])*y];e.line(v,A),v=A}}e.end(u,d[2])}return e}lift(t){let e=this.P,i=this.E;for(let s=0;s<this.nv*3;s+=3)e[s+1]+=t(e[s],e[s+2]);for(let s=0;s<this.ne;s+=3)i[s+1]+=t(i[s],i[s+2])}expandBox(t){let e=this.P;for(let i=0;i<this.nv*3;i+=3){let s=e[i],r=e[i+1],o=e[i+2];s<t.min.x&&(t.min.x=s),s>t.max.x&&(t.max.x=s),r<t.min.y&&(t.min.y=r),r>t.max.y&&(t.max.y=r),o<t.min.z&&(t.min.z=o),o>t.max.z&&(t.max.z=o)}return t}toGeometry(){if(!this.ni)return null;let t=new Re;t.setAttribute("position",new ve(this.P.slice(0,this.nv*3),3)),t.setAttribute("normal",new ve(this.N.slice(0,this.nv*3),3));let e=this.I.subarray(0,this.ni);return t.setIndex(new ve(this.nv>65535?e.slice():new Uint16Array(e),1)),t.computeBoundingSphere(),t.computeBoundingBox(),this.P=this.N=this.I=null,t}},Zt=(n,t,e)=>[n*mh,e*mh,-t*mh];function Rf(n,t,e,i,s=!0){let r=t.map(([a,l])=>Zt(a,l,e)),o=t.map(([a,l])=>Zt(a,l,i));for(let a=0;a<4;a++){let l=(a+1)%4,[c,h]=t[a],[d,u]=t[l],f=Math.hypot(d-c,u-h)||1,g=[(u-h)/f,0,(d-c)/f];n.quad(r[a],r[l],o[l],o[a],g)}if(n.quad(o[0],o[1],o[2],o[3],[0,1,0]),n.quad(r[3],r[2],r[1],r[0],[0,-1,0]),s)for(let a=0;a<4;a++){let l=(a+1)%4;n.line(r[a],r[l]),n.line(o[a],o[l]),n.line(r[a],o[a])}}function Cf(n,t,e,i,s,r,o,a=!0){e-t<1e-6||s-i<1e-6||o-r<1e-6||Rf(n,[[t,i],[e,i],[e,s],[t,s]],r,o,a)}function Ge(n,t,e,i,s,r,o=0,a=null,l=0,c=!0){let h=e[0]-t[0],d=e[1]-t[1],u=Math.hypot(h,d);if(u<1e-6||(a===null&&(a=u),a-o<1e-6||r-s<1e-6))return;let f=h/u,g=d/u,x=-g,m=f,p=(y,A)=>[t[0]+f*y+x*A,t[1]+g*y+m*A],v=l-i/2,_=l+i/2;Rf(n,[p(o,v),p(a,v),p(a,_),p(o,_)],s,r,c)}function If(n,t,e,i,s,r,o=!0,a=!0){let l=e[0]-t[0],c=e[1]-t[1],h=Math.hypot(l,c);if(h<1e-6||i.length<3||Math.abs(r)<1e-6)return;let d=l/h,u=c/h,f=-u,g=d,x=(T,C,b)=>Zt(t[0]+d*T+f*C,t[1]+u*T+g*C,b),m=i.map(T=>new qt(T[0],T[1]));Wn.isClockWise(m)&&(m=m.reverse());let p=s,v=s+r,_=Math.sign(r),y=[f*_,0,-g*_],A=[-y[0],0,-y[2]],R=Wn.triangulateShape(m,[]);for(let[T,C,b]of R){let S=m[T],L=m[C],M=m[b];_>0?(n.tri(x(M.x,v,M.y),x(L.x,v,L.y),x(S.x,v,S.y),y),a&&n.tri(x(S.x,p,S.y),x(L.x,p,L.y),x(M.x,p,M.y),A)):(n.tri(x(S.x,v,S.y),x(L.x,v,L.y),x(M.x,v,M.y),y),a&&n.tri(x(M.x,p,M.y),x(L.x,p,L.y),x(S.x,p,S.y),A))}for(let T=0;T<m.length;T++){let C=m[T],b=m[(T+1)%m.length],S=b.x-C.x,L=b.y-C.y,M=Math.hypot(S,L)||1,I=L/M,D=-S/M,O=[d*I,D,-u*I];_>0?n.quad(x(C.x,v,C.y),x(b.x,v,b.y),x(b.x,p,b.y),x(C.x,p,C.y),O):n.quad(x(C.x,p,C.y),x(b.x,p,b.y),x(b.x,v,b.y),x(C.x,v,C.y),O),o&&n.line(x(C.x,v,C.y),x(b.x,v,b.y))}}function Pf(n,t,e,i){let s=12345,r=()=>(s=(s*1103515245+12345)%2147483648,s/2147483648),o=[t,...e||[]],a=(m,p)=>{let v=!1;for(let _ of o)for(let y=0,A=_.length-1;y<_.length;A=y++){let[R,T]=_[y],[C,b]=_[A];T>p!=b>p&&m<(C-R)*(p-T)/(b-T)+R&&(v=!v)}return v},l=(m,p)=>{let v=16+r()*14,_=v*(.7+r()*.5),y=.7+r()*.3,A=r()*6.283,R=Math.cos(A),T=Math.sin(A),C=(M,I,D)=>{let O=Math.cos(M*1.0472)*v*I,N=Math.sin(M*1.0472)*v*I*y;return[Zt(m+O*R-N*T,p+O*T+N*R,i+D),[(O*R-N*T)/v,.35+D/_,-(O*T+N*R)/v]]},b=[Zt(m,p,i+_),[0,1,0]],S=M=>{let I=Math.hypot(...M);return M.map(D=>D/I)},L=(...M)=>{let I=M.map(([D,O])=>n.vert(D,S(O)));n.index(I[0],I[1],I[2])};for(let M=0;M<6;M++){let I=C(M,1,0),D=C(M+1,1,0),O=C(M,.75,_*.66),N=C(M+1,.75,_*.66);L(I,D,N),L(I,N,O),L(O,N,b)}},c=t.map(m=>m[0]),h=t.map(m=>m[1]),d=Math.min(...c),u=Math.max(...c),f=Math.min(...h),g=Math.max(...h),x=Math.min(900,Math.round((u-d)*(g-f)/1e6*3));for(let m=0;m<x;m++){let p=d+r()*(u-d),v=f+r()*(g-f);a(p,v)&&l(p,v)}for(let m of o)for(let p=0;p<m.length;p++){let v=m[p],_=m[(p+1)%m.length],y=Math.hypot(_[0]-v[0],_[1]-v[1]);for(let A=r()*400;A<y;A+=200+r()*400){let R=40+r()*160,T=-(_[1]-v[1])/y*R,C=(_[0]-v[0])/y*R,b=v[0]+(_[0]-v[0])*A/y,S=v[1]+(_[1]-v[1])*A/y;a(b+T,S+C)?l(b+T,S+C):a(b-T,S-C)&&l(b-T,S-C)}}}function Lf(n,t,e,i,s,r=!0){if(t.length<3||s-i<1e-6)return;let o=t.map(d=>new qt(d[0],d[1]));Wn.isClockWise(o)&&(o=o.reverse());let a=(e||[]).filter(d=>d.length>=3).map(d=>{let u=d.map(f=>new qt(f[0],f[1]));return Wn.isClockWise(u)||(u=u.reverse()),u}),l=Wn.triangulateShape(o,a),c=o.concat(...a);for(let[d,u,f]of l){let g=c[d],x=c[u],m=c[f];n.tri(Zt(g.x,g.y,s),Zt(x.x,x.y,s),Zt(m.x,m.y,s),[0,1,0]),n.tri(Zt(m.x,m.y,i),Zt(x.x,x.y,i),Zt(g.x,g.y,i),[0,-1,0])}let h=d=>{for(let u=0;u<d.length;u++){let f=d[u],g=d[(u+1)%d.length],x=Math.hypot(g.x-f.x,g.y-f.y)||1,m=[(g.y-f.y)/x,0,(g.x-f.x)/x];if(n.quad(Zt(f.x,f.y,i),Zt(g.x,g.y,i),Zt(g.x,g.y,s),Zt(f.x,f.y,s),m),r){n.line(Zt(f.x,f.y,i),Zt(g.x,g.y,i)),n.line(Zt(f.x,f.y,s),Zt(g.x,g.y,s));let p=d[(u-1+d.length)%d.length],v=Math.atan2(f.y-p.y,f.x-p.x),_=Math.atan2(g.y-f.y,g.x-f.x),y=Math.abs(_-v);y>Math.PI&&(y=2*Math.PI-y),y>.35&&n.line(Zt(f.x,f.y,i),Zt(f.x,f.y,s))}}};h(o);for(let d of a)h(d)}function Df(n,t,e,i,s,r,o=20,a=!0,l=i){let c=[],h=[],d=Math.hypot(r-s,i-l)||1,u=(r-s)/d,f=(i-l)/d;for(let g=0;g<o;g++){let x=g/o*Math.PI*2,m=Math.cos(x),p=Math.sin(x);c.push([t+i*m,e+i*p]),h.push([t+l*m,e+l*p])}for(let g=0;g<o;g++){let x=c[g],m=c[(g+1)%o],p=h[g],v=h[(g+1)%o],_=(g+.5)/o*Math.PI*2,y=[Math.cos(_)*u,f,-Math.sin(_)*u];n.quad(Zt(x[0],x[1],s),Zt(m[0],m[1],s),Zt(v[0],v[1],r),Zt(p[0],p[1],r),y),n.tri(Zt(t,e,r),Zt(p[0],p[1],r),Zt(v[0],v[1],r),[0,1,0]),n.tri(Zt(t,e,s),Zt(m[0],m[1],s),Zt(x[0],x[1],s),[0,-1,0]),a&&(n.line(Zt(p[0],p[1],r),Zt(v[0],v[1],r)),n.line(Zt(x[0],x[1],s),Zt(m[0],m[1],s)))}}function Uf(n,t,e,i){let[s,r]=t.p,o=t.t||t.w||200,[a,l]=t.z,c=Math.hypot(r[0]-s[0],r[1]-s[1]),h=n.wall,d=(t.open||[]).slice().sort((g,x)=>g.o-x.o),u=0,f=h.begin();for(let g of d){let x=Math.max(0,g.o),m=Math.min(c,g.o+g.w),p=Math.max(0,g.s||0),v=Math.min(l-a,(g.s||0)+g.h);x>u&&Ge(h,s,r,o,a,l,u,x),p>0&&Ge(h,s,r,o,a,a+p,x,m),v<l-a&&Ge(h,s,r,o,a+v,l,x,m),u=Math.max(u,m)}u<c&&Ge(h,s,r,o,a,l,u,c),h.end(f,i);for(let g of d){let x=e[g.type]||{kind:"window"},m=x.kind||"window",p=x.style||"",v=Math.max(0,g.o),_=Math.min(c,g.o+g.w),y=a+(g.s||0),A=Math.min(l,y+g.h),R={...i,op:{type:g.type||"",note:x.note||"",kind:m,w:Math.round(g.w),h:Math.round(g.h)}},T=60,C=0,b=n.frame,S=b.begin();Ge(b,s,r,90,A-T,A,v,_,C,!0),Ge(b,s,r,90,y,A,v,v+T,C,!0),Ge(b,s,r,90,y,A,_-T,_,C,!0),m!=="door"&&Ge(b,s,r,90,y,y+T,v,_,C,!0),b.end(S,R);let L=v+T,M=_-T,I=m==="door"?y:y+T,D=A-T;if(!(M<=L||D<=I))if(m==="window"){let O=n.glass,N=O.begin();if(Ge(O,s,r,24,I,D,L,M,C,!1),O.end(N,R),g.w>1500){let V=(v+_)/2,F=b.begin();Ge(b,s,r,70,I,D,V-30,V+30,C,!0),b.end(F,R)}}else if(m==="louver"){let O=n.louver,N=O.begin(),V=Math.max(2,Math.round((D-I)/120));for(let F=0;F<V;F++){let q=I+(F+.5)*(D-I)/V;Ge(O,s,r,70,q-25,q+25,L,M,C,!1)}Ge(O,s,r,20,I,D,L,M,C-40,!1),O.end(N,R)}else{let O=p.includes("roll")||p.includes("shutter")||g.w>=2800,N=p.includes("glass"),V=O?n.rollup:N?n.glass:n.door,F=V.begin();if(Ge(V,s,r,50,I,D,L,M,C,!0),O){let q=Math.max(4,Math.round((D-I)/300));for(let $=1;$<q;$++){let it=I+$*(D-I)/q;V.line(...hr(s,r,L,M,C-26,it)),V.line(...hr(s,r,L,M,C+26,it))}}else if(g.w>1300){let q=(L+M)/2,$=hr(s,r,q,q,C-26,I),it=hr(s,r,q,q,C-26,D);V.line($[0],it[0]);let tt=hr(s,r,q,q,C+26,I),At=hr(s,r,q,q,C+26,D);V.line(tt[0],At[0])}V.end(F,R)}}}function hr(n,t,e,i,s,r){let o=t[0]-n[0],a=t[1]-n[1],l=Math.hypot(o,a)||1,c=o/l,h=a/l,d=-h,u=c;return[Zt(n[0]+c*e+d*s,n[1]+h*e+u*s,r),Zt(n[0]+c*i+d*s,n[1]+h*i+u*s,r)]}var Nf=new Set(["tcover","col","stair","ramp","rail","blind","light","lamp","post","fence","gate","rod","cam","hyd","sign","tsign","frame","glass","door","louver","rollup","cont","tank","equip","roof","canopy","cladding","kerb"]),Ff=new Set(["tcover","blind","gbeam","beam","col","ramp","stair","kerb","rwall","wall","roof","cladding"]),Jr=new Set(["trench","drain","pit","ffc"]),Ea=new Set(["road","yard","gravel","green","paving","parking","marking"]),Vv=new Set([...Ea,"light","lamp","post","fence","gate","rod","cam","hyd","sign","tsign","frame","glass","door","louver","rollup","cont","rail"]),ba=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length];t+=i[0]*s[1]-s[0]*i[1]}return t},gh=n=>ba(n)<0?n.slice().reverse():n;function yh(n,t,e){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let o=n[s],a=n[r];o[1]>e!=a[1]>e&&t<(a[0]-o[0])*(e-o[1])/(a[1]-o[1])+o[0]&&(i=!i)}return i}var Fi=(n,t,e)=>t>=n.bb[0]&&t<=n.bb[2]&&e>=n.bb[1]&&e<=n.bb[3]&&yh(n.pts,t,e)&&!(n.holes&&n.holes.some(i=>yh(i,t,e)));function xh(n,t,e,i,s=0,r=null){let o=t[0]-n[0],a=t[1]-n[1],l=Math.hypot(o,a)||1,c=o/l,h=a/l;r===null&&(r=l);let d=(u,f)=>[n[0]+c*u-h*f,n[1]+h*u+c*f];return[d(s,e),d(r,e),d(r,i),d(s,i)]}function Gv(n){var t;if(n.k==="box")return[{pts:[[n.x[0],n.y[0]],[n.x[1],n.y[0]],[n.x[1],n.y[1]],[n.x[0],n.y[1]]],z:n.z}];if(n.k==="bar"||n.k==="wall"){let e=(n.w||n.t||200)/2;return[{pts:xh(n.p[0],n.p[1],-e,e),z:n.z}]}if(n.k==="pline"){let e=[];for(let i=0;i+1<n.p.length;i++)e.push({pts:xh(n.p[i],n.p[i+1],-n.w/2,n.w/2),z:n.z});return e}if(n.k==="poly")return[{pts:n.pts,holes:(t=n.holes)==null?void 0:t.filter(e=>e.length>2),z:n.z}];if(n.k==="cyl"){let e=[];for(let i=0;i<16;i++){let s=i/8*Math.PI;e.push([n.x+n.r*Math.cos(s),n.y+n.r*Math.sin(s)])}return[{pts:e,z:n.z}]}if(n.k==="vpanel"){let e=n.prof.map(s=>s[0]),i=n.prof.map(s=>s[1]);return[{pts:xh(n.p[0],n.p[1],Math.min(n.off||0,(n.off||0)+n.t),Math.max(n.off||0,(n.off||0)+n.t),Math.min(...e),Math.max(...e)),z:[Math.min(...i),Math.max(...i)],th:vh(n.prof,e),prof:n.prof}]}return[]}function vh(n,t){let e=(Math.min(...t)+Math.max(...t))/2+.5,i=[];for(let s=0;s<n.length;s++){let r=n[s],o=n[(s+1)%n.length];r[0]>e!=o[0]>e&&i.push(r[1]+(o[1]-r[1])*(e-r[0])/(o[0]-r[0]))}return i.length>1?Math.max(...i)-Math.min(...i):1/0}function _h(n,t){let e=-1/0;for(let i=0;i<n.length;i++){let s=n[i],r=n[(i+1)%n.length];s[0]>t!=r[0]>t&&(e=Math.max(e,s[1]+(r[1]-s[1])*(t-s[0])/(r[0]-s[0])))}return e}function Wv(n,t){let e=n.map(l=>l[0]),i=Math.min(...e)+1,s=Math.max(...e)-1,r=_h(n,i),o=_h(n,s);if(!(s>i)||r<t==o<t)return null;let a=o<t;for(let l=0;l<24;l++){let c=(i+s)/2;_h(n,c)<t===a?s=c:i=c}return{f:((i+s)/2-Math.min(...e))/(Math.max(...e)-Math.min(...e)),down:a,low:Math.min(r,o)}}var Sa=class{constructor(){this.list=[]}add(t,e,i,s,r,o){var a,l;if(!(Vv.has(e)||!t.z&&t.k!=="vpanel"))for(let c of Gv(t)){let h=qv(gh(c.pts.map(b=>[b[0]+s,b[1]+r])));if(h.length<3)continue;let d=[1/0,1/0,-1/0,-1/0];for(let b of h)d[0]=Math.min(d[0],b[0]),d[1]=Math.min(d[1],b[1]),d[2]=Math.max(d[2],b[0]),d[3]=Math.max(d[3],b[1]);let u=o?o((d[0]+d[2])/2,(d[1]+d[3])/2):0,f=c.z[0]+u,g=c.z[1]+u,x=f>-60;if(x&&!(t.hole===!1&&Jr.has(e)))continue;let m={id:i,cat:e,pts:h,holes:(a=c.holes)!=null&&a.length?c.holes.map(b=>b.map(S=>[S[0]+s,S[1]+r])):null,za:f,zb:g,th:(l=c.th)!=null?l:g-f,bb:d,force:t.hole,top:x,n:t.n||""},p=c.prof&&Jr.has(e)&&!Ff.has(e)&&g>=-120&&m.th<=1e3&&t.prof[0].length===2&&h.length===4?Wv(c.prof,-60-u):null;if(!p||p.low+u>=-120){this.list.push(m);continue}let v=c.pts.map(b=>[b[0]+s,b[1]+r]),_=(b,S)=>[v[b][0]+(v[S][0]-v[b][0])*p.f,v[b][1]+(v[S][1]-v[b][1])*p.f],y=_(0,1),A=_(3,2),R=(b,S)=>{let L=gh(b),M=[1/0,1/0,-1/0,-1/0];for(let I of L)M[0]=Math.min(M[0],I[0]),M[1]=Math.min(M[1],I[1]),M[2]=Math.max(M[2],I[0]),M[3]=Math.max(M[3],I[1]);this.list.push({...m,pts:L,bb:M,...S})},T=[v[0],y,A,v[3]],C=[y,v[1],v[2],A];R(p.down?C:T,{zb:p.low+u}),R(p.down?T:C,{})}}near(t,e){return this.grid.get(Math.floor(t/4e3)*1e5+Math.floor(e/4e3))||[]}cand(t,e,i){let s=t[0]-e,r=t[1]-e,o=t[2]+e,a=t[3]+e,l=[],c=Math.floor(s/4e3),h=Math.floor(o/4e3),d=Math.floor(r/4e3),u=Math.floor(a/4e3),f=c===h&&d===u;this.tick=(this.tick||0)+1;for(let g=c;g<=h;g++)for(let x=d;x<=u;x++){let m=this.grid.get(g*1e5+x);if(m)for(let p of m){if(!f){if(p.tick===this.tick)continue;p.tick=this.tick}p.bb[0]<=o&&p.bb[2]>=s&&p.bb[1]<=a&&p.bb[3]>=r&&i(p)&&l.push(p)}}return l}hit(t,e,i){for(let s of this.near(t,e))if(i(s)&&Fi(s,t,e))return s;return null}run(){let t=this.list,e=[];if(this.grid=new Map,!t.length)return e;for(let o of t)for(let a=Math.floor(o.bb[0]/4e3);a<=Math.floor(o.bb[2]/4e3);a++)for(let l=Math.floor(o.bb[1]/4e3);l<=Math.floor(o.bb[3]/4e3);l++){let c=a*1e5+l,h=this.grid.get(c);h||this.grid.set(c,h=[]),h.push(o)}let i=o=>!o.top&&o.zb>=-350&&!Nf.has(o.cat)&&o.zb-o.za>=100,s=t.filter(o=>o.zb<-120&&o.th<=1e3&&!Ff.has(o.cat)&&Math.min(o.bb[2]-o.bb[0],o.bb[3]-o.bb[1])>=200&&o.force!==!1);s=s.flatMap(o=>o.force===!0||!Jr.has(o.cat)?[o]:this.split(o));let r=new Set;for(let o of s)this.edges(o,i);for(let o of s)(o.force===!0||o.cover>=.45&&!this.buried(o))&&r.add(o);for(let o=0;o<12;o++){let a=s.filter(l=>!r.has(l)&&Jr.has(l.cat)&&!this.buried(l)&&this.follows(l,r));if(!a.length)break;for(let l of a)r.add(l)}for(let o of r){let a=o.edge.map(c=>c.cov?c.off:this.neighbor(o,c,r)?-200:0),l=Bf(o.pts,a);l&&(o.force===!0||!this.filled(o,l,i))&&e.push({id:o.id,pts:l})}for(let o of t)if(!(!o.holes||o.force===!1||o.zb<-350||o.cat==="tcover"))for(let a of o.holes){let l=gh(a),c=[l.reduce((h,d)=>h+d[0],0)/l.length,l.reduce((h,d)=>h+d[1],0)/l.length];if(o.force===!0||Jr.has(o.cat)&&o.za<=-500||this.hit(...c,h=>h!==o&&h.zb<o.za+200&&h.zb<-120)){let h=Bf(l,l.map(()=>-50));h&&e.push({id:o.id,pts:h})}}for(let o of s)!r.has(o)&&!this.buried(o)&&this.shafts(o,i,e);return e}follows(t,e){let i=0,s=0,r=!1;for(let o of t.edge)s+=o.len,o.cov?i+=o.len:this.neighbor(t,o,e)&&(i+=o.len,r=!0);return r&&i>=s*.5}neighbor(t,e,i){return e.outer.some(([s,r])=>this.hit(s,r,o=>o!==t&&i.has(o)&&Math.abs(o.zb-t.zb)<700))}rises(t,e,i,s){return t.za<=e.zb+400||!!this.hit(i,s,r=>r!==e&&r!==t&&r.za<=e.zb+400&&r.zb>=t.za-50&&!Nf.has(r.cat))}filled(t,e,i){let s=[1/0,1/0,-1/0,-1/0];for(let l of e)s[0]=Math.min(s[0],l[0]),s[1]=Math.min(s[1],l[1]),s[2]=Math.max(s[2],l[0]),s[3]=Math.max(s[3],l[1]);let r=this.cand(s,0,l=>l!==t&&i(l)&&l.zb>t.zb+150),o=0,a=0;for(let l of[6,24]){o=a=0;for(let c=0;c<l;c++)for(let h=0;h<l;h++){let d=s[0]+(s[2]-s[0])*(c+.5)/l,u=s[1]+(s[3]-s[1])*(h+.5)/l;yh(e,d,u)&&(o++,r.some(f=>Fi(f,d,u))&&a++)}if(o>=12)break}return!o||a/o>.6}split(t,e=!1){var v;let i=this.cand(t.bb,0,_=>_!==t&&_.id!==t.id&&_.za>t.zb+100&&(_.zb<-60||_.force===!1)&&_.th<700);if(!i.length)return t.bur=!1,[t];let[s,r,o,a]=t.bb,l=o-s>=a-r!==e?0:1,c=t.bb[l],h=t.bb[l+2],d=t.bb[1-l],u=t.bb[3-l],f=Math.min(60,Math.max(8,Math.ceil((h-c)/250))),g=_=>{let y=0,A=0;for(let R of[.2,.35,.5,.65,.8]){let T=d+(u-d)*R,C=l?T:_,b=l?_:T;Fi(t,C,b)&&(y++,i.some(S=>Fi(S,C,b))&&A++)}return y?A/y>.6:null},x=[],m=[];for(let _=0;_<f;_++){let y=c+(h-c)*(_+.5)/f,A=g(y);A!==null&&x.push([y,A])}if(!x.some(_=>_[1])||x.every(_=>_[1]))return!e&&i.some(_=>_.top)?this.split(t,!0):(t.bur=x.length>0&&x[0][1],[t]);let p=c;for(let _=1;_<=x.length;_++){if(_<x.length&&x[_][1]===x[_-1][1])continue;let y=h;if(_<x.length){let T=x[_-1][0],C=x[_][0];for(;C-T>5;){let b=(T+C)/2;((v=g(b))!=null?v:x[_][1])===x[_][1]?C=b:T=b}y=(T+C)/2}let A=Of(Of(t.pts,l,p,1),l,y,-1),R=t.bb.slice();R[l]=p,R[l+2]=y,y-p>60&&A.length>2&&m.push({...t,pts:A,bb:R,bur:x[_-1][1]}),p=y}for(let _ of m)for(let y=Math.floor(_.bb[0]/4e3);y<=Math.floor(_.bb[2]/4e3);y++)for(let A=Math.floor(_.bb[1]/4e3);A<=Math.floor(_.bb[3]/4e3);A++){let R=this.grid.get(y*1e5+A);if(R){let T=R.indexOf(t);T>=0&&R.splice(T,1),R.push(_)}}return m}buried(t){if(t.bur!==void 0)return t.bur;let e=this.cand(t.bb,0,c=>c!==t&&c.za>t.zb+100&&(c.zb<-60||c.force===!1)&&c.zb-c.za<700);if(!e.length)return t.bur=!1;let i=0,s=0,[r,o,a,l]=t.bb;for(let c=0;c<7;c++)for(let h=0;h<7;h++){let d=r+(a-r)*(c+.5)/7,u=o+(l-o)*(h+.5)/7;Fi(t,d,u)&&(i++,e.some(f=>Fi(f,d,u))&&s++)}return t.bur=i>0&&s/i>.6}edges(t,e){let i=t.pts,s=i.length,r=0,o=0;t.edge=[];let a=this.cand(t.bb,100,l=>l!==t&&e(l)&&l.zb>t.zb+150);for(let l=0;l<s;l++){let c=i[l],h=i[(l+1)%s],d=h[0]-c[0],u=h[1]-c[1],f=Math.hypot(d,u);if(f<1){t.edge.push({len:0,cov:!1,off:0,outer:[]});continue}let g=-u/f,x=d/f,m=Math.min(24,Math.max(1,Math.round(f/700))),p=[],v=[],_=Math.min(700,.35*Xv(i,l,(c[0]+h[0])/2,(c[1]+h[1])/2,g,x)),y=Math.min(c[0],h[0])-60+Math.min(0,g*_),A=Math.max(c[0],h[0])+60+Math.max(0,g*_),R=Math.min(c[1],h[1])-60+Math.min(0,x*_),T=Math.max(c[1],h[1])+60+Math.max(0,x*_),C=a.filter(b=>b.bb[0]<=A&&b.bb[2]>=y&&b.bb[1]<=T&&b.bb[3]>=R);for(let b=0;b<m;b++){let S=(b+.5)/m,L=c[0]+d*S,M=c[1]+u*S,I=null,D=null;if(C.length)for(let O=-60;O<=_;O+=40){let N=L+g*O,V=M+x*O,F=C.find(q=>Fi(q,N,V));if(F&&this.rises(F,t,N,V))I===null&&(I=O),D=O;else if(I!==null)break}I!==null?p.push(I+Math.max(10,Math.min((D-I)/2,80))):v.push([L-g*100,M-x*100],[L-g*250,M-x*250])}o+=f,r+=f*p.length/m,p.sort((b,S)=>b-S),t.edge.push({len:f,cov:p.length>=m*.5,off:p.length?p[p.length>>1]:0,outer:v})}t.cover=o?r/o:0}shafts(t,e,i){let[s,r,o,a]=t.bb,l=o-s,c=a-r;if(l>4e4||c>4e4)return;let h=new Set;for(let _=s;_<=o+3999;_+=4e3)for(let y=r;y<=a+3999;y+=4e3)for(let A of this.near(Math.min(_,o),Math.min(y,a)))A!==t&&e(A)&&A.zb>t.zb+150&&this.rises(A,t,(A.bb[0]+A.bb[2])/2,(A.bb[1]+A.bb[3])/2)&&h.add(A);if(h.size<3&&![...h].some(_=>_.holes))return;let d=Math.max(50,Math.max(l,c)/300),u=Math.ceil(l/d)+2,f=Math.ceil(c/d)+2,g=new Uint8Array(u*f);for(let _ of h)for(let y=Math.max(0,Math.floor((_.bb[1]-r)/d));y<=Math.min(f-1,Math.ceil((_.bb[3]-r)/d)+1);y++)for(let A=Math.max(0,Math.floor((_.bb[0]-s)/d));A<=Math.min(u-1,Math.ceil((_.bb[2]-s)/d)+1);A++)Fi(_,s+(A-.5)*d,r+(y-.5)*d)&&(g[y*u+A]=1);let x=[],m=(_,y)=>{_>=0&&y>=0&&_<u&&y<f&&!g[y*u+_]&&(g[y*u+_]=2,x.push(_,y))};for(let _=0;_<u;_++)m(_,0),m(_,f-1);for(let _=0;_<f;_++)m(0,_),m(u-1,_);for(;x.length;){let _=x.pop(),y=x.pop();m(y+1,_),m(y-1,_),m(y,_+1),m(y,_-1)}let p=new Map,v=_=>{_.i1-_.i0>=3&&i.push({id:t.id,pts:[[_.i0-1.6,_.j0-1.6],[_.i1+.6,_.j0-1.6],[_.i1+.6,_.j1+.6],[_.i0-1.6,_.j1+.6]].map(([y,A])=>[s+y*d,r+A*d])})};for(let _=0;_<=f;_++){let y=new Set;if(_<f)for(let A=0;A<u;A++){if(g[_*u+A])continue;let R=A;for(;R<u&&!g[_*u+R];)R++;let T=A+","+R;y.add(T);let C=p.get(T);C?C.j1=_+1:p.set(T,{i0:A,i1:R,j0:_,j1:_+1}),A=R}for(let[A,R]of p)y.has(A)||(v(R),p.delete(A))}}};function Xv(n,t,e,i,s,r){let o=1/0;for(let a=0;a<n.length;a++){if(a===t)continue;let l=n[a],c=n[(a+1)%n.length],h=c[0]-l[0],d=c[1]-l[1],u=s*d-r*h;if(Math.abs(u)<1e-9)continue;let f=((l[0]-e)*d-(l[1]-i)*h)/u,g=((l[0]-e)*r-(l[1]-i)*s)/u;f>1&&g>=0&&g<=1&&(o=Math.min(o,f))}return o}function Of(n,t,e,i){let s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],l=(o[t]-e)*i,c=(a[t]-e)*i;if(l>=0&&s.push(o),l>=0!=c>=0){let h=l/(l-c);s.push([o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h])}}return s}function qv(n){let t=[];for(let e of n){let i=t[t.length-1];i&&Math.hypot(e[0]-i[0],e[1]-i[1])<30||t.push(e)}for(;t.length>3&&Math.hypot(t[0][0]-t[t.length-1][0],t[0][1]-t[t.length-1][1])<30;)t.pop();return t.length>2?t:n}var Ma=(n,t,e)=>(t[0]-n[0])*(e[1]-n[1])-(t[1]-n[1])*(e[0]-n[0]);function Yv(n){let t=n.length;for(let e=0;e<t;e++)for(let i=e+2;i<t;i++){if(e===0&&i===t-1)continue;let s=n[e],r=n[e+1],o=n[i],a=n[(i+1)%t];if(Ma(s,r,o)*Ma(s,r,a)<-1&&Ma(o,a,s)*Ma(o,a,r)<-1)return!0}return!1}function Bf(n,t){let e=n.length,i=[];for(let o=0;o<e;o++){let a=n[o],l=n[(o+1)%e],c=Math.hypot(l[0]-a[0],l[1]-a[1]);if(c<1)continue;let h=[(l[0]-a[0])/c,(l[1]-a[1])/c],d=t[o];i.push({u:h,o:d,a:[a[0]-h[1]*d,a[1]+h[0]*d],b:[l[0]-h[1]*d,l[1]+h[0]*d]})}let s=i.length;if(s<3)return null;let r=[];for(let o=0;o<s;o++){let a=i[(o+s-1)%s],l=i[o],c=a.u[0]*l.u[1]-a.u[1]*l.u[0],h=()=>{r.push(a.b),Math.hypot(a.b[0]-l.a[0],a.b[1]-l.a[1])>1&&r.push(l.a)};if(Math.abs(c)<.05){Math.abs(a.o-l.o)<45?r.push([(a.b[0]+l.a[0])/2,(a.b[1]+l.a[1])/2]):h();continue}let d=((l.a[0]-a.a[0])*l.u[1]-(l.a[1]-a.a[1])*l.u[0])/c,u=[a.a[0]+a.u[0]*d,a.a[1]+a.u[1]*d],f=3*Math.max(Math.abs(a.o),Math.abs(l.o))+50;Math.hypot(u[0]-a.b[0],u[1]-a.b[1])>f?h():r.push(u)}return ba(r)>2e4&&!Yv(r)?r:ba(n)>2e4&&ba(r)>0?n:null}var Zv={tcover:["tcover","\u6C9F\u3001\u4E95\u76D6\u677F","#9E9A92","Trench / manhole cover"],fill:["yard","\u586B\u571F","#C4AF86","Fill / embankment"],cam:["light","\u6444\u50CF\u673A/\u70ED\u6210\u50CF\u6746","#7F8B95","CCTV / thermal camera"],cont:["equip","\u96C6\u88C5\u7BB1\u8231\u4F53","#E3E6E7","Container"],tank:["equip","\u6C34\u7BB1/\u6CB9\u7F50","#C6CDD1","Tank"]},$v={tcover:["tcover","Trench & manhole covers","\u6C9F\u3001\u4E95\u76D6\u677F","#9e9a92"],light:["light","Lighting & cameras","\u706F\u6746\u4E0E\u76D1\u63A7","#f2dc8a"],yard:["yard","Site ground & gravel","\u573A\u5730\u5730\u9762\u3001\u788E\u77F3","#d3bd93"]},Jv={title:["BESS Site Layout 3D Model","\u50A8\u80FD\u603B\u5E73\u4E09\u7EF4\u6A21\u578B"],docTitle:["Masdar BESS \xB7 Site Layout 3D Model","\u9A6C\u65AF\u8FBE\u5C14\u50A8\u80FD \xB7 \u603B\u5E73\u4E09\u7EF4\u6A21\u578B"],wholeSite:["BESS site layout","\u50A8\u80FD\u603B\u5E73"],cutNamePh:["Example: Row A containers E\u2013W","\u4F8B\u5982\uFF1AA \u6392\u7535\u6C60\u8231\u4E1C\u897F\u5256"],cutInfo:["Normal {0}, position {1}; {2}. X and Y are measured from the site origin, Z from \xB10.000 (EL. +29.50). Saved sections are kept only while this page is open.","\u6CD5\u5411 {0}\uFF0C\u4F4D\u7F6E {1}\uFF1B{2}\u3002X\u3001Y \u4ECE\u573A\u5730\u539F\u70B9\u8D77\u7B97\uFF0CZ \u4ECE \xB10.000\uFF08EL. +29.50\uFF09\u8D77\u7B97\u3002\u5256\u5207\u56FE\u4EC5\u5728\u672C\u6B21\u6253\u5F00\u671F\u95F4\u4FDD\u7559\u3002"],o_labels:["Building names & row labels","\u5355\u4F53\u540D\u79F0\u3001\u6392\u53F7"],scope1:["X runs east and Y north along the site grid. Origin E 251228.080 / N 2675787.809 (UTM WGS84 zone 40N, south-west corner of the fence). Model Z = 0 is +29.50 m; everything follows the design ground levels (EL. {0} to {1} m inside the fence, falling to the north).","X \u6CBF\u573A\u5730\u8F74\u7F51\u5411\u4E1C\uFF0CY \u5411\u5317\u3002\u539F\u70B9 E 251228.080 / N 2675787.809\uFF08UTM WGS84 40N\uFF0C\u56F4\u5899\u897F\u5357\u89D2\uFF09\u3002\u6A21\u578B Z = 0 \u4E3A\u7EDD\u5BF9\u6807\u9AD8 +29.50 m\uFF1B\u5168\u90E8\u6784\u4EF6\u6309\u8BBE\u8BA1\u5730\u9762\u6807\u9AD8\u62AC\u653E\uFF08\u56F4\u5899\u5185 EL. {0} ~ {1} m\uFF0C\u5357\u9AD8\u5317\u4F4E\uFF09\u3002"],scope2:["Concrete outlines and simplified exteriors, based on GAD-0001 Rev06, GAD-0003, GAD-0006 Rev04, GAD-0007 Rev04 and the latest drawings of each structure. Equipment, containers and lighting are indicative.","\u53EA\u505A\u6DF7\u51DD\u571F\u8F6E\u5ED3\u548C\u7B80\u5316\u5916\u89C2\uFF0C\u4F9D\u636E GAD-0001 Rev06\u3001GAD-0003\u3001GAD-0006 Rev04\u3001GAD-0007 Rev04 \u548C\u5404\u5355\u4F53\u6700\u65B0\u56FE\u7EB8\u3002\u96C6\u88C5\u7BB1\u3001\u8BBE\u5907\u3001\u706F\u6746\u5916\u5F62\u4E3A\u793A\u610F\u3002"]};function Kv({baseGround:n}){return{baseGround:n,groundAbs:n,groundForRecord:()=>n,corners:[],omitCell:()=>!1,addGround:()=>{}}}var Mh={categories:Zv,layers:$v,words:Jv,terrainFor:Kv,origin:{E0:251228.08,N0:2675787809e-3,rotDeg:0},fence:{x0:0,y0:0,x1:396500,y1:707500},datum:29.5,terrainGrid:!0,adaptiveShadows:!0,equipmentRows:!0,elevationDetails:!0,compass:!0,indexedPick:!0,resizeLabels:!0,imageTitleHeight:52,nearDivisor:80,groundColors:["#dcc79a","#5a4f3c"],outlined:["trench","tcover","kerb","bwall","drain","ffc","hyd","ped","found","cont","equip","tank","sign","cam"],surfaceLift:{marking:.012,parking:.004,road:-.004,paving:-.012,green:-.03,gravel:-.03,yard:-.036},buildingNames:{},partNames:{},treeGroups:(n,t)=>[["grpBld",n],["grpSite",t]],measureHint:()=>""};function jv({SITE:n,O:t,siteXZ:e,baseGround:i}){let s=n.pss||null,r=s&&(()=>{let[f,g]=e(s.E,s.N),x=ci.degToRad(s.rotDeg-(t.rotDeg||0));return{X:f*1e3,Y:-g*1e3,c:Math.cos(x),s:Math.sin(x)}})(),o=(f,g)=>[r.X+f*r.c-g*r.s,r.Y+f*r.s+g*r.c],a=s?[s,...s.pads||[]]:[];function l(f,g,x){let m=f-r.X,p=g-r.Y,v=m*r.c+p*r.s,_=-m*r.s+p*r.c,y=A=>{let R=Math.max(A.x0-v,v-A.x1),T=Math.max(A.y0-_,_-A.y1);return R>0&&T>0?Math.hypot(R,T):Math.max(R,T)};return x?y(x):Math.min(...a.map(y))}function c(f,g){let x=i(f,g);if(!s)return x;let m=l(f,g);return m<=s.flat?s.z0Abs:m<s.toe?s.z0Abs+(x-s.z0Abs)*(m-s.flat)/(s.toe-s.flat):x}let h=f=>[[f.x0,f.y0],[f.x1,f.y0],[f.x1,f.y1],[f.x0,f.y1]].map(g=>o(...g)),d=a.flatMap(h);function u(f,g,x){for(let m of a){let p=[],v=[],_=(M,I,D)=>(p.push(M/1e3,D-x,-I/1e3),p.length/3-1),y=s.flat,A=s.toe,R=M=>[[m.x0-M,m.y0-M],[m.x1+M,m.y0-M],[m.x1+M,m.y1+M],[m.x0-M,m.y1+M]],T=R(y),C=R(A),b=T.map(M=>_(...o(...M),s.z0Abs));v.push(b[0],b[1],b[2],b[0],b[2],b[3]);for(let M=0;M<4;M++){let D=-1,O=-1;for(let N=0;N<=60;N++){let V=tt=>[tt[M][0]+(tt[(M+1)%4][0]-tt[M][0])*N/60,tt[M][1]+(tt[(M+1)%4][1]-tt[M][1])*N/60],F=o(...V(T)),q=o(...V(C)),$=_(...F,s.z0Abs),it=_(...q,i(...q));N&&v.push(D,O,it,D,it,$),D=$,O=it}}let S=new Re;S.setAttribute("position",new Ke(p,3)),S.setIndex(v),S.computeVertexNormals();let L=new Jt(S,g);L.receiveShadow=!0,f.add(L)}}return{baseGround:i,groundAbs:c,groundForRecord:f=>f.pss?()=>s.z0Abs:i,corners:d,land:s!=null&&s.land?[...d,...h(s.land)]:null,omitCell:(f,g,x,m)=>a.some(p=>[[x,m],[x+1,m],[x,m+1],[x+1,m+1]].every(([v,_])=>l(f[v],g[_],p)<0)),addGround:u}}var rt={...Mh,terrainFor:jv,words:{...Mh.words,title:["Overall Site Layout 3D Model","\u5168\u573A\u603B\u5E73\u4E09\u7EF4\u6A21\u578B"],docTitle:["Masdar \xB7 Overall Site Layout 3D Model","\u9A6C\u65AF\u8FBE\u5C14 \xB7 \u5168\u573A\u603B\u5E73\u4E09\u7EF4\u6A21\u578B"],wholeSite:["Overall site layout","\u5168\u573A\u603B\u5E73"],scope2:["Concrete outlines and simplified exteriors, based on GAD-0001 Rev06, GAD-0003, GAD-0006 Rev04, GAD-0007 Rev04 and the latest drawings of each structure. Equipment, containers and lighting are indicative. Substation: GAD-0001 Rev04, DET-0018 Rev.06, DET-0026 Rev.02, placed by its own UTM origin (E 251150 / N 2675640, \u22120.86\xB0). The slope around the substation fence is indicative. Linear distances and section cuts follow the BESS grid, which is 0.86\xB0 off the substation grid.","\u53EA\u505A\u6DF7\u51DD\u571F\u8F6E\u5ED3\u548C\u7B80\u5316\u5916\u89C2\uFF0C\u4F9D\u636E GAD-0001 Rev06\u3001GAD-0003\u3001GAD-0006 Rev04\u3001GAD-0007 Rev04 \u548C\u5404\u5355\u4F53\u6700\u65B0\u56FE\u7EB8\u3002\u96C6\u88C5\u7BB1\u3001\u8BBE\u5907\u3001\u706F\u6746\u5916\u5F62\u4E3A\u793A\u610F\u3002\u5347\u538B\u7AD9\uFF1AGAD-0001 Rev04\u3001DET-0018 Rev.06\u3001DET-0026 Rev.02\uFF0C\u6309\u5B83\u81EA\u5DF1\u7684 UTM \u539F\u70B9\uFF08E 251150 / N 2675640\uFF0C\u22120.86\xB0\uFF09\u6446\u653E\uFF1B\u5347\u538B\u7AD9\u56F4\u5899\u5916\u7684\u5761\u9762\u662F\u793A\u610F\u3002\u7EBF\u6027\u8DDD\u79BB\u548C\u5256\u5207\u6309\u50A8\u80FD\u8F74\u7F51\u65B9\u5411\uFF0C\u4E0E\u5347\u538B\u7AD9\u8F74\u7F51\u5DEE 0.86\xB0\u3002"],grpBess:["BESS \xB7 buildings & equipment","\u50A8\u80FD \xB7 \u5355\u4F53"],grpBessSite:["BESS \xB7 site parts","\u50A8\u80FD \xB7 \u603B\u5E73\u90E8\u4EF6"],grpPss:["PSS \xB7 buildings & equipment","\u5347\u538B\u7AD9 \xB7 \u5355\u4F53"],grpPssSite:["PSS \xB7 site parts","\u5347\u538B\u7AD9 \xB7 \u603B\u5E73\u90E8\u4EF6"]},treeGroups:(n,t)=>[["grpBess",n,!1],["grpBessSite",t,!1],["grpPss",n,!0],["grpPssSite",t,!0]].map(([e,i,s])=>[e,i.filter(r=>!!r.data.pss===s)]),measureHint(n,t,e){return n!=null&&n.axis&&n.axis!=="Z"&&(!t||t.startsWith("pss-"))?e==="zh"?"\uFF08\u6309\u50A8\u80FD\u8F74\u7F51\uFF1B\u91CF\u5347\u538B\u7AD9\u8BF7\u7528\u201C\u5BF9\u9F50\u8DDD\u79BB\u201D\uFF09":" (BESS grid; use Aligned distance for the substation)":""}};var Qv={...rt.words,summary:["{0} buildings \xB7 {1} site parts \xB7 {2} elements","{0} \u4E2A\u5355\u4F53 \xB7 {1} \u4E2A\u603B\u5E73\u90E8\u4EF6 \xB7 {2} \u4E2A\u6784\u4EF6"],language:["Language","\u8BED\u8A00\u5207\u6362"],languageAria:["Interface language / \u754C\u9762\u8BED\u8A00","\u754C\u9762\u8BED\u8A00 / Interface language"],areaAria:["Area","\u533A\u57DF"],variantAria:["Building","\u5355\u4F53"],light:["Light","\u4EAE\u8272"],dark:["Dark","\u6DF1\u8272"],saveImage:["Save image","\u4FDD\u5B58\u56FE\u7247"],sceneAria:["Interactive 3D model","\u53EF\u65CB\u8F6C\u4E09\u7EF4\u6A21\u578B"],canvasAria:["Site model. Use arrow keys to rotate, + and \u2212 to zoom, and Home to fit the current view.","\u603B\u5E73\u6A21\u578B\u3002\u65B9\u5411\u952E\u65CB\u8F6C\uFF0C\u52A0\u51CF\u952E\u7F29\u653E\uFF0CHome \u5F53\u524D\u89C6\u56FE\u590D\u4F4D\u3002"],iso:["Isometric","\u8F74\u6D4B"],plan:["Plan","\u4FEF\u89C6"],direction:["View direction","\u65B9\u5411\u89C6\u56FE"],v_front:["Front (south) \xB7 Along +Y","\u524D\u89C6\uFF08\u5357\uFF09\xB7 \u6CBF +Y"],v_back:["Rear (north) \xB7 Along \u2212Y","\u540E\u89C6\uFF08\u5317\uFF09\xB7 \u6CBF \u2212Y"],v_left:["Left (west) \xB7 Along +X","\u5DE6\u89C6\uFF08\u897F\uFF09\xB7 \u6CBF +X"],v_right:["Right (east) \xB7 Along \u2212X","\u53F3\u89C6\uFF08\u4E1C\uFF09\xB7 \u6CBF \u2212X"],v_top:["Plan \xB7 Along \u2212Z","\u4FEF\u89C6 \xB7 \u6CBF \u2212Z"],v_bottom:["Underside \xB7 Along +Z","\u4EF0\u89C6 \xB7 \u6CBF +Z"],st_iso:["Isometric \xB7 X east / Y north / Z elevation","\u8F74\u6D4B \xB7 X \u4E1C / Y \u5317 / Z \u6807\u9AD8"],st_top:["Plan \xB7 X east / Y north","\u4FEF\u89C6 \xB7 X \u4E1C / Y \u5317"],st_cut:[" \xB7 Section {0}={1} mm"," \xB7 \u5256\u5207 {0}={1} mm"],zoomOut:["Zoom out","\u7F29\u5C0F"],zoomIn:["Zoom in","\u653E\u5927"],reset:["Reset","\u590D\u4F4D"],bestAngle:["Best angle","\u6700\u4F73\u89D2\u5EA6"],bestAngleTitle:["Best angle \xB7 Rotate to the best view of the selection","\u6700\u4F73\u89D2\u5EA6 \xB7 \u628A\u9009\u4E2D\u7684\u90E8\u5206\u8F6C\u5230\u6700\u4F73\u89C2\u5BDF\u89D2\u5EA6"],measureAria:["Planar measurement","\u5E73\u9762\u6D4B\u91CF"],m_off:["Measure \xB7 Off","\u6D4B\u91CF \xB7 \u5173\u95ED"],m_linear:["Linear distance","\u7EBF\u6027\u8DDD\u79BB"],m_aligned:["Aligned distance","\u5BF9\u9F50\u8DDD\u79BB"],m_angle:["Angle","\u89D2\u5EA6"],m_disabled:["Measurement unavailable in the isometric view. Switch to Plan, a direction view or a faced section.","\u4E09\u7EF4\u8F74\u6D4B\u89C6\u56FE\u4E0D\u53EF\u6D4B\u91CF\uFF0C\u8BF7\u5207\u6362\u5230\u4FEF\u89C6\u3001\u65B9\u5411\u89C6\u56FE\u6216\u6B63\u5BF9\u5256\u9762"],m_enabled:["Pick points in the current plane; snaps to visible ends, then edges","\u5728\u5F53\u524D\u753B\u9762\u5E73\u9762\u53D6\u70B9\u6D4B\u91CF\uFF0C\u4F18\u5148\u5438\u9644\u7AEF\u70B9\uFF0C\u5176\u6B21\u8FB9\u7EBF"],m_hint2:["Pick two points in the view. A square marks a snap.","\u5728\u5F53\u524D\u753B\u9762\u53D6\u4E24\u4E2A\u70B9\uFF0C\u65B9\u6846\u8868\u793A\u5DF2\u5438\u9644\u3002"],m_hintLinear:["Pick two points. The horizontal or vertical component is measured.","\u53D6\u4E24\u4E2A\u70B9\uFF0C\u91CF\u53D6\u6C34\u5E73\u6216\u7AD6\u76F4\u6295\u5F71\u5206\u91CF\u3002"],m_hintAngle:["Pick the first leg, the vertex, then the second leg.","\u4F9D\u6B21\u70B9\u7B2C\u4E00\u6761\u8FB9\u3001\u89D2\u9876\u70B9\u3001\u7B2C\u4E8C\u6761\u8FB9\u3002"],m_picked:["{0} point(s) picked. Pick the next point.","\u5DF2\u53D6 {0} \u70B9\uFF0C\u8BF7\u53D6\u4E0B\u4E00\u70B9\u3002"],m_bad:["These points cannot be measured. Pick again.","\u53D6\u70B9\u65E0\u6CD5\u786E\u5B9A\u5C3A\u5BF8\uFF0C\u8BF7\u91CD\u65B0\u53D6\u70B9\u3002"],m_switch:["Switch to an orthographic view.","\u8BF7\u5207\u6362\u5230\u6B63\u6295\u5F71\u89C6\u56FE\u3002"],measureClear:["Clear measurement","\u6E05\u9664\u6D4B\u91CF"],done:["Done","\u5B8C\u6210"],instructions:["Click to select a whole building \xB7 Left-drag to box select buildings \xB7 Middle-drag to pan \xB7 Shift + middle-drag to orbit in 3D \xB7 Scroll to zoom at the pointer","\u70B9\u4E00\u4E0B\u9009\u4E2D\u6574\u4E2A\u5355\u4F53 \xB7 \u5DE6\u952E\u62D6\u52A8\u6846\u9009\u5355\u4F53 \xB7 \u4E2D\u952E\u62D6\u52A8\u5E73\u79FB \xB7 Shift + \u4E2D\u952E\u5728\u4E09\u7EF4\u4E2D\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u4EE5\u6307\u9488\u4E3A\u4E2D\u5FC3\u7F29\u653E"],instructionsOne:["Click to select an element \xB7 Left-drag to box select \xB7 Middle-drag to pan \xB7 Shift + middle-drag to orbit in 3D \xB7 Scroll to zoom at the pointer","\u70B9\u4E00\u4E0B\u9009\u4E2D\u6784\u4EF6 \xB7 \u5DE6\u952E\u62D6\u52A8\u6846\u9009 \xB7 \u4E2D\u952E\u62D6\u52A8\u5E73\u79FB \xB7 Shift + \u4E2D\u952E\u5728\u4E09\u7EF4\u4E2D\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u4EE5\u6307\u9488\u4E3A\u4E2D\u5FC3\u7F29\u653E"],frameAria:["Box selection mode","\u6846\u9009\u65B9\u5F0F"],f_replace:["Replace","\u65B0\u9009"],f_add:["Add","\u52A0\u9009"],f_remove:["Remove","\u51CF\u9009"],frameNote:["Drag with one finger to select every building the box touches.","\u5355\u6307\u62D6\u6846\uFF0C\u78B0\u5230\u7684\u5355\u4F53\u90FD\u9009\u4E2D\u3002"],frameNoteOne:["Drag with one finger. Rightward selects enclosed elements, leftward includes crossing elements.","\u5355\u6307\u62D6\u6846\u3002\u5411\u53F3\u53EA\u9009\u6846\u5185\uFF0C\u5411\u5DE6\u5305\u542B\u76F8\u4EA4\u3002"],toolsAria:["Model tools","\u6A21\u578B\u5DE5\u5177"],d_views:["Views","\u89C6\u56FE"],d_layers:["Layers","\u56FE\u5C42"],d_frame:["Box select","\u6846\u9009"],d_measure:["Measure","\u6D4B\u91CF"],d_measureOff:["Switch to Plan or a direction view.","\u8BF7\u5148\u5207\u6362\u5230\u4FEF\u89C6\u6216\u65B9\u5411\u89C6\u56FE"],back:["Back to previous view","\u8FD4\u56DE\u4E0A\u4E00\u89C6\u56FE"],collapse:["Collapse","\u6536\u8D77"],sidebarAria:["Layers","\u663E\u793A\u56FE\u5C42"],layersHead:["Layers & buildings","\u56FE\u5C42\u4E0E\u5355\u4F53"],search:["Search","\u641C\u7D22"],clear:["Clear","\u6E05\u9664"],concrete:["Concrete outline","\u6DF7\u51DD\u571F\u8F6E\u5ED3"],selectAll:["Select all","\u5168\u9009"],selectNone:["Select none","\u5168\u4E0D\u9009"],invert:["Invert","\u53CD\u9009"],byType:["Show / hide by type","\u6309\u7C7B\u578B\u663E\u793A / \u9690\u85CF"],solo:["Solo","\u5355\u770B"],showLayer:["Show {0}","\u663E\u793A {0}"],showBuilding:["Show {0}","\u663E\u793A {0}"],expand:["Expand and select","\u5C55\u5F00\u5E76\u9009\u4E2D"],expandOnly:["Expand","\u5C55\u5F00"],pickWhole:["Selects the whole building. To select single elements, view the building alone.","\u9009\u4E2D\u6574\u4E2A\u5355\u4F53\uFF1B\u8981\u9009\u5355\u4E2A\u6784\u4EF6\uFF0C\u5148\u5355\u72EC\u67E5\u770B\u8FD9\u4E2A\u5355\u4F53"],selectOnly:["Select and locate (stays collapsed)","\u53EA\u9009\u4E2D\u5E76\u5B9A\u4F4D\uFF08\u4E0D\u5C55\u5F00\uFF09"],partCount:["{0} categories \xB7 {1} elements","{0} \u7C7B \xB7 {1} \u4E2A\u6784\u4EF6"],catCount:["{0} elements","{0} \u4E2A\u6784\u4EF6"],more:["+{0} more \u2014 use search to narrow","\u53E6\u6709 {0} \u4E2A\uFF0C\u53EF\u7528\u641C\u7D22\u7F29\u5C0F\u8303\u56F4"],noMatch:["No match","\u6CA1\u6709\u5339\u914D\u9879"],noMatchAll:["Nothing found. Try another name, number or size.","\u6CA1\u6709\u627E\u5230\u3002\u6362\u4E2A\u540D\u79F0\u3001\u7F16\u53F7\u6216\u5C3A\u5BF8\u518D\u8BD5\u3002"],selHead:["Selection","\u9009\u62E9"],clearSel:["Clear selection \xB7 Esc","\u53D6\u6D88\u9009\u62E9 \xB7 Esc"],restoreHidden:["Restore hidden items","\u6062\u590D\u9690\u85CF\u7684\u5185\u5BB9"],restoreHiddenN:["Restore hidden items ({0})","\u6062\u590D\u9690\u85CF\u7684\u5185\u5BB9\uFF08{0} \u5904\uFF09"],selNote:['With the whole site shown, a click selects a whole building, or a whole site part such as the roads or the cable trenches. Dragging a box selects every building it touches. Ctrl adds, Shift removes, and Esc or right-clicking empty space clears. To select single elements, choose one building in the list at the top or press "View this building alone". Right-click a building to hide it.',"\u663E\u793A\u6574\u573A\u65F6\uFF0C\u70B9\u4E00\u4E0B\u9009\u4E2D\u6574\u4E2A\u5355\u4F53\uFF1B\u70B9\u5230\u9053\u8DEF\u3001\u7535\u7F06\u6C9F\u3001\u56F4\u680F\uFF0C\u5C31\u9009\u4E2D\u8FD9\u4E00\u6574\u4E2A\u90E8\u4EF6\u3002\u62D6\u6846\u9009\u4E2D\u78B0\u5230\u7684\u6240\u6709\u5355\u4F53\u3002Ctrl \u52A0\u9009\uFF0CShift \u51CF\u9009\uFF0CEsc \u6216\u53F3\u952E\u70B9\u7A7A\u767D\u53D6\u6D88\u3002\u8981\u9009\u5355\u4E2A\u6784\u4EF6\uFF0C\u5148\u5728\u4E0A\u9762\u7684\u4E0B\u62C9\u6846\u91CC\u9009\u4E00\u4E2A\u5355\u4F53\uFF0C\u6216\u8005\u6309\u201C\u5355\u72EC\u67E5\u770B\u8FD9\u4E2A\u5355\u4F53\u201D\u3002\u53F3\u952E\u70B9\u5355\u4F53\u53EF\u4EE5\u9690\u85CF\u3002"],selNoteOne:["Click an element to select it. Drag left to right to select enclosed elements or right to left to include crossing elements. Ctrl adds, Shift removes, and Esc or right-clicking empty space clears. Right-click an element to hide it or change its colour.","\u70B9\u51FB\u6784\u4EF6\u9009\u4E2D\u3002\u5DE6\u952E\u4ECE\u5DE6\u5F80\u53F3\u5168\u5305\u56F4\u6846\u9009\uFF0C\u4ECE\u53F3\u5F80\u5DE6\u4EA4\u53C9\u6846\u9009\u3002Ctrl \u52A0\u9009\uFF0CShift \u51CF\u9009\uFF0CEsc \u6216\u7A7A\u767D\u5904\u53F3\u952E\u53D6\u6D88\u3002\u53F3\u952E\u70B9\u6784\u4EF6\u53EF\u9690\u85CF\u6216\u6539\u8272\u3002"],displayMode:["Display mode","\u663E\u793A\u65B9\u5F0F"],fm_dim:["Show all, dim what is not selected","\u5168\u90E8\u663E\u793A\uFF0C\u6CA1\u9009\u4E2D\u7684\u53D8\u6DE1"],fm_only:["Selection only","\u53EA\u663E\u793A\u9009\u4E2D"],cutHead:["Custom section \xB7 mm","\u81EA\u5B9A\u4E49\u5256\u5207 \xB7 mm"],cutEnable:["Enable section","\u542F\u7528\u5256\u5207"],cutAxis:["Normal axis","\u6CD5\u5411\u8F74"],ax_x:["X \xB7 North\u2013south section","X \xB7 \u5357\u5317\u5411\u5256"],ax_y:["Y \xB7 East\u2013west section","Y \xB7 \u4E1C\u897F\u5411\u5256"],ax_z:["Z \xB7 Horizontal section","Z \xB7 \u6C34\u5E73\u5256"],cutSide:["Section extent","\u663E\u793A\u8303\u56F4"],cs_slice:["Slice","\u8584\u5C42\u5256\u5207"],cs_less:["Keep \u2264 position","\u4FDD\u7559 \u2264 \u4F4D\u7F6E"],cs_more:["Keep \u2265 position","\u4FDD\u7559 \u2265 \u4F4D\u7F6E"],cutPos:["Position","\u4F4D\u7F6E"],cutThick:["Slice thickness","\u8584\u5C42\u539A\u5EA6"],cutPosAria:["Section position","\u5256\u5207\u4F4D\u7F6E"],cutFace:["Face section","\u6B63\u5BF9\u5256\u9762"],cutClear:["Clear section","\u53D6\u6D88\u5256\u5207"],cutName:["Section name","\u5256\u5207\u56FE\u540D\u79F0"],cutSave:["Save section","\u65B0\u589E\u5256\u5207\u56FE"],savedAria:["Saved sections","\u5DF2\u4FDD\u5B58\u5256\u5207\u56FE"],savedPick:["Select a saved section","\u9009\u62E9\u5DF2\u4FDD\u5B58\u5256\u5207\u56FE"],del:["Delete","\u5220\u9664"],cutSlice:["slice thickness {0} mm","\u8584\u5C42\u539A {0} mm"],cutHalf:["half-space kept","\u4FDD\u7559\u534A\u7A7A\u95F4"],dispHead:["Display","\u663E\u793A"],o_edges:["Element edges","\u6784\u4EF6\u8FB9\u7EBF"],o_shadow:["Shadows","\u9634\u5F71"],o_under:["Translucent ground (see below grade)","\u5730\u9762\u534A\u900F\u660E\uFF08\u770B\u5730\u4E0B\uFF09"],stats:["Draw calls {0} \xB7 Triangles {1}k \xB7 Built in {2} ms","\u7ED8\u5236\u6279\u6B21 {0} \xB7 \u4E09\u89D2\u9762 {1}k \xB7 \u751F\u6210 {2} ms"],scopeHead:["Scope and datum","\u6A21\u578B\u8303\u56F4\u4E0E\u57FA\u51C6"],pickedNone:["Nothing selected. Click in the model or in the list.","\u8FD8\u6CA1\u6709\u9009\u4E2D\u3002\u5728\u6A21\u578B\u6216\u5217\u8868\u91CC\u70B9\u9009\u3002"],menuAria:["Element actions","\u6784\u4EF6\u64CD\u4F5C"],hideEl:["Hide element","\u9690\u85CF\u8BE5\u6784\u4EF6"],hideRec:["Hide this whole item","\u9690\u85CF\u6574\u4E2A\u5355\u4F53"],soloThis:["View this building alone","\u5355\u72EC\u67E5\u770B\u8FD9\u4E2A\u5355\u4F53"],soloPart:["View this part alone","\u5355\u72EC\u67E5\u770B\u8FD9\u4E2A\u90E8\u4EF6"],changeColor:["Change color","\u4FEE\u6539\u989C\u8272"],colorAria:["Element color","\u6784\u4EF6\u989C\u8272"],resetColor:["Restore default color","\u6062\u590D\u9ED8\u8BA4\u989C\u8272"],dims:["Dimensions","\u5C3A\u5BF8"],details:["Details","\u8BE6\u60C5"],selClear:["Clear","\u53D6\u6D88\u9009\u62E9"],nSel:["{0} elements selected","\u5DF2\u9009 {0} \u4E2A\u6784\u4EF6"],nSelB:["{0} elements selected \xB7 {1} buildings","\u5DF2\u9009 {0} \u4E2A\u6784\u4EF6 \xB7 {1} \u4E2A\u5355\u4F53"],wholeBld:["{0} \xB7 {1} elements","{0} \xB7 {1} \u4E2A\u6784\u4EF6"],nBld:["{0} items selected \xB7 {1} elements","\u5DF2\u9009 {0} \u4E2A\u5355\u4F53 \xB7 {1} \u4E2A\u6784\u4EF6"],andMore:["and {0} more","\u53E6\u6709 {0} \u4E2A"],extent:["Plan extent {0} m (E\u2013W) \xD7 {1} m (N\u2013S)","\u5E73\u9762\u8303\u56F4 \u4E1C\u897F {0} m \xD7 \u5357\u5317 {1} m"],zeroAt:["\xB10.000 = EL. {0} m","\xB10.000 = \u7EDD\u5BF9\u6807\u9AD8 {0} m"],drawings:["Drawings: {0}","\u56FE\u7EB8\uFF1A{0}"],drawingsN:["Drawings: {0} and others ({1} in total)","\u56FE\u7EB8\uFF1A{0} \u7B49 {1} \u5F20"],grpBld:["Buildings & equipment","\u5355\u4F53"],grpSite:["Site parts","\u603B\u5E73\u90E8\u4EF6"],size:["Size {0} mm","\u5C3A\u5BF8 {0} mm"],elev:["Elevation {0} ~ {1} m","\u6807\u9AD8 {0} ~ {1} m"],elevAbs:["EL. {0} ~ {1} m","\u7EDD\u5BF9\u6807\u9AD8 EL. {0} ~ {1} m"],elevRel:["Above ground here {0} ~ {1} m (ground EL. {2})","\u76F8\u5BF9\u8BE5\u5904\u5730\u9762 {0} ~ {1} m\uFF08\u5730\u9762 EL. {2}\uFF09"],elevOwn:["Drawing level {0} ~ {1} m (\xB10.000 = EL. {2})","\u56FE\u7EB8\u6807\u9AD8 {0} ~ {1} m\uFF08\xB10.000 = EL. {2}\uFF09"],assumed:[", assumed","\uFF0C\u6682\u5B9A"],aboveG:[" (above ground {0})","\uFF08\u8DDD\u5730\u9762 {0}\uFF09"],gndAt:["ground EL. {0} m","\u8BE5\u5904\u5730\u9762 EL. {0} m"],nEl:["{0} elements","{0} \u4E2A\u6784\u4EF6"],rowName:["Row {0}","{0} \u6392"],openings:["Openings: {0}","\u6D1E\u53E3\uFF1A{0}"],clicked:["Clicked opening: {0}","\u70B9\u5230\u7684\u6D1E\u53E3\uFF1A{0}"],layerOf:["Layer: {0}","\u56FE\u5C42\uFF1A{0}"],sources:["Sources","\u4F9D\u636E\u56FE\u7EB8"],d_len:["L","\u957F"],d_wid:["W","\u5BBD"],d_hgt:["H","\u9AD8"],d_thk:["T","\u539A"],d_dia:["\xD8","\u76F4\u5F84"],d_polyT:["thickness {0}","\u539A {0}"],d_polyH:["height {0}","\u9AD8 {0}"],d_plineL:["run {0} \xD7 W {1} \xD7 H {2}","\u603B\u957F {0} \xD7 \u5BBD {1} \xD7 \u9AD8 {2}"],noteCopied:["Image saved","\u56FE\u7247\u5DF2\u4FDD\u5B58"],noteSaveFail:["Image could not be saved","\u65E0\u6CD5\u4FDD\u5B58\u56FE\u7247"],axisX:["X","X"],axisY:["Y","Y"],axisZ:["Z","Z"]},Kr="en",ur=()=>Kr,_n=()=>Kr==="zh";function Sh(n){Kr=n==="zh"?"zh":"en",document.documentElement.lang=Kr==="zh"?"zh-CN":"en"}function st(n,...t){let e=Qv[n],i=e?e[Kr==="zh"?1:0]:n;return t.forEach((s,r)=>{i=i.split("{"+r+"}").join(s)}),i}function zf(n=document){for(let t of n.querySelectorAll("[data-i18n]")){let e=st(t.dataset.i18n);t.textContent!==e&&(t.textContent=e)}for(let t of n.querySelectorAll("[data-i18n-title]"))t.title=st(t.dataset.i18nTitle);for(let t of n.querySelectorAll("[data-i18n-aria]"))t.setAttribute("aria-label",st(t.dataset.i18nAria));for(let t of n.querySelectorAll("[data-i18n-ph]"))t.placeholder=st(t.dataset.i18nPh)}var bh=new Map;function Dt(n,t=0){let e=t;return bh.has(e)||bh.set(e,new Intl.NumberFormat("en-US",{maximumFractionDigits:t,minimumFractionDigits:t})),bh.get(e).format(n)}function hi(n){let t=n/1e3;return Math.abs(t)<5e-4?"\xB10.000":(t>0?"+":"\u2212")+Math.abs(t).toFixed(3)}var tM=[{id:"all",site:"masdar-site-overall",name:["All areas","\u5168\u573A\uFF08\u50A8\u80FD\uFF0B\u5347\u538B\u7AD9\uFF09"]},{id:"bess",site:"bess-site-layout",name:["BESS only","\u53EA\u770B\u50A8\u80FD"]},{id:"pss",site:"pss-site-layout",name:["Substation only","\u53EA\u770B\u5347\u538B\u7AD9"]}],kf="../{site}/",eM=[[/^(localhost|127\.0\.0\.1)$|(^|\.)github\.io$/,kf],[/\.chatgpt\.site$/,"https://{site}.yangjh2019.chatgpt.site/"]];function nM(){let n=window.AREA_LINKS;if(n&&typeof n=="object")return e=>typeof n[e.id]=="string"?n[e.id]:"";let t=location.protocol==="file:"?kf+"index.html":(eM.find(([e])=>e.test(location.hostname))||[])[1];return e=>t?t.replace("{site}",e.site):""}function Hf(n,t,e){let i=n.dataset.area,s=nM(),r=tM.filter(l=>l.id===i||s(l)),o=r.length>1;n.hidden=!o,n.closest(".chrome-header-controls").classList.toggle("has-area",o);let a=()=>{n.replaceChildren(...r.map(l=>{let c=document.createElement("option");return c.value=l.id,c.textContent=l.name[t()==="zh"?1:0],c})),n.value=i};return n.onchange=()=>{let l=r.find(d=>d.id===n.value);if(!l||l.id===i)return;let c=s(l),h=c+(c.includes("?")?"&":"?")+`lang=${t()}&theme=${e()?"light":"dark"}`;if(window.self===window.top){location.href=h;return}window.open(h,"_blank"),n.value=i},addEventListener("pageshow",()=>{n.value=i}),a}var wa=(n,t,e=0)=>n[0]<t[2]+e&&t[0]<n[2]+e&&n[1]<t[3]+e&&t[1]<n[3]+e,iM=(n,t,e,i=0)=>t>n[0]-i&&t<n[2]+i&&e>n[1]-i&&e<n[3]+i,Ta=(n,t,e)=>Math.min(Math.max(n,t),e);function Eh([n,t,e,i],s){let r=0,o=1;for(let[a,l,c,h]of[[n,e-n,s[0],s[2]],[t,i-t,s[1],s[3]]]){if(Math.abs(l)<1e-9){if(a<c||a>h)return!1;continue}let d=(c-a)/l,u=(h-a)/l;if(r=Math.max(r,Math.min(d,u)),o=Math.min(o,Math.max(d,u)),r>o)return!1}return!0}function sM([n,t,e,i],[s,r,o,a]){let l=(e-n)*(a-r)-(o-s)*(i-t);if(Math.abs(l)<1e-9)return!1;let c=((a-r)*(o-n)+(s-o)*(a-t))/l,h=((t-i)*(o-n)+(e-n)*(a-t))/l;return c>0&&c<1&&h>0&&h<1}var Vf=new Map;function rM(n,t,e){let i=n+"|"+t+"|"+e,s=Vf.get(i);if(s)return s;s=[];let r=(t+3)/2,o=Math.ceil((e+t/2)/r),a=n/2,l=[0,-a/2,a/2];for(let c of[8,24,44,68,96,128,164])c<=e&&l.push(-a-c,a+c);for(let c=-o;c<=o;c++)for(let h of l){let d=c*r,u=Math.hypot(Math.max(0,Math.abs(h)-a),Math.max(0,Math.abs(d)-t/2));u>e||s.push([h,d,u+Math.hypot(h,d)*.15+(d>0?2:0),u])}return s.sort((c,h)=>c[2]-h[2]),Vf.set(i,s),s}function Gf(n,{W:t,H:e,h:i,ui:s,reach:r,stay:o=18}){let a=t<700?r:Math.min(r,60),l=[],c=n.filter(_=>_.kind===2),h=n.filter(_=>_.kind!==2);h.sort((_,y)=>(y.sel?1:0)-(_.sel?1:0)||_.kind-y.kind||y.size-_.size);let d=(_,y,A)=>[_-A/2,y-i/2,_+A/2,y+i/2],u=_=>_[0]>=0&&_[2]<=t&&_[1]>=0&&_[3]<=e&&s.every(y=>!wa(_,y,1)),f=(_,y=3)=>l.every(A=>!wa(_,A.r,y)),g=h.filter(_=>_.kind===0).map(_=>[_,_.anchors[0]]),x=c.map(_=>d(_.anchors[0][0],_.anchors[0][1],_.w));for(let _ of h){let y=null;_.anchors.forEach(([A,R,T],C)=>{let b=rM(_.w,i,_.kind?a:r),S=_.prev&&_.prev[2]===T?b.find(L=>Math.abs(_.prev[0]-L[0])<1&&Math.abs(_.prev[1]-L[1])<1):null;for(let L of S?[S,...b]:b){let[M,I,D,O]=L,N=L===S,V=D+C*6-(N?o:0);if(y&&V>=y.c){if(N)continue;break}let F=A+M,q=R+I,$=d(F,q,_.w);if(!u($)||!f($))continue;let it=O>5?[A,R,Ta(A,$[0],$[2]),Ta(R,$[1],$[3])]:null;it&&s.some(tt=>Eh(it,tt))&&(V+=60);for(let[tt,At]of g)tt!==_&&iM($,At[0],At[1],9)&&(V+=16);for(let tt of x)wa($,tt)&&(V+=12);for(let tt of l)tt.lead&&Eh(tt.lead,$)&&(V+=70),it&&Eh(it,tt.r)&&(V+=70),it&&tt.lead&&sM(it,tt.lead)&&(V+=45);(!y||V<y.c)&&(y={it:_,c:V,x:F,y:q,w:_.w,r:$,lead:it,short:!1,stay:[M,I,T]})}}),y&&l.push(y)}c.sort((_,y)=>(y.sel?1:0)-(_.sel?1:0)||y.near-_.near);let m=_=>{let y=[];for(let A of c){let R=_&&!A.sel&&A.sw?A.sw:A.w,[T,C]=A.anchors[0];for(let[b,S]of[[T,C],[Ta(T,R/2,t-R/2),Ta(C,i/2,e-i/2)],[T,C+8],[T,C-8]]){if(Math.abs(b-T)>R/2||Math.abs(S-C)>8)continue;let L=d(b,S,R);if(!(!u(L)||!f(L,1)||y.some(M=>wa(L,M.r,1)))){y.push({it:A,x:b,y:S,w:R,r:L,lead:null,short:R!==A.w,stay:null});break}}}return y},p=m(!1);if(p.length===c.length)return[...l,...p];let v=m(!0);return[...l,...v.length>p.length?v:p]}function Wf(n){let t=n.ground;if(t&&t.nx>1&&t.ny>1&&Array.isArray(t.z)&&t.z.length>=t.ny){let e=new Float64Array(t.nx*t.ny);for(let i=0;i<t.ny;i++)for(let s=0;s<t.nx;s++)e[i*t.nx+s]=+t.z[i][s];if(e.every(Number.isFinite))return{...t,f:e}}return console.warn("\u573A\u5730\u6570\u636E\u91CC\u6CA1\u6709\u53EF\u7528\u7684\u5730\u9762\u6807\u9AD8\u7F51\u683C\uFF0C\u6682\u7528 +29.60\uFF08\u5357\uFF09\u2192 +27.50\uFF08\u5317\uFF09\u7684\u659C\u9762"),{x0:0,y0:0,dx:396500,dy:707500,nx:2,ny:2,f:new Float64Array([29.6,29.6,27.5,27.5]),fallback:!0}}function Xf(n,t,e){let i=n,s=Math.min(Math.max((t-i.x0)/i.dx,0),i.nx-1),r=Math.min(Math.max((e-i.y0)/i.dy,0),i.ny-1),o=Math.min(Math.floor(s),i.nx-2),a=Math.min(Math.floor(r),i.ny-2),l=s-o,c=r-a,h=a*i.nx+o;return(i.f[h]*(1-l)+i.f[h+1]*l)*(1-c)+(i.f[h+i.nx]*(1-l)+i.f[h+i.nx+1]*l)*c}function qf({FENCE:n,GRID:t,GROUND_OUT:e,DATUM:i,groundMat:s,terrain:r}){let o=r.land||r.corners,a=Math.min(n.x0,...o.map(R=>R[0]))-e,l=Math.max(n.x1,...o.map(R=>R[0]))+e,c=Math.min(n.y0,...o.map(R=>R[1]))-e,h=Math.max(n.y1,...o.map(R=>R[1]))+e,d=t.x0+(t.nx-1)*t.dx,u=t.y0+(t.ny-1)*t.dy,f=(R,T,C,b,S)=>{let L=[R,T];for(let I=0;I<S;I++){let D=C+I*b;D>R+1&&D<T-1&&L.push(D)}L.sort((I,D)=>I-D);let M=[L[0]];for(let I=1;I<L.length;I++){let D=Math.max(1,Math.ceil((L[I]-L[I-1])/1e4));for(let O=1;O<=D;O++)M.push(L[I-1]+(L[I]-L[I-1])*O/D)}return M},g=f(Math.min(a,t.x0),Math.max(l,d),t.x0,t.dx,t.nx),x=f(Math.min(c,t.y0),Math.max(h,u),t.y0,t.dy,t.ny),m=g.length,p=x.length,v=new Float32Array(m*p*3),_=new Uint32Array((m-1)*(p-1)*6),y=0;for(let R of x)for(let T of g)v[y++]=T/1e3,v[y++]=r.baseGround(T,R)-i,v[y++]=-R/1e3;y=0;for(let R=0;R+1<p;R++)for(let T=0;T+1<m;T++){if(r.omitCell(g,x,T,R))continue;let C=R*m+T;_[y++]=C,_[y++]=C+1,_[y++]=C+m+1,_[y++]=C,_[y++]=C+m+1,_[y++]=C+m}let A=new Re;return A.setAttribute("position",new ve(v,3)),A.setIndex(new ve(_,1)),A.computeVertexNormals(),new Jt(A,s)}var Vi=n=>document.querySelector(n),et=n=>document.getElementById(n),xr=document.documentElement,lM={found:["struct","\u57FA\u7840","#A8A49B","Foundation"],gbeam:["struct","\u5730\u6881","#B3AFA6","Ground beam"],col:["struct","\u67F1","#C9C6BF","Column"],beam:["struct","\u6881","#C4C1BA","Beam"],slab:["struct","\u677F","#CFCCC5","Slab"],rwall:["struct","\u6DF7\u51DD\u571F\u5899","#BDB9B1","Concrete wall"],pit:["struct","\u5939\u5C42/\u5751","#A5A196","Pit / basement"],stair:["struct","\u697C\u68AF","#C8C4BC","Stair"],ped:["struct","\u8BBE\u5907\u57FA\u7840","#B9B5AC","Plinth / base"],blind:["struct","\u57AB\u5C42","#9F9A90","Blinding"],wall:["arch","\u5916\u5899","#E6D9BF","External wall"],iwall:["arch","\u5185\u5899","#EDE6D8","Internal wall"],parapet:["arch","\u5973\u513F\u5899","#E6D9BF","Parapet"],coping:["arch","\u538B\u9876","#DCD6CB","Coping"],canopy:["arch","\u96E8\u7BF7","#D7D3CB","Canopy"],roof:["arch","\u5C4B\u9762","#CFC9BE","Roof"],ramp:["arch","\u5761\u9053\u53F0\u9636","#BDB6A9","Ramp / steps"],rail:["arch","\u680F\u6746","#8E959C","Railing"],cladding:["arch","\u91D1\u5C5E\u677F","#DADDDF","Metal cladding"],frame:["arch","\u95E8\u7A97\u6846","#7E858C","Frame"],glass:["arch","\u73BB\u7483","#4F6F86","Glazing"],door:["arch","\u95E8","#6C747C","Door"],louver:["arch","\u767E\u53F6","#8B9298","Louvre"],rollup:["arch","\u5377\u5E18\u95E8","#A9AFB4","Roller shutter"],equip:["equip","\u8BBE\u5907","#8F9AA3","Equipment"],trench:["trench","\u7535\u7F06\u6C9F","#B8B4AB","Cable trench"],road:["road","\u9053\u8DEF","#3D4044","Road"],kerb:["road","\u8DEF\u7F18\u77F3","#D3D1CC","Kerb"],marking:["road","\u6807\u7EBF","#F2F2F2","Road marking"],paving:["road","\u94FA\u88C5","#B9A68C","Paving"],parking:["road","\u505C\u8F66\u4F4D","#5A5E63","Parking bay"],yard:["yard","\u573A\u5730","#C9BFAE","Yard"],gravel:["yard","\u788E\u77F3","#AFA79A","Gravel"],pebble:["yard","\u9E45\u5375\u77F3","#B4AA9A","Pebbles (washed gravel)"],green:["yard","\u7EFF\u5316","#7E9A62","Landscaping"],fence:["fence","\u56F4\u680F\u7F51","#9AA3A9","Fence mesh"],post:["fence","\u56F4\u680F\u67F1","#7D858C","Fence post"],gate:["fence","\u5927\u95E8","#6F7A84","Gate"],bwall:["fence","\u56F4\u5899","#D8CDB6","Boundary wall"],light:["light","\u8DEF\u706F","#B7BEC4","Street light"],lamp:["light","\u706F\u5177","#FFF4C8","Luminaire"],rod:["rod","\u907F\u96F7\u9488","#9EA6AD","Lightning rod"],drain:["drain","\u6392\u6C34\u6DF7\u51DD\u571F","#A8ABA4","Drainage"],ffc:["fire","\u6D88\u9632\u571F\u5EFA","#B7A298","Fire-fighting civil"],hyd:["fire","\u6D88\u9632\u7BA1/\u6D88\u706B\u6813/\u6C34\u70AE","#C23B2E","Fire pipe / hydrant / monitor"],sign:["fire","\u6807\u5FD7/\u8F66\u6321","#E2B23C","Sign / wheel stop"],tsign:["road","\u4EA4\u901A\u6807\u5FD7\u3001\u8F66\u6321","#C9CED2","Traffic sign / wheel stop"]},ln={...lM,...rt.categories},cM=["found","gbeam","col","beam","slab","rwall","pit","stair","ped","blind","wall","iwall","parapet","coping","canopy","roof","ramp","rail","cladding","frame","glass","door","louver","rollup","equip","trench","tcover","road","kerb","marking","parking","tsign","paving","yard","fill","gravel","pebble","green","fence","post","gate","bwall","light","lamp","cam","rod","cont","tank","drain","ffc","hyd","sign"],hM=["found","gbeam","col","beam","slab","rwall","pit","stair","ped","blind","wall","iwall","parapet","coping","canopy","roof","ramp","rail","cladding","frame","glass","door","louver","rollup","equip","trench","tcover","drain","ffc","hyd","sign","road","kerb","marking","parking","tsign","paving","yard","gravel","pebble","green","fence","post","gate","bwall","light","lamp","rod"],Yf=(rt.terrainGrid?cM:hM).filter(n=>ln[n]),mr=n=>_n()?ln[n][1]:ln[n][3],uM={arch:["arch","Architecture (walls, openings)","\u5EFA\u7B51\u5916\u89C2\uFF08\u5899\u3001\u95E8\u7A97\uFF09","#e6d9bf"],equip:["equip","Equipment (indicative)","\u8BBE\u5907\uFF08\u793A\u610F\uFF09","#8f9aa3"],trench:["trench","Cable trenches","\u7535\u7F06\u6C9F","#b8b4ab"],road:["road","Roads & kerbs","\u9053\u8DEF","#6b7179"],drain:["drain","Drainage","\u6392\u6C34","#8fa79c"],fire:["fire","Fire-fighting","\u6D88\u9632\u8BBE\u65BD","#c23b2e"],fence:["fence","Fence & gates","\u56F4\u5899/\u5927\u95E8","#9aa3a9"],rod:["rod","Lightning rods","\u907F\u96F7\u9488","#c0c8cf"]},dM=["arch","equip","trench","tcover","road","drain","fire","light","fence","rod","yard"],lo=dM.map(n=>rt.layers[n]||uM[n]).filter(([n])=>{var t;return!rt.hideEmptyDrainage||n!=="drain"||(((t=window.SITE)==null?void 0:t.parts)||[]).concat(window.BUILDINGS||[]).some(e=>(e.items||[]).some(i=>{var s;return((s=ln[i.c])==null?void 0:s[0])===n}))}),Hh=n=>n==="struct"?st("concrete"):(lo.find(t=>t[0]===n)||[n,n,n])[_n()?2:1],fM=["frame","glass","door","louver","rollup"],su=n=>/[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/.test(n||"");function Fe(n){if(_n())return n.name||n.id;let t=(n.isSite?rt.partNames[n.id]:rt.buildingNames[n.id])||n.nameEn;return t&&!su(t)?t:n.id}function Sp(n){if(!n)return"";let t=n.search(/[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/),e=(t<0?n:n.slice(0,t)).trim();return e=e.replace(/[\s(·,:;\-–~=]+$/,"").trim(),(e.match(/\(/g)||[]).length>(e.match(/\)/g)||[]).length&&(e=e.replace(/\s*\([^)]*$/,"").trim()),e}var _r=n=>_n()?n.uid:n.uidEn||(su(n.uid)?"":n.uid);function no(n){let t=rt.equipmentRows&&_r(n)?_r(n)+" \xB7 ":"";if(_n())return t+(n.n||mr(n.cat));if(n.nEn)return t+n.nEn;let e=Sp(n.n);return t+(e?mr(n.cat)+" \xB7 "+e:mr(n.cat))}function Vh(n){let t=n.dims;if(!t)return"";let e=st("d_len"),i=st("d_wid"),s=st("d_hgt");return t.k==="box"?`${Dt(t.a)} \xD7 ${Dt(t.b)} \xD7 ${Dt(t.h)}`:t.k==="bar"?`${e} ${Dt(t.L)} \xD7 ${i} ${Dt(t.w)} \xD7 ${s} ${Dt(t.h)}`:t.k==="wall"?`${e} ${Dt(t.L)} \xD7 ${st("d_thk")} ${Dt(t.t)} \xD7 ${s} ${Dt(t.h)}`:rt.elevationDetails&&t.k==="slab"?`${e} ${Dt(t.L)} \xD7 ${i} ${Dt(t.w)} \xD7 ${st("d_thk")} ${Dt(t.h)}`:t.k==="poly"?st(rt.elevationDetails&&t.tall?"d_polyH":"d_polyT",Dt(t.h)):t.k==="cyl"?`${st("d_dia")} ${Dt(t.d)}${rt.elevationDetails&&t.dt?" \u2192 "+Dt(t.dt):""} \xD7 ${s} ${Dt(t.h)}`:t.k==="pline"?st("d_plineL",Dt(t.L),Dt(t.w),Dt(t.h)):""}function pM(n,t,e){let i=l=>{let c=0,h=0,d=0,u=0;return l.forEach((f,g)=>{let x=l[(g+1)%l.length],m=Math.hypot(x[0]-f[0],x[1]-f[1]);c+=f[0]*x[1]-x[0]*f[1],h+=m,m>d&&(d=m,u=g)}),{a:Math.abs(c)/2,l:h,m:d,k:u}},s=i(n),r=(t||[]).map(i);if(!r.length&&s.m>0){let l=n[s.k],c=n[(s.k+1)%n.length],h=(c[0]-l[0])/s.m,d=(c[1]-l[1])/s.m,u=1/0,f=-1/0,g=1/0,x=-1/0;for(let _ of n){let y=_[0]*h+_[1]*d,A=_[1]*h-_[0]*d;u=Math.min(u,y),f=Math.max(f,y),g=Math.min(g,A),x=Math.max(x,A)}let m=f-u,p=x-g,v=s.a/(m*p||1);if(v>.97||m>p*4&&v>.9)return e>p?{k:"wall",L:m,t:p,h:e}:{k:"slab",L:Math.max(m,p),w:Math.min(m,p),h:e}}let o=r.reduce((l,c)=>l-c.a,s.a),a=r.reduce((l,c)=>l+c.l,s.l);return{k:"poly",h:e,tall:e>2*o/(a||1)}}function mM(n,t){let e=n.map(a=>a[0]),i=n.map(a=>a[1]),s=Math.max(...e)-Math.min(...e),r=Math.max(...i)-Math.min(...i),o=vh(n,e);return n.length===4&&o>0&&r-o<s?o>t?{k:"wall",L:s,t,h:o}:{k:"slab",L:Math.max(s,t),w:Math.min(s,t),h:o}:{k:"box",a:s,b:t,h:r}}var an=n=>(n<0?"\u2212":"+")+Math.abs(n).toFixed(2);function gM(n){if(!n.z)return[];let t=n.base+n.z[0]/1e3,e=n.base+n.z[1]/1e3,i=r=>hi(Math.round((r-n.gnd)*1e3)),s=[st("elevAbs",an(t),an(e)),st("elevRel",i(t),i(e),an(n.gnd))];return n.rec.drape||s.push(st("elevOwn",hi(n.z[0]),hi(n.z[1]),an(n.rec.z0Abs)+(n.rec.levelAssumed?st("assumed"):""))),s}var Zf={door:["Door","\u95E8"],window:["Window","\u7A97"],louver:["Louvre","\u767E\u53F6"]};function xM(n){let t=Zf[n.kind]||Zf.window,e=_n()?n.note||t[1]:t[0];return`${n.type?n.type+" ":""}${e} ${Dt(n.w)} \xD7 ${Dt(n.h)} mm`}var Na=new URLSearchParams(location.search);Sh(Na.get("lang")==="zh"?"zh":"en");var Ep;try{Ep=localStorage.getItem("rebar-viewer-theme")}catch{}xr.dataset.theme=Na.get("theme")==="light"||!Na.has("theme")&&Ep==="light"?"light":"dark";var Qe=()=>xr.dataset.theme==="light",wp=matchMedia("(pointer: coarse)").matches,oe=et("view"),Fa=et("overlay"),fr=Fa.getContext("2d"),$f=Vi(".model-viewport"),vs=Vi(".scene"),xe=new aa({canvas:oe,antialias:!0,alpha:!0,stencil:rt.terrainGrid});xe.setPixelRatio(Math.min(devicePixelRatio||1,wp?1.5:2));xe.outputColorSpace=$e;xe.toneMapping=sh;xe.toneMappingExposure=1;xe.shadowMap.enabled=!wp;xe.shadowMap.type=ih;xe.localClippingEnabled=!0;xe.setClearColor(0,0);var ru=document.createElement("div");ru.className="labels";Fa.after(ru);var Fn=new sr,_M=new ir(xe);Fn.environment=_M.fromScene(new va,.04).texture;Fn.environmentIntensity=.45;var Qt=new De(38,1,.3,8e3),yn=new nr(-1,1,1,-1,.1,8e3),Ee=Qt;Fn.add(new ua(14937590,12033914,1.1));var Ne=new pa(16774112,2.6),Aa=new U(-160,260,140).normalize();Ne.castShadow=!0;Ne.shadow.mapSize.set(4096,4096);Ne.shadow.bias=-4e-4;rt.adaptiveShadows?(Ne.shadow.normalBias=.05,xe.shadowMap.autoUpdate=!1):(Ne.position.set(-160,260,140),Ne.shadow.normalBias=.03,Object.assign(Ne.shadow.camera,{left:-230,right:230,top:160,bottom:-160,near:10,far:900}));var qa=()=>{rt.adaptiveShadows&&(xe.shadowMap.needsUpdate=!0)};Fn.add(Ne,Ne.target);function yM(n){let t=n.getCenter(new U),e=[];for(let c of[n.min.x,n.max.x])for(let h of[n.min.y,n.max.y])for(let d of[n.min.z,n.max.z])e.push(new U(c,h,d).sub(t));let i=new U().crossVectors(new U(0,1,0),Aa).normalize(),s=new U().crossVectors(Aa,i).normalize(),r=1,o=1,a=1;for(let c of e)r=Math.max(r,Math.abs(c.dot(i))),o=Math.max(o,Math.abs(c.dot(s))),a=Math.max(a,Math.abs(c.dot(Aa)));Ne.target.position.copy(t),Ne.position.copy(t).addScaledVector(Aa,a+60),Object.assign(Ne.shadow.camera,{left:-r-2,right:r+2,top:o+2,bottom:-o-2,near:10,far:2*a+120}),Ne.shadow.camera.updateProjectionMatrix(),Ne.target.updateMatrixWorld(),Ne.updateMatrixWorld();let l=2*Math.max(r,o)/4096;Ne.shadow.normalBias=l*1.3,Ne.shadow.bias=-l*.9/(2*a+110),qa()}var ui=[new U(1,0,0),new U(0,0,-1),new U(0,1,0)],Ya=["X","Y","Z"],pr=1e7,gs=[new fn(new U(1,0,0),pr),new fn(new U(-1,0,0),pr)],Mt={enabled:!1,axis:2,position:1500,thickness:300,side:"less"},ou=0;function br(){if(!Mt.enabled)return null;let n=Mt.position,t=Mt.thickness/2;return{lo:Mt.side==="less"?-1/0:Mt.side==="more"?n:n-t,hi:Mt.side==="more"?1/0:Mt.side==="less"?n:n+t}}function au(){let n=br(),t=Mt.axis;n?(n.lo===-1/0?gs[0].set(ui[t],pr):gs[0].set(ui[t],-n.lo/1e3),n.hi===1/0?gs[1].set(ui[t],pr):gs[1].set(ui[t].clone().negate(),n.hi/1e3)):(gs[0].set(ui[0],pr),gs[1].set(ui[0],pr)),ou++,qa()}var Oa=(n,t)=>ui[t].dot(n)*1e3;function gr(n){let t=br();if(!t)return!0;let e=Oa(n,Mt.axis);return e>=t.lo-1&&e<=t.hi+1}function io(n){let t=br();if(!t)return!0;let e=ui[Mt.axis],i=e.x+e.y+e.z,s=["x","y","z"][Mt.axis===0?0:Mt.axis===1?2:1],r=n.min[s]*i*1e3,o=n.max[s]*i*1e3;return r>o&&([r,o]=[o,r]),o>=t.lo-1&&r<=t.hi+1}var Tp=new Set,Sn=n=>(n.clippingPlanes=gs,n.clipShadows=!0,Tp.add(n),n),Jf=n=>Sn(Object.assign(new li({colorWrite:!1,depthWrite:!1,depthTest:!1,side:ke}),{stencilWrite:!0,stencilRef:n,stencilWriteMask:n,stencilFunc:Jo,stencilZPass:ff})),Ap=[Jf(1),Jf(2)],lu=(n,t)=>Object.assign(n,{stencilWrite:!0,stencilRef:t,stencilFuncMask:t,stencilWriteMask:0,stencilFunc:mf}),Za=lu(Sn(new li({color:9074774,side:ke,depthWrite:!1})),1);Za.stencilFunc=pf;Za.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 gl_Position.z = gl_Position.w * 0.9999999;`)};var co=[],Rp=[],Kf=rt.surfaceLift,Qr=new Map,wh={ramp:-2,stair:-1,rwall:1,beam:2,gbeam:3,ped:4,slab:5,roof:6,blind:7},jf={pebble:{size:"0.03",bulge:"2.3",heap:"0.34",round:"0.40, 0.62"},gravel:{size:"0.042",bulge:"1.2",heap:"0.16",round:"0.55, 0.85"}};function vM(n,{size:t,bulge:e,heap:i,round:s}){n.customProgramCacheKey=()=>"stone"+t,n.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPeb;`).replace("#include <project_vertex>",`#include <project_vertex>
 vPeb = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPeb;
vec3 pebT = vec3(0.0);
vec2 pebH(vec2 p) { p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
float pebN(vec2 p) { vec2 i = mod(floor(p), 512.0), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(pebH(i).x, pebH(i + vec2(1.0, 0.0)).x, f.x), mix(pebH(i + vec2(0.0, 1.0)).x, pebH(i + 1.0).x, f.x), f.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 an = abs(normalize(cross(dFdx(vPeb), dFdy(vPeb)))); bool up = an.y > 0.6, side = !up && an.x > an.z;
  vec3 U = side ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0), V = up ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
  vec2 w = up ? vPeb.xz : side ? vPeb.zy : vPeb.xy, q = w / ${t}; float px = max(length(dFdx(q)), length(dFdy(q))), px2 = px * ${t} / 0.22, shade = 0.86;
  bool facet = max(an.x, max(an.y, an.z)) < 0.96; // \u6563\u653E\u7684\u771F\u77F3\u5B50\uFF1A\u81EA\u5DF1\u6709\u5F62\u72B6\uFF0C\u4E0D\u518D\u753B\u82B1\u7EB9
  if (facet) shade = 0.8 + 0.3 * pebH(floor(q * 0.5)).x;
  else if (px < 1.2) { vec2 ce = mod(floor(q), 512.0), fr = fract(q), id = vec2(0.0), r = vec2(0.0); float d1 = 9.0, d2 = 9.0;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 g = vec2(float(i), float(j)), o = pebH(ce + g) * 0.8 + 0.1, t = fr - g - o; float d = length(t); if (d < d1) { d2 = d1; d1 = d; id = ce + g; r = t; } else if (d < d2) d2 = d; }
    float k = 1.0 - smoothstep(0.35, 1.2, px), gap = smoothstep(0.02, 0.24, d2 - d1) * (1.0 - 0.75 * smoothstep(${s}, d1)); vec2 tilt = (pebH(id + 3.0) - 0.5) * 0.5;
    shade = mix(0.86, (0.74 + 0.5 * pebH(id + 7.0).x) * mix(0.22, 1.0, gap), k); pebT += (U * (r.x * ${e} + tilt.x) + V * (r.y * ${e} + tilt.y)) * k; }
  if (up && !facet && px2 < 1.2) { vec2 h = w / 0.22; float c0 = pebN(h), e = 0.15, k2 = 1.0 - smoothstep(0.4, 1.2, px2); pebT -= (U * (pebN(h + vec2(e, 0.0)) - c0) + V * (pebN(h + vec2(0.0, e)) - c0)) / e * ${i} * k2; shade *= 1.0 + (c0 - 0.5) * 0.22 * k2; }
  diffuseColor.rgb *= shade; }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal = normalize(normal + (viewMatrix * vec4(pebT, 0.0)).xyz);`)}}function MM(n,t){var r;let e=n+"|"+(t||"");if(Qr.has(e))return Qr.get(e);let i=new Xt(t||((r=ln[n])==null?void 0:r[2])||"#cccccc"),s;if(n==="glass"?s=new Ue({color:i,roughness:.08,metalness:.65,envMapIntensity:1.6}):n==="fence"?s=new Ue({color:i,roughness:.6,metalness:.4,transparent:!0,opacity:.35,depthWrite:!1,side:ke}):n==="lamp"?s=new Ue({color:i,emissive:i,emissiveIntensity:.6}):["frame","door","louver","rollup","rail","post","gate","light","rod","cladding"].includes(n)||n==="cam"&&rt.terrainGrid?s=new Ue({color:i,roughness:.45,metalness:.55}):n==="road"?s=new Ue({color:i,roughness:.95,metalness:0}):rt.terrainGrid&&["cont","tank","hyd","sign"].includes(n)?s=new Ue({color:i,roughness:.62,metalness:.12}):n==="equip"?s=new Ue({color:i,roughness:.55,metalness:.3}):s=new Ue({color:i,roughness:.88,metalness:0}),jf[n]&&vM(s,jf[n]),wh[n]&&(s.polygonOffset=!0,s.polygonOffsetFactor=wh[n]*.02,s.polygonOffsetUnits=wh[n]),["road","yard","fill","gravel","green","paving","parking","marking"].includes(n)){s.userData.groundLike=!0;let o=n==="marking"?i.r>.8&&i.b>.7?3:2:n==="parking"?1:0;(!rt.terrainGrid||o)&&(s.polygonOffset=!0,s.polygonOffsetFactor=rt.terrainGrid||o>1?0:o?.5:1,s.polygonOffsetUnits=o?-3*o:1)}return rt.terrainGrid&&Ea.has(n)&&lu(s,2),n==="fill"&&(s.userData.fill0=i.getHex(),Cp(s)),s.userData.baseOpacity=s.opacity,s.userData.baseTransparent=s.transparent,s.userData.baseDepthWrite=s.depthWrite,Sn(s),Qr.set(e,s),s}function Cp(n){n.color.set(n.userData.fill0),Qe()||n.color.multiplyScalar(.2)}function Ip(){for(let n of Qr.values())n.userData.fill0!==void 0&&Cp(n);for(let[n,t]of Gh)n.userData.fill0!==void 0&&Pp(t)}function Pp(n){n.color.copy(bn.color),n.transparent=at.under,n.opacity=at.under?.02:1,n.depthWrite=!at.under,n.needsUpdate=!0}var Gh=new Map,Qf=new Map,tp=new Map;function ep(n){var e;let t=Gh.get(n);return t||(t=n.clone(),t.transparent=!0,t.opacity=Math.min((e=n.userData.baseOpacity)!=null?e:n.opacity,.13),t.depthWrite=!1,n.userData.fill0!==void 0&&Pp(t),Sn(t),Gh.set(n,t)),t}var bM=new Xt("#ffc94d");function SM(n){let t=Qf.get(n);return t||(t=n.clone(),t.color=n.color.clone().lerp(bM,.6),t.emissive=new Xt("#4a3300"),t.emissiveIntensity=1,t.transparent=!1,t.opacity=1,t.depthWrite=!0,t.side=ke,t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-4,Sn(t),Qf.set(n,t)),t}function Ba(n){let t=tp.get(n);return t||(t=Sn(new Ue({color:new Xt(n),roughness:.7,metalness:.1})),t.userData.baseOpacity=1,tp.set(n,t)),t}var cu=Sn(new Di({color:2830131,transparent:!0,opacity:.38})),EM=Sn(new Di({color:2830131,transparent:!0,opacity:.06,depthWrite:!1})),wM=Sn(new Di({color:2830131,transparent:!0,opacity:.015,depthWrite:!1})),TM=Sn(new Di({color:9063168,transparent:!0,opacity:.95})),Ms=window.SITE||(rt.terrainGrid?{}:{origin:rt.origin}),Xn=rt.terrainGrid?{...rt.origin,...Ms.origin||{}}:Ms.origin,Ra=ci.degToRad(rt.terrainGrid?Xn.rotDeg||0:Xn.rotDeg),cn=rt.datum,vp,Un=(vp=Ms.fence)!=null&&vp.x1?Ms.fence:rt.fence;function Lp(n,t){let e=n-Xn.E0,i=t-Xn.N0,s=e*Math.cos(Ra)+i*Math.sin(Ra),r=-e*Math.sin(Ra)+i*Math.cos(Ra);return[s,-r]}var hu=rt.terrainGrid?Wf(Ms):null,Mp,bp,en=(bp=(Mp=rt).terrainFor)==null?void 0:bp.call(Mp,{SITE:Ms,O:Xn,siteXZ:Lp,baseGround:(n,t)=>Xf(hu,n,t)}),mi=en==null?void 0:en.groundAbs,AM=rt.terrainGrid?(()=>{let n=1/0,t=-1/0;for(let e=0;e<=80;e++)for(let i=0;i<=140;i++){let s=mi(Un.x0+(Un.x1-Un.x0)*e/80,Un.y0+(Un.y1-Un.y0)*i/140);n=Math.min(n,s),t=Math.max(t,s)}return[n,t]})():null,pn=[],Vt=[],$a=[],Ja=[],Wh=[],RM=/井盖(?!板企口)|井.{0,6}盖板(?!企口|台阶)/,CM=/企口|搁盖板|封头盖|井壁|顶板|底板/,IM=n=>ln[n.c]?rt.terrainGrid&&n.c==="yard"&&/土堤/.test(n.n||"")?"fill":rt.terrainGrid&&["drain","trench","pit","ffc","slab"].includes(n.c)&&n.n&&RM.test(n.n)&&!CM.test(n.n)?"tcover":n.c:"slab",PM=new Set(rt.outlined),LM=15e3,Dp=.06,Xh=10,qh=new Map;function Yh(n){let t=1/0,e=1/0,i=-1/0,s=-1/0,r=(o,a,l=0)=>{t=Math.min(t,o-l),e=Math.min(e,a-l),i=Math.max(i,o+l),s=Math.max(s,a+l)};if(n.k==="box")r(n.x[0],n.y[0]),r(n.x[1],n.y[1]);else if(n.k==="cyl")r(n.x,n.y,n.r);else if(n.k==="poly")for(let o of n.pts)r(o[0],o[1]);else for(let o of n.p||[])r(o[0],o[1],(n.w||n.t||0)/2);return[t,e,i,s]}function DM(n){let t=n.filter(o=>{var a;return o.k==="inst"&&o.of&&((a=o.at)==null?void 0:a.length)}),e=new Map,i=[],s=[],r=o=>{let a=[1/0,1/0,-1/0,-1/0];for(let l of o)a[0]=Math.min(a[0],l[0]),a[1]=Math.min(a[1],l[1]),a[2]=Math.max(a[2],l[2]),a[3]=Math.max(a[3],l[3]);return a};for(let o of t){let a=Array.isArray(o.of)?o.of:[o.of],l=r(a.map(Yh)),c=o.ids||null,h=null;if(!c){let u=o.at.map(g=>Math.round(g[0])+","+Math.round(g[1])).join(";"),f=s.find(g=>g.sig===u&&l[0]<=g.bb[2]+3e3&&l[2]>=g.bb[0]-3e3&&l[1]<=g.bb[3]+3e3&&l[3]>=g.bb[1]-3e3);f?f.bb=r([f.bb,l]):(f={sig:u,bb:l.slice(),key:"f"+s.length},s.push(f)),h=f.key}let d=o.at.map((u,f)=>{var _;let g=c&&c[f]!=null?String(c[f]):"",x=((_=o.idsEn)==null?void 0:_[f])||"",m=g?"u|"+g:h+"|"+f,p=e.get(m),v=[l[0]+u[0],l[1]+u[1],l[2]+u[0],l[3]+u[1]];if(!p)p={uid:g,uidEn:x,bb:v,row:np(g),els:[]},e.set(m,p),i.push(p);else{let y=r([p.bb,v]);y[2]-y[0]>45e3||y[3]-y[1]>45e3?(p={uid:g,uidEn:x,bb:v,row:np(g),els:[]},i.push(p)):p.bb=y}return p});o.units=d}return i}function np(n){let t=/(?:^|[^A-Za-z0-9])([A-K])(?=[-_ .]?\d|[^A-Za-z0-9]|$)/.exec(n||"");return t?t[1]:""}var UM={bess:[[/^BAT-/,"{0} \u53F0\u7535\u6C60\u8231","battery container"],[/^BF-/,"{0} \u5757\u7B4F\u677F","raft"]],pcs:[[/^MVS-/,"{0} \u53F0","unit"]],auxtr:[[/^AUX/,"{0} \u53F0","unit"]],dg:[[/^DG-/,"{0} \u53F0\u67F4\u53D1","genset"],[/^TANK-/,"{0} \u5EA7\u6CB9\u7F50","fuel tank"]],ctrlbox:[[/^PB-/,"{0} \u53F0 0.4 kV \u914D\u7535\u7BB1","0.4 kV panel"],[/^OLDB-/,"{0} \u53F0\u7167\u660E\u63A7\u5236\u7BB1","lighting panel"]],lights:[[/^LP-/,"{0} \u6839\u706F\u6746","lighting pole"]],rods:[[/-LR\d/,"{0} \u6839\u907F\u96F7\u9488","lightning rod"]],cams:[[/^TV/,"{0} \u4E2A\u6444\u50CF\u673A\u4F4D","CCTV position"],[/-TC\d/,"{0} \u5EA7\u70ED\u6210\u50CF\u5854","thermal tower"]],ffcivil:[[/^HYD-/,"{0} \u4E2A\u6D88\u706B\u6813","hydrant"],[/^FM\d/,"{0} \u95E8\u6C34\u70AE","monitor"],[/^(S|PS)\d/,"{0} \u4E2A\u652F\u58A9","plinth"]],drainwell:[[/^(RW|SW|CW|OIL|PRV|SK)-?\d/,"{0} \u5EA7\u4E95","well / manhole"]]};function za(n,t){return(UM[n.id]||[]).map(([e,i,s])=>{let r=t.filter(o=>o.els.length&&e.test(o.uid)).length;return r?_n()?i.replace("{0}",Dt(r)):`${Dt(r)} ${s}${r>1?"s":""}`:""}).filter(Boolean).join(" \xB7 ")}function Up(n,t=!1){var L;let e={id:n.id,name:n.name||n.id,nameEn:n.nameEn||"",isSite:t,data:n,group:new Ai,elements:[],bbox:new Te,label:null,cats:new Map,groups:new Map,units:[],order:(L=n.order)!=null?L:99},i=e.group;i.name=n.id;let s={E:Xn.E0,N:Xn.N0,rotDeg:Xn.rotDeg},r=rt.terrainGrid?{...s,...n.anchor||{}}:n.anchor||s,o=rt.terrainGrid&&(n.drape===!0||t&&n.drape!==!1);e.drape=o;let[a,l]=Lp(r.E,r.N),c=ci.degToRad(rt.terrainGrid?(r.rotDeg||0)-(Xn.rotDeg||0):r.rotDeg-Xn.rotDeg),h=Math.cos(c),d=Math.sin(c),u=en==null?void 0:en.groundForRecord(n),f=(M,I)=>u(a*1e3+M*h-I*d,-l*1e3+M*d+I*h),g=null;if(rt.terrainGrid&&!o&&(g=typeof r.z0Abs=="number"&&Number.isFinite(r.z0Abs)?r.z0Abs:null,g===null)){let M=[1/0,1/0,-1/0,-1/0];for(let I of n.items||[]){let D=I.k==="inst"?null:Yh(I);D&&Number.isFinite(D[0])&&(M[0]=Math.min(M[0],D[0]),M[1]=Math.min(M[1],D[1]),M[2]=Math.max(M[2],D[2]),M[3]=Math.max(M[3],D[3]))}g=Math.round((f(Number.isFinite(M[0])?(M[0]+M[2])/2:0,Number.isFinite(M[1])?(M[1]+M[3])/2:0)+.15)*1e3)/1e3,e.levelAssumed=!0,Wh.push(n.id+" \u2192 EL. +"+g.toFixed(3))}e.z0Abs=g,i.position.set(a,!rt.terrainGrid||o?0:g-cn,l),i.rotation.y=c;let x=n.types||{},m=n.finish||{},p=new Map,v=(M,I)=>{let D=M+"|"+(I||""),O=p.get(D);return O||(O={cat:M,color:I,b:new Ni(4096)},p.set(D,O)),O.b},_=[],y=(M,I)=>{if(!rt.terrainGrid)return v(M,I);let D=M+"|"+(I||""),O=qh.get(D);return O||(O={cat:M,color:I,b:new Ni},qh.set(D,O)),_.includes(O)||(O.b.reset(),_.push(O)),O.b},A=M=>M&&typeof m[M]=="string"&&m[M][0]==="#"?m[M]:null,R=M=>(M.color?M.color[0]==="#"?M.color:A(M.color):null)||A(M.c)||(["wall","parapet"].includes(M.c)?A("wall"):null)||null,T=(M,I={})=>{var $;_=[];let D=IM(M),O=M.z?M.z[1]-M.z[0]:0,N={cat:D,dims:null,opens:null};if(M.k==="wall"){let it={wall:y(D,R(M))};for(let tt of fM)it[tt]=!rt.terrainGrid||($=M.open)!=null&&$.length?y(tt,tt==="frame"?m.frame:tt==="door"?m.door:null):null;return N.dims={k:"wall",L:Math.round(M.L0||Math.hypot(M.p[1][0]-M.p[0][0],M.p[1][1]-M.p[0][1])),t:M.t0||M.t||M.w,h:O},N.opens=(M.open||[]).map(tt=>tt.type||"?"),Uf(it,M,x,I),N}let V=y(D,R(M)),F=V.begin(),q=!t||PM.has(D);if(M.k==="box")Cf(V,M.x[0],M.x[1],M.y[0],M.y[1],M.z[0],M.z[1]),N.dims={k:"box",a:Math.round(M.x[1]-M.x[0]),b:Math.round(M.y[1]-M.y[0]),h:Math.round(O)};else if(M.k==="bar")Ge(V,M.p[0],M.p[1],M.w,M.z[0],M.z[1]),N.dims={k:"bar",L:Math.round(M.L0||Math.hypot(M.p[1][0]-M.p[0][0],M.p[1][1]-M.p[0][1])),w:M.w0||M.w,h:O};else if(M.k==="poly")Lf(V,M.pts,M.holes,M.z[0],M.z[1],q),D==="pebble"&&Pf(V,M.pts,M.holes,M.z[1]),N.dims=rt.elevationDetails?pM(M.pts,M.holes,O):{k:"poly",h:O};else if(M.k==="vpanel")If(V,M.p[0],M.p[1],M.prof,M.off,M.t,q,!M.face),N.dims=rt.elevationDetails?mM(M.prof,Math.abs(M.t)):{k:"poly",h:O};else if(M.k==="cyl")Df(V,M.x,M.y,M.r,M.z[0],M.z[1],rt.terrainGrid&&M.rt?12:M.r>1500?40:rt.terrainGrid&&M.r<160?8:16,rt.terrainGrid?q&&M.r>=200:!t,rt.terrainGrid&&M.rt||M.r),N.dims={k:"cyl",d:M.r*2,dt:M.rt?M.rt*2:0,h:O};else if(M.k==="pline"){let it=0;for(let tt=0;tt+1<M.p.length;tt++)Ge(V,M.p[tt],M.p[tt+1],M.w,M.z[0],M.z[1],0,null,0,!t||D!=="fence"),it+=Math.hypot(M.p[tt+1][0]-M.p[tt][0],M.p[tt+1][1]-M.p[tt][1]);N.dims={k:"pline",L:Math.round(it),w:M.w,h:O}}return V.end(F,I),N};if(rt.terrainGrid){i.updateMatrixWorld(!0);let M=new Te,I=new U,D=(F,q,$,it,tt,At,Y,K)=>{let dt={id:Vt.length,rec:e,cat:F.cat,layer:ln[F.cat][0],n:q.n||"",nEn:q.nEn||"",uid:(K==null?void 0:K.uid)||"",uidEn:(K==null?void 0:K.uidEn)||"",unit:K||null,z:q.z,base:At,gnd:Y,dims:F.dims,opens:F.opens,parts:[],eparts:[],box:new Te,hidden:!1,color:null,colorMeshes:null};Vt.push(dt),e.elements.push(dt),K&&K.els.push(dt);for(let{cat:ht,color:Rt,b:Ut}of _)v(ht,Rt).append(Ut,$,it,tt,dt.id);return M.isEmpty()||dt.box.copy(M).translate(I.set($,it,tt)).applyMatrix4(i.matrixWorld),dt},O=()=>{M.makeEmpty();for(let{b:F}of _)F.expandBox(M)};e.units=DM(n.items||[]);let N=new Sa;for(let F of n.items||[]){if(F.k==="inst"){if(!F.units)continue;for(let At of Array.isArray(F.of)?F.of:[F.of]){let Y={...At,c:At.c||F.c,n:At.n||F.n,nEn:At.nEn||(At.n?"":F.nEn),color:At.color||F.color},K=T(Y);O(),F.at.forEach(([dt,ht,Rt=0],Ut)=>{var k;let Nt=F.units[Ut],he=(k=Nt.g)!=null?k:Nt.g=f((Nt.bb[0]+Nt.bb[2])/2,(Nt.bb[1]+Nt.bb[3])/2),Yt=(o?he:g)+Rt/1e3,_e=D(K,Y,dt/1e3,o?Yt-cn:Rt/1e3,-ht/1e3,Yt,he,Nt);N.add(Y,K.cat,_e.id,dt,ht,(sn,$t)=>(Yt-f(sn,$t))*1e3)})}continue}let q=T(F),$=Yh(F),it=f(($[0]+$[2])/2,($[1]+$[3])/2);if(o){let At=Math.max($[2]-$[0],$[3]-$[1])>Xh*1e3,Y=(K,dt)=>f(K*1e3,-dt*1e3)-cn;if(At)for(let K of _){let dt=K.b,ht=dt.refine(Xh,K.r||(K.r=new Ni));K.b=ht,K.r=dt}for(let K of _)K.b.lift(Y)}O();let tt=D(q,F,0,0,0,o?it:g,it,null);N.add(F,q.cat,tt.id,0,0,o?null:(At,Y)=>(g-f(At,Y))*1e3)}let V=performance.now();NM(e,N.run(),f),Np+=performance.now()-V}else{let M=[];for(let I of n.items||[])if(I.k==="inst")for(let[D,O]of I.at){let N=JSON.parse(JSON.stringify(I.of));N.c=N.c||I.c,N.n=N.n||I.n,N.k==="box"?(N.x=[N.x[0]+D,N.x[1]+D],N.y=[N.y[0]+O,N.y[1]+O]):N.k==="cyl"&&(N.x+=D,N.y+=O),M.push(N)}else M.push(I);for(let I of M){let D=T(I,{eid:Vt.length}),O={id:Vt.length,rec:e,cat:D.cat,layer:ln[D.cat][0],n:I.n||"",nEn:I.nEn||"",z:I.z,dims:D.dims,opens:D.opens,parts:[],eparts:[],box:new Te,hidden:!1,color:null,colorMeshes:null};Vt.push(O),e.elements.push(O)}}let C=new Map;for(let{cat:M,color:I,b:D}of p.values()){let O=D.toGeometry();if(!O)continue;let N=MM(M,I),V=new Jt(O,N),F=ln[M][0],q=rt.terrainGrid?D.ranges:D.ranges.map(([$,it,tt])=>[$,it,tt.eid,tt.op||null]);V.userData={kind:"base",rec:e,layer:F,cat:M,baseMat:N,origIndex:O.index.array.slice(),ranges:q,cur:q},Kf[M]&&(V.position.y=Kf[M]),V.castShadow=!["yard","fill","gravel","road","marking","parking","paving","green","fence"].includes(M),V.receiveShadow=!0,i.add(V),$a.push(V);for(let $ of q)Vt[$[2]].parts.push({mesh:V,s:$[0],e:$[1],op:$[3]});D.ne&&(C.has(F)||C.set(F,[]),C.get(F).push(D))}for(let[M,I]of C){let D=I.reduce((tt,At)=>tt+At.ne,0),O=new Float32Array(D),N=0,V=[];for(let tt of I){let At=N/3;for(let Y of tt.eranges)V.push([Y[0]+At,Y[1]+At,rt.terrainGrid?Y[2]:Y[2].eid]);O.set(tt.E.subarray(0,tt.ne),N),N+=tt.ne,tt.E=null}let F=D/3,q=new Uint32Array(F);for(let tt=0;tt<F;tt++)q[tt]=tt;let $=new Re;$.setAttribute("position",new ve(O,3)),$.setIndex(new ve(q,1)),$.computeBoundingSphere();let it=new Wr($,cu);it.userData={kind:"edge",rec:e,layer:M,origIndex:q.slice(),ranges:V,cur:V},i.add(it),Ja.push(it);for(let tt of V)Vt[tt[2]].eparts.push({line:it,s:tt[0],e:tt[1]})}Fn.add(i),i.updateMatrixWorld(!0);let b=new Te,S=new U;for(let M of e.elements){if(!rt.terrainGrid){b.makeEmpty();for(let I of M.parts){let D=I.mesh.geometry.attributes.position.array,O=I.mesh.userData.origIndex,N=1/0,V=-1;for(let F=I.s;F<I.e;F++){let q=O[F];q<N&&(N=q),q>V&&(V=q)}I.v0=N,I.v1=V;for(let F=N;F<=V;F++)S.set(D[F*3],D[F*3+1],D[F*3+2]),b.expandByPoint(S)}b.isEmpty()||M.box.copy(b).applyMatrix4(i.matrixWorld)}M.box.isEmpty()||e.bbox.union(M.box),e.cats.has(M.cat)||e.cats.set(M.cat,[]),e.cats.get(M.cat).push(M)}if(rt.equipmentRows){let M=new Map;for(let D of e.units)D.row&&D.els.length&&(M.has(D.row)||M.set(D.row,[]),M.get(D.row).push(D));let I=M.size>1;if(I)for(let D of[...M.keys()].sort()){let O=M.get(D).sort((N,V)=>N.uid.localeCompare(V.uid,"en",{numeric:!0}));e.groups.set("row:"+D,{key:"row:"+D,row:D,units:O,els:O.flatMap(N=>N.els)})}for(let D of Yf){let O=(e.cats.get(D)||[]).filter(N=>{var V;return!I||!((V=N.unit)!=null&&V.row)});O.length&&e.groups.set(D,{key:D,cat:D,els:O})}e.rows=I}else for(let M of Yf)e.cats.has(M)&&e.groups.set(M,{key:M,cat:M,els:e.cats.get(M)});return pn.push(e),e}var Np=0;function NM(n,t,e){if(n.openings=t,!t.length)return;let i=new Map;for(let s of t){let r=Vt[s.id].layer;i.has(r)||i.set(r,[]),i.get(r).push(s)}for(let[s,r]of i){let o=new Ni(256),a=new Ni(256);for(let h of r){let d=o.begin(),u=h.pts.map(f=>new qt(f[0],f[1]));for(let f of Wn.triangulateShape(u,[]))o.tri(...f.map(g=>[h.pts[g][0]/1e3,0,-h.pts[g][1]/1e3]),[0,1,0]);o.end(d,h.id)}o.refine(Xh,a),a.lift((h,d)=>e(h*1e3,-d*1e3)-cn);let l=a.ranges,c=a.toGeometry();c&&Ap.forEach((h,d)=>{var g;let u=d?new Re:c;if(d){for(let x in c.attributes)u.setAttribute(x,c.attributes[x]);u.setIndex(c.index.clone()),u.boundingSphere=c.boundingSphere,u.boundingBox=c.boundingBox}let f=new Jt(u,h);if(f.renderOrder=-10,f.position.set(n.group.position.x,d?0:-Dp,n.group.position.z),f.rotation.y=n.group.rotation.y,f.userData={kind:"hole",rec:n,layer:s,origIndex:u.index.array.slice(),ranges:l,cur:l},Fn.add(f),co.push(f),!d){let x=new Jt(u,Za);x.renderOrder=5,x.position.copy(f.position),x.rotation.copy(f.rotation),x.userData={hole:f},Fn.add(x),Rp.push(x)}for(let x of l)((g=Vt[x[2]]).hparts||(g.hparts=[])).includes(f)||Vt[x[2]].hparts.push(f)})}}var Gi=[];function Ca(n,t,e,i,{els:s,box:r,size:o=0,ids:a=null,short:l=""}){let c=document.createElement("div");c.className="blabel",c.style.display="none",ru.append(c),Gi.push({div:c,kind:t,rec:n,ids:a,els:s,box:r,pts:i,live:i,size:o,text:e,short:l,shown:"",visible:!1,stay:null})}function FM(n){let t=uu+"|"+ou;if(n.liveKey===t)return n.live.length>0;let e=zt.size>0&&at.focus==="only",i=s=>(e?zt.has(s.id):Xe(s))&&io(s.box);return n.liveKey=t,n.live=io(n.box)?n.kind===1?n.pts.filter(s=>n.rec.units[s[3]].els.some(i)):n.els.some(i)?n.pts:[]:[],n.live.length>0}function Fp(){if(!rt.equipmentRows){for(let t of ho){if(t.bbox.isEmpty())continue;let e=t.bbox,i=[[(e.min.x+e.max.x)/2,e.max.y+2,(e.min.z+e.max.z)/2,0]],s=(e.max.x-e.min.x)*(e.max.z-e.min.z)*(e.max.y-e.min.y)*(t.cats.has("wall")||t.cats.has("roof")?1:.4);Ca(t,0,()=>Fe(t),i,{els:t.elements,box:e,size:s})}return}for(let t of pn){if(t.isSite||t.bbox.isEmpty())continue;let e=t.bbox,i=[...t.groups.values()].flatMap(h=>h.els),s=t.units.map((h,d)=>[h,d]).filter(([h])=>h.uid&&h.els.length);if(s.length<=3){Ca(t,0,()=>Fe(t),[[(e.min.x+e.max.x)/2,e.max.y+2,(e.min.z+e.max.z)/2,0]],{els:i,box:e,size:(e.max.x-e.min.x)*(e.max.z-e.min.z)*(e.max.y-e.min.y)*(t.cats.has("wall")||t.cats.has("roof")?1:.4)});continue}let r=new Te,o=s.map(([h,d])=>{r.makeEmpty();for(let u of h.els)r.union(u.box);return[(r.min.x+r.max.x)/2,r.max.y+1,(r.min.z+r.max.z)/2,d,(r.max.x-r.min.x)*(r.max.z-r.min.z)]}),a=o.reduce((h,d)=>h+d[0],0)/o.length,l=o.reduce((h,d)=>h+d[2],0)/o.length,c=h=>Math.hypot(h[0]-a,h[2]-l);Ca(t,1,()=>Fe(t),o.sort((h,d)=>c(h)-c(d)),{els:i,box:e,size:o.reduce((h,d)=>h+d[4],0)})}let n=pn.filter(t=>t.rows).sort((t,e)=>e.units.length-t.units.length)[0];if(n)for(let t of n.groups.values()){if(!t.row)continue;let e=new Te;for(let s of t.els)e.union(s.box);let i=e.max.x-e.min.x>=e.max.z-e.min.z;Ca(n,2,()=>st("rowName",t.row),[[i?e.min.x-4:(e.min.x+e.max.x)/2,e.max.y+1,i?(e.min.z+e.max.z)/2:e.max.z+4,0]],{els:t.els,box:e,ids:()=>t.els.filter(Xe).map(s=>s.id),short:String(t.row)})}}var Ka=matchMedia("(max-width: 767px)"),Op=()=>Ka.matches?20:23,Zh=()=>Ka.matches?11:12,ip=new Map,sp=n=>{let t=Zh()+n,e=ip.get(t);return e||(fr.save(),fr.font=`600 ${Zh()}px "Microsoft YaHei","PingFang SC",system-ui,sans-serif`,ip.set(t,e=Math.ceil(fr.measureText(n).width)+(Ka.matches?12:16)),fr.restore()),e},Bp=[...document.querySelectorAll(".toolbar,#measureResult,.view-instructions,.status b,#scaleLabel,#selectionCount,#framePanel,.nav-back,.chrome-note")];function OM(n,t){let e=oe.getBoundingClientRect(),i=o=>o.checkVisibility?o.checkVisibility({checkVisibilityCSS:!0}):o.offsetParent!==null,s=Bp.filter(i).map(o=>o.getBoundingClientRect()).filter(o=>o.width>1&&o.height>1).map(o=>[o.left-e.left,o.top-e.top,o.right-e.left,o.bottom-e.top]);if(!rt.compass)return[...s,oo(n,t)];let r=bu(n,t);return[...s,oo(n,t),...r[0]<4?[]:[r]]}var rp=new le,zp=new us,op=(n,t,e)=>Math.min(Math.max(n,t),e);function BM(n,t,e,i,s,r){let[o,a,l]=n.live[0],c=t(o,a,l);if(c&&c[0]>=0&&c[0]<=e&&c[1]>=0&&c[1]<=i)return[[c[0],c[1],0]];if(!zp.intersectsBox(n.box))return[];let h=yr(n.box).map(m=>t(m.x,m.y,m.z)),d=c;if(!d||h.includes(null)){let m=n.box.getSize(new U),p=[];for(let v=0;v<=8;v++)for(let _=0;_<=2;_++)for(let y=0;y<=8;y++){let A=t(n.box.min.x+m.x*v/8,n.box.min.y+m.y*_/2,n.box.min.z+m.z*y/8);A&&A[0]>=0&&A[0]<=e&&A[1]>=0&&A[1]<=i&&p.push(A)}if(p.length<4)return[];h.splice(0,8,...p),d=[p.reduce((v,_)=>v+_[0],0)/p.length,p.reduce((v,_)=>v+_[1],0)/p.length]}let u=h.map(m=>m[0]),f=h.map(m=>m[1]),g=[Math.max(0,Math.min(...u)),Math.max(0,Math.min(...f)),Math.min(e,Math.max(...u)),Math.min(i,Math.max(...f))];if(g[2]-g[0]<30||g[3]-g[1]<14)return[];let x=(m,p,v,_,y)=>Math.max(p,_)<=Math.min(v,y)?op(m,Math.max(p,_),Math.min(v,y)):op(m,p,v);return[[x(d[0],g[0],g[2],s/2+2,e-s/2-2),x(d[1],g[1],g[3],r/2+2,i-r/2-2),0]]}function zM(n,t,e,i){var r;let s=[];for(let o of n.live){let a=t(o[0],o[1],o[2]);if(!(!a||a[0]<20||a[0]>e-20||a[1]<12||a[1]>i-12)&&!(((r=n.stay)==null?void 0:r[2])!==o[3]&&s.some(l=>Math.hypot(l[0]-a[0],l[1]-a[1])<60))&&(s.push([a[0],a[1],o[3]]),s.length>9))break}return s}var ka=[],ap=[],lp=0;function kM(){let n=Ae(),t=Me(),e=Op(),i=[],s=rp.multiplyMatrices(Ee.projectionMatrix,Ee.matrixWorldInverse).elements,r=Ee.matrixWorldInverse.elements;zp.setFromProjectionMatrix(rp);let o=(c,h,d)=>{let u=s[3]*c+s[7]*h+s[11]*d+s[15];return u<=1e-6?null:[((s[0]*c+s[4]*h+s[8]*d+s[12])/u+1)/2*n,(1-(s[1]*c+s[5]*h+s[9]*d+s[13])/u)/2*t]};for(let c of Gi){if(!c.want||!FM(c))continue;let h=c.text(),d=sp(h),u;if(c.kind===1)u=zM(c,o,n,t);else if(c.kind===0)u=BM(c,o,n,t,d,e);else{let m=o(...c.live[0]);u=m?[[m[0],m[1],0]]:[]}if(!u.length)continue;let[f,g,x]=c.live[0];i.push({l:c,text:h,kind:c.kind,sel:c.sel,size:c.size,near:Math.round(r[2]*f+r[6]*g+r[10]*x+r[14]),w:d,sw:c.short?sp(c.short):0,anchors:u,prev:c.stay})}ka=[];let a=s.some((c,h)=>c!==ap[h]);ap=[...s],a&&(clearTimeout(lp),lp=setTimeout(Bn,200));let l=new Map(i.length?Gf(i,{W:n,H:t,h:e,ui:OM(n,t),reach:Ka.matches?110:150,stay:a?150:18}).map(c=>[c.it.l,c]):[]);for(let c of Gi){let h=l.get(c);if(c.visible!==!!h&&(c.div.style.display=(c.visible=!!h)?"":"none"),!h)continue;let d=h.short?c.short:h.it.text;c.at=[h.x,h.y],c.w=h.w,c.stay=h.stay,h.lead&&ka.push(h.lead),c.shown!==d&&(c.div.textContent=c.shown=d);let u=`translate(${Math.round(h.x-h.w/2)}px,${Math.round(h.y-e/2)}px)`;c.css!==u+h.w&&(c.css=u+h.w,c.div.style.width=h.w+"px",c.div.style.transform=u)}}function kp(n){if(ka.length){n.save(),n.lineCap="round";for(let[t,e,i]of[[3.6,3.6,Qe()?"#ffffffd9":"#0b1421d9"],[1.3,2.3,Qe()?"#3f5870":"#c9d9ea"]]){n.strokeStyle=n.fillStyle=i,n.lineWidth=t;for(let[s,r,o,a]of ka)n.beginPath(),n.moveTo(s,r),n.lineTo(o,a),n.stroke(),n.beginPath(),n.arc(s,r,e,0,Math.PI*2),n.fill()}n.restore()}}var bn=rt.terrainGrid?Sn(new Ue({color:14205853,roughness:1,metalness:0,transparent:!1,opacity:1,side:ke})):Sn(new Ue({color:14205853,roughness:1,metalness:0,transparent:!0,opacity:1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}));rt.terrainGrid&&lu(bn,1);var tn=rt.terrainGrid?qf({FENCE:Un,GRID:hu,GROUND_OUT:LM,DATUM:cn,groundMat:bn,terrain:en}):rt.makeFlatGround(bn);en&&(tn.position.y=-Dp,tn.receiveShadow=!0,tn.name="ground",en.addGround(tn,bn,cn));Fn.add(tn);var HM=performance.now();for(let n of Ms.parts||[])try{Up(n,!0)}catch(t){console.warn("site part skipped",n.id,t)}for(let n of window.BUILDINGS||[])try{Up(n)}catch(t){console.warn("building skipped",n.id,t)}qh.clear();rt.equipmentRows&&Fp();var Hp=performance.now()-HM;Wh.length&&console.info("\u8FD9\u4E9B\u5355\u4F53\u6CA1\u6709\u7ED9 \xB10.000 \u7684\u7EDD\u5BF9\u6807\u9AD8\uFF0C\u6309\u4E2D\u5FC3\u5904\u5730\u9762 +0.15 m \u653E\u7F6E\uFF1A"+Wh.join("\uFF1B"));var bs=new Te;for(let n of pn)bs.union(n.bbox);var Nn=rt.terrainGrid?new Te(new U(Un.x0/1e3,-3,-Un.y1/1e3),new U(Un.x1/1e3,6,-Un.y0/1e3)):null;if(en)for(let[n,t]of en.corners)Nn.expandByPoint(new U(n/1e3,0,-t/1e3));var ho=pn.filter(n=>!n.isSite).sort((n,t)=>n.order-t.order),Sr=pn.filter(n=>n.isSite),VM=[...ho,...Sr];en&&(()=>{tn.geometry.computeBoundingBox();let n=tn.geometry.boundingBox,t=5,e=12,i=[];for(let h of Sr)for(let{box:d}of h.elements)(d.min.x<n.min.x||d.max.x>n.max.x||d.min.z<n.min.z||d.max.z>n.max.z)&&i.push([d.min.x-e,d.max.x+e,d.min.z-e,d.max.z+e]);if(!i.length)return;let s=(h,d,u,f)=>{let g=[];for(let x=h;x>u;x-=t)g.unshift(x-t);for(let x=h;x<d-.01;x+=t)g.push(x);for(let x=d;x<=f+t;x+=t)g.push(x);return g},r=s(n.min.x,n.max.x,Math.min(...i.map(h=>h[0])),Math.max(...i.map(h=>h[1]))),o=s(n.min.z,n.max.z,Math.min(...i.map(h=>h[2])),Math.max(...i.map(h=>h[3]))),a=[];for(let h=0;h+1<o.length;h++)for(let d=0;d+1<r.length;d++){let[u,f,g,x]=[r[d],r[d+1],o[h],o[h+1]],m=(u+f)/2,p=(g+x)/2;if(!(m>n.min.x&&m<n.max.x&&p>n.min.z&&p<n.max.z||!i.some(v=>v[0]<f&&v[1]>u&&v[2]<x&&v[3]>g)))for(let[v,_]of[[u,x],[f,x],[f,g],[u,x],[f,g],[u,g]])a.push(v,mi(v*1e3,-_*1e3)-cn,_)}let l=new Re;l.setAttribute("position",new Ke(a,3)),l.computeVertexNormals();let c=new Jt(l,bn);c.receiveShadow=!0,c.name="ground-out",tn.add(c)})();var at={layers:Object.fromEntries(lo.map(([n])=>[n,!0])),soloLayer:null,bldVis:{},solo:null,edges:!0,labels:!0,under:!1,focus:"dim"},dr=n=>n==="struct"||at.layers[n]!==!1,Bi=n=>at.bldVis[n.id]!==!1&&(!at.solo||at.solo===n.id),Xe=n=>!n.hidden&&n.parts.length>0&&dr(n.layer)&&Bi(n.rec),zt=new Set,Vp=n=>n.elements.filter(Xe).map(t=>t.id),uo=n=>at.solo?[...n]:[...new Set([...n].map(t=>{var e;return(e=Vt[t])==null?void 0:e.rec}).filter(Boolean))].flatMap(Vp),uu=0,cp=!1;function Ia(n){let t=n.userData,e=t.origIndex,i=n.geometry.index,s=i.array,r=0,o=0,a=[];for(let l of t.ranges){l[0]>o&&(s.set(e.subarray(o,l[0]),r),r+=l[0]-o);let c=Vt[l[2]];!c.hidden&&(!c.color||t.kind==="hole")&&(a.push([r,r+l[1]-l[0],l[2],l[3]]),s.set(e.subarray(l[0],l[1]),r),r+=l[1]-l[0]),o=l[1]}e.length>o&&(s.set(e.subarray(o),r),r+=e.length-o),t.cur=a,n.geometry.setDrawRange(0,r),i.needsUpdate=!0}function $h(n,t,e){let i=0;for(let l of e)i+=l[1]-l[0];let s=new Uint32Array(i),r=[],o=0;for(let l of e)s.set(t.subarray(l[0],l[1]),o),r.push([o,o+l[1]-l[0],l[2],l[3]||null]),o+=l[1]-l[0];let a=new Re;for(let l in n.attributes)a.setAttribute(l,n.attributes[l]);return a.setIndex(new ve(s,1)),a.boundingSphere=n.boundingSphere,a.boundingBox=n.boundingBox,{g:a,cur:r}}function Gp(n){var e;(e=n.parent)==null||e.remove(n);let t=n.geometry;for(let i of Object.keys(t.attributes))t.deleteAttribute(i);t.dispose()}var Ha=new Set;function du(n,t){if(n.colorMeshes&&(n.colorMeshes.forEach(Gp),n.colorMeshes=null),n.color=t||null,t){Ha.add(n),n.colorMeshes=[];for(let e of n.parts){let{g:i,cur:s}=$h(e.mesh.geometry,e.mesh.userData.origIndex,[[e.s,e.e,n.id,e.op]]),r=new Jt(i,Ba(t));r.userData={kind:"color",rec:n.rec,cur:s,el:n},r.position.copy(e.mesh.position),r.castShadow=e.mesh.castShadow,r.receiveShadow=!0,e.mesh.parent.add(r),n.colorMeshes.push(r)}}else Ha.delete(n);for(let e of n.parts)Ia(e.mesh)}function fu(n,t){n.hidden=t;for(let e of n.parts)Ia(e.mesh);for(let e of n.eparts)Ia(e.line);for(let e of n.hparts||[])Ia(e)}var Pa=[];function GM(){if(Pa.splice(0).forEach(Gp),!zt.size)return;let n=at.focus==="only";if(!n&&!at.solo)return;let t=new Map;for(let i of zt){let s=Vt[i];for(let r of s.parts){let o=r.mesh.id+"|"+(s.color||""),a=t.get(o);a||(a={mesh:r.mesh,color:s.color,ranges:[]},t.set(o,a)),a.ranges.push([r.s,r.e,i,r.op])}}for(let{mesh:i,color:s,ranges:r}of t.values()){r.sort((h,d)=>h[0]-d[0]);let{g:o,cur:a}=$h(i.geometry,i.userData.origIndex,r),l=s?Ba(s):i.userData.baseMat,c=new Jt(o,n?l:SM(l));c.position.copy(i.position),c.userData={kind:"overlay",cur:a,rec:i.userData.rec},c.castShadow=i.castShadow,c.receiveShadow=!0,i.parent.add(c),Pa.push(c)}if(!at.edges&&n)return;let e=new Map;for(let i of zt)for(let s of Vt[i].eparts){let r=e.get(s.line);r||(r=[],e.set(s.line,r)),r.push([s.s,s.e,i])}for(let[i,s]of e){s.sort((l,c)=>l[0]-c[0]);let{g:r,cur:o}=$h(i.geometry,i.userData.origIndex,s),a=new Wr(r,n?cu:TM);a.userData={kind:"overlayEdge",cur:o},i.parent.add(a),Pa.push(a)}}function Wp(){for(let a of[...zt])Xe(Vt[a])||zt.delete(a);if(!at.solo)for(let a of uo(zt))zt.add(a);let n=zt.size>0,t=n&&at.focus==="only",e=n&&!at.solo,i=e&&!t,s=new Set(e?[...zt].map(a=>Vt[a].rec):[]),r=i?s:new Set;for(let a of $a){let l=a.userData;a.visible=!t&&dr(l.layer)&&Bi(l.rec),a.material=n&&!r.has(l.rec)?ep(l.baseMat):l.baseMat}for(let a of co)a.visible=dr(a.userData.layer)&&Bi(a.userData.rec)&&(!e||s.has(a.userData.rec)||a.material!==Ap[0]);for(let a of Ja)a.visible=!t&&at.edges&&dr(a.userData.layer)&&Bi(a.userData.rec),a.material=n&&!r.has(a.userData.rec)?i?wM:EM:cu;for(let a of Ha)for(let l of a.colorMeshes)l.visible=!t&&Xe(a),l.material=n&&!zt.has(a.id)?ep(Ba(a.color)):Ba(a.color);for(let a of Gi)a.want=at.labels&&Bi(a.rec)&&(a.kind<2||dr("equip"));qa(),tn.visible=dr("yard")&&!at.solo;let o=at.under;if(o!==cp){cp=o;for(let a of Qr.values())a.userData.groundLike&&(a.transparent=o||a.userData.baseTransparent,a.opacity=o?a.userData.fill0!==void 0?.02:.28:a.userData.baseOpacity,a.depthWrite=o?!1:a.userData.baseDepthWrite,a.needsUpdate=!0);rt.terrainGrid&&(bn.transparent=o),bn.opacity=o?.22:1,bn.depthWrite=!o,bn.needsUpdate=!0,Ip()}for(let a of Rp)a.visible=a.userData.hole.visible&&tn.visible&&!o&&!Mt.enabled;uu++}function qe({tree:n=!0}={}){Wp(),GM(),nm(),n&&pb(),tm(),Bn()}var so=new U(0,1,0),ja=1,pu=new U(.55,.62,.75).normalize(),hp={top:{dir:[0,-1,0],up:[0,0,-1]},bottom:{dir:[0,1,0],up:[0,0,-1]},front:{dir:[0,0,-1],up:[0,1,0]},back:{dir:[0,0,1],up:[0,1,0]},left:{dir:[1,0,0],up:[0,1,0]},right:{dir:[-1,0,0],up:[0,1,0]}},ct={mode:"iso",target:new U,halfH:120},Ae=()=>oe.clientWidth||1,Me=()=>oe.clientHeight||1;function Qa(n){let t=hp[n]||hp.top,e=new U(...t.dir),i=new U(...t.up);return{dir:e,up:i,right:new U().crossVectors(e,i).normalize()}}function Ss(){tn.userData.skirt&&(tn.userData.skirt.visible=ct.mode==="iso");let n=Ae(),t=Me();if(ct.mode==="iso"){Ee=Qt,Qt.aspect=n/t,Qt.up.copy(so),Qt.lookAt(ct.target);let e=Qt.position.distanceTo(ct.target);Qt.near=Math.max(Math.min(.05,e*.2),e/rt.nearDivisor,bs.isEmpty()?0:Math.min(bs.distanceToPoint(Qt.position)*.6,(Qt.position.y+.06)*.8)),Qt.far=rt.terrainGrid?Math.max(1500,e*3+1200):Math.max(4e3,e*6),Qt.updateProjectionMatrix(),Qt.updateMatrixWorld()}else{Ee=yn;let{dir:e,up:i}=Qa(ct.mode),s=n/t;yn.left=-ct.halfH*s,yn.right=ct.halfH*s,yn.top=ct.halfH,yn.bottom=-ct.halfH,yn.up.copy(i),yn.position.copy(ct.target).addScaledVector(e,-3e3),yn.lookAt(ct.target),yn.near=.1,yn.far=8e3,yn.updateProjectionMatrix(),yn.updateMatrixWorld()}}function Er(n=Ee){n.updateMatrixWorld();let t=n.matrixWorld.elements;return{right:new U(t[0],t[1],t[2]),up:new U(t[4],t[5],t[6]),back:new U(t[8],t[9],t[10])}}function Xi(){return ct.mode==="iso"?2*Qt.position.distanceTo(ct.target)*Math.tan(ci.degToRad(Qt.fov/2))/Me():2*ct.halfH/Me()}function fo(){return{mode:ct.mode,pos:Qt.position.clone(),target:ct.target.clone(),halfH:ct.halfH}}function Yn(n){let t=n.mode!==ct.mode;ct.mode=n.mode,Qt.position.copy(n.pos),ct.target.copy(n.target),ct.halfH=n.halfH,Ss(),t&&(tl(),Yi()),Bn()}var to=0,WM=n=>1-(1-n)**3,XM=n=>n*n*(3-2*n);function qi(){to&&(cancelAnimationFrame(to),to=0)}function Jh(n,t,e=WM){qi(),n.mode!==ct.mode&&(ct.mode=n.mode,Ss(),tl(),Yi());let i=fo();if(!t||matchMedia("(prefers-reduced-motion: reduce)").matches){Yn(n);return}let s=performance.now(),r=o=>{let a=Math.min(1,(o-s)/t),l=e(a);Qt.position.lerpVectors(i.pos,n.pos,l),ct.target.lerpVectors(i.target,n.target,l),ct.halfH=Math.exp(Math.log(i.halfH)+(Math.log(n.halfH)-Math.log(i.halfH))*l),Ss(),nl(),to=a<1?requestAnimationFrame(r):0};to=requestAnimationFrame(r)}function ki(){let n=new Te;if(at.solo){let t=pn.find(e=>e.id===at.solo);t&&n.copy(t.bbox)}else{if(rt.terrainGrid&&pn.every(Bi)){let t=Nn.clone();return t.extra=qM(),t}for(let t of ho)Bi(t)&&n.union(t.bbox);if(!n.isEmpty())n.min.x-=18,n.max.x+=18,n.min.z-=18,n.max.z+=18;else for(let t of Sr)Bi(t)&&n.union(t.bbox)}return n.isEmpty()?rt.terrainGrid?Nn.clone():n.set(new U(-150,0,-80),new U(150,20,80)):n}var jr=null;function qM(){if(jr)return jr;jr=[];for(let n of Sr)for(let t of n.elements){let e=t.box;(e.min.x<Nn.min.x-1||e.max.x>Nn.max.x+1||e.min.z<Nn.min.z-1||e.max.z>Nn.max.z+1)&&jr.push(new U(e.min.x,e.max.y,e.min.z),new U(e.max.x,e.max.y,e.min.z),new U(e.min.x,e.max.y,e.max.z),new U(e.max.x,e.max.y,e.max.z))}return jr}function yr(n){let{min:t,max:e}=n;return[[t.x,t.y,t.z],[e.x,t.y,t.z],[t.x,e.y,t.z],[e.x,e.y,t.z],[t.x,t.y,e.z],[e.x,t.y,e.z],[t.x,e.y,e.z],[e.x,e.y,e.z]].map(i=>new U(...i))}function On(){let n=oe.getBoundingClientRect(),t=vs.getBoundingClientRect(),e=[Math.max(n.left,t.left)+8,Math.max(n.top,t.top)+8,Math.min(n.right,t.right)-8,Math.min(n.bottom,t.bottom)-8],i=[...document.querySelectorAll("header,.toolbar,.status,aside,#selectionCount,.touch-dock,#framePanel,.chrome-legend,#measureResult,.nav-back")].filter(f=>f.checkVisibility?f.checkVisibility({checkVisibilityCSS:!0}):f.offsetParent!==null).map(f=>{let g=f.getBoundingClientRect();return[g.left-5,g.top-5,g.right+5,g.bottom+5]});for(let f of[oo(Ae(),Me()),...rt.compass?[bu(Ae(),Me())]:[]])i.push([f[0]+n.left,f[1]+n.top,f[2]+n.left,f[3]+n.top]);let s=i.map(([f,g,x,m])=>[Math.max(f,e[0]),Math.max(g,e[1]),Math.min(x,e[2]),Math.min(m,e[3])]).filter(([f,g,x,m])=>x-f>1&&m-g>1),r=[...new Set([e[0],e[2],...s.flatMap(f=>[f[0],f[2]])])].sort((f,g)=>f-g),o=[...new Set([e[1],e[3],...s.flatMap(f=>[f[1],f[3]])])].sort((f,g)=>f-g),a=e,l=-1;for(let f=0;f<r.length;f++)for(let g=f+1;g<r.length;g++)for(let x=0;x<o.length;x++)for(let m=x+1;m<o.length;m++){let[p,v,_,y]=[r[f],o[x],r[g],o[m]],A=(_-p)*(y-v);A<=l||s.some(R=>R[0]<_&&R[2]>p&&R[1]<y&&R[3]>v)||(a=[p,v,_,y],l=A)}let[c,h,d,u]=a;return{x:c-n.left,y:h-n.top,width:Math.max(1,d-c),height:Math.max(1,u-h)}}function wr(n,t,e=On(),i=.88){let s=n.getCenter(new U),r=t.clone().negate().normalize(),o=new U().crossVectors(r,so);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize();let a=new U().crossVectors(o,r).normalize(),l=Ae(),c=Me(),h=Math.tan(ci.degToRad(Qt.fov/2)),d=h*(e.height*i/c),u=h*(l/c)*(e.width*i/l),f=1;for(let A of yr(n)){let R=A.clone().sub(s),T=Math.abs(R.dot(o)),C=Math.abs(R.dot(a)),b=R.dot(r);f=Math.max(f,T/u-b,C/d-b)}f=Math.min(Math.max(f,3),3e3);let g=(e.x+e.width/2)/l*2-1,x=-((e.y+e.height/2)/c*2-1),m=s.clone().addScaledVector(o,-g*f*h*(l/c)).addScaledVector(a,-x*f*h),p=t.clone().normalize(),v=m.clone().addScaledVector(p,f),_=new De(Qt.fov,l/c,.1,1e4),y=yr(n).concat(n.extra||[]);for(let A=0;A<4;A++){_.position.copy(v),_.up.copy(so),_.lookAt(m),_.updateMatrixWorld(),_.updateProjectionMatrix();let R=1/0,T=1/0,C=-1/0,b=-1/0,S=!1;for(let F of y){if(F.clone().applyMatrix4(_.matrixWorldInverse).z>=-.01){S=!0;break}let q=F.clone().project(_),$=(q.x+1)/2*l,it=(1-q.y)/2*c;R=Math.min(R,$),C=Math.max(C,$),T=Math.min(T,it),b=Math.max(b,it)}if(S)break;let L=Math.max((C-R)/(e.width*i),(b-T)/(e.height*i)),M=v.distanceTo(m),I=2*M*h/c,D=e.x+e.width/2-(R+C)/2,O=e.y+e.height/2-(T+b)/2,N=o.clone().multiplyScalar(-D*I).addScaledVector(a,O*I);m.add(N);let V=Math.min(Math.max(M*L,3),3e3);if(v.copy(m).addScaledVector(p,V),Math.abs(L-1)<.01&&Math.hypot(D,O)<1)break}return{mode:"iso",pos:v,target:m,halfH:ct.halfH}}function mu(n,t,e=On(),i=.9){var p;let{right:s,up:r}=Qa(t),o=n.getCenter(new U),a=Ae(),l=Me(),c=a/l,h=.5,d=.5,u=yr(n).concat(n.extra||[]);if((p=n.extra)!=null&&p.length){let v=[s,r].map(_=>{let y=u.map(A=>A.dot(_));return(Math.max(...y)+Math.min(...y))/2-o.dot(_)});o.addScaledVector(s,v[0]).addScaledVector(r,v[1])}for(let v of u){let _=v.clone().sub(o);h=Math.max(h,Math.abs(_.dot(s))),d=Math.max(d,Math.abs(_.dot(r)))}let f=Math.min(3e3,Math.max(d/(e.height*i/l),h/(c*e.width*i/a))),g=(e.x+e.width/2)/a*2-1,x=-((e.y+e.height/2)/l*2-1),m=o.clone().addScaledVector(s,-g*f*c).addScaledVector(r,-x*f);return{mode:t,pos:Qt.position.clone(),target:m,halfH:f}}function po(n,{keepCut:t=!1}={}){qi(),n==="iso"&&!t&&Mt.enabled&&(Mt.enabled=!1,au(),rl()),Ts();let e=ki(),i=n==="iso"?wr(e,pu,On(),ja):mu(e,n,On(),.96);ct.mode=n,Yn(i),tl(),Yi(),We==="views"&&nn(""),gu()}function Xp(){let n=ki();if(ct.mode==="iso"){let t=Qt.position.clone().sub(ct.target).normalize();Yn(wr(n,t,On(),ja))}else Yn(mu(n,ct.mode,On(),.96))}function tl(){for(let n of document.querySelectorAll("[data-view]"))n.setAttribute("aria-pressed",String(n.dataset.view===ct.mode));et("direction").value=ct.mode==="iso"?"iso":ct.mode}function zi(n,t){let e=Xi(),{right:i,up:s}=Er(),r=i.multiplyScalar(-n*e).addScaledVector(s,t*e);ct.target.add(r),ct.mode==="iso"&&Qt.position.add(r),Ss(),Bn()}function ys(n,t,e=ct.target){if(ct.mode!=="iso")return;let{right:i}=Er(Qt),s=new Pn().setFromAxisAngle(so,-n*.008),r=s.clone().multiply(new Pn().setFromAxisAngle(i,-t*.008)),a=Qt.position.clone().sub(ct.target).applyQuaternion(r).angleTo(so),l=at.under?Math.PI-.05:Math.PI/2-.01;(a<.02||a>l)&&(r=s);let c=e.clone();Qt.position.sub(c).applyQuaternion(r).add(c),ct.target.sub(c).applyQuaternion(r).add(c),Ss(),Bn()}var vr=(n,t)=>new qt(n/Ae()*2-1,-(t/Me())*2+1);function YM(n,t){let e=new ms;e.setFromCamera(vr(n,t),Ee);let i=Er().back,s=new fn().setFromNormalAndCoplanarPoint(i,ct.target);return e.ray.intersectPlane(s,new U)||ct.target.clone()}var up=new ms;function qp(n,t){up.setFromCamera(vr(n,t),Ee);let{origin:e,direction:i}=up.ray;if(i.y>-.02)return null;let s=mi(e.x*1e3,-e.z*1e3)-cn;if(e.y<s)return null;let r=new U;s=mi(ct.target.x*1e3,-ct.target.z*1e3)-cn;for(let o=0;o<5;o++)r.copy(e).addScaledVector(i,(s-e.y)/i.y),s=mi(r.x*1e3,-r.z*1e3)-cn;return r.x>Nn.min.x-60&&r.x<Nn.max.x+60&&r.z>Nn.min.z-60&&r.z<Nn.max.z+60?r:null}var dp=.05,Kh={t:-1e9,depth:0};function ZM(n,t){let e=new ms;e.setFromCamera(vr(n,t),Ee);let{origin:i,direction:s}=e.ray,r=Er().back.negate();if(performance.now()-Kh.t<300)return i.clone().addScaledVector(s,Kh.depth/s.dot(r));let o=Va(n,t),a=null;return tn.visible?rt.terrainGrid?a=qp(n,t):s.y<-.002&&i.y>-.06&&(a=i.clone().addScaledVector(s,(-.06-i.y)/s.y)):a=null,o&&(!a||at.under||i.distanceTo(o.point)<=i.distanceTo(a)+.3||(fi.setFromCamera(vr(n,t),Ee),fi.intersectObjects(co.filter(c=>c.visible),!1).length>0))?o.point.clone():a&&i.distanceTo(a)<2500?a:YM(n,t)}function Es(n,t=Ae()/2,e=Me()/2){if(ct.mode==="iso"){let i=ZM(t,e),s=Er().back.negate(),r=Qt.position.distanceTo(i),o=1/n;n>1?o=Math.min(1,Math.max(o,dp/r)):r*o>3e3&&(o=Math.max(1,3e3/r)),Qt.position.sub(i).multiplyScalar(o).add(i);let a=Math.max(dp/2,i.clone().sub(Qt.position).dot(s));ct.target.copy(Qt.position).addScaledVector(s,a),Kh={t:performance.now(),depth:a}}else{let{right:i,up:s}=Qa(ct.mode),r=Ae()/Me(),o=t/Ae()*2-1,a=-(e/Me()*2-1),l=ct.target.clone().addScaledVector(i,o*ct.halfH*r).addScaledVector(s,a*ct.halfH);ct.halfH=Math.min(3e3,Math.max(.02,ct.halfH/n)),ct.target.copy(l).addScaledVector(i,-o*ct.halfH*r).addScaledVector(s,-a*ct.halfH)}Ss(),Bn()}function Yp(n){let t=n.clone().project(Ee),e=ct.mode!=="iso"||n.clone().applyMatrix4(Ee.matrixWorldInverse).z<0;return[(t.x+1)/2*Ae(),(1-t.y)/2*Me(),e]}var ro=null;function Zp(n=!1){(n||!ro)&&(ro=fo(),et("navBack").hidden=!1)}function gu(){ro=null,et("navBack").hidden=!0}function el(n=zt){let t=new Te;for(let e of n)t.union(Vt[e].box);return t}function xu(n,t=!0){if(n.isEmpty())return;let e=On();if(e.width<=0||e.height<=0)return;let i=yr(n).map(Yp),s=i.every(T=>T[2]),r=[Math.min(...i.map(T=>T[0])),Math.min(...i.map(T=>T[1]))],o=[Math.max(...i.map(T=>T[0])),Math.max(...i.map(T=>T[1]))],a=[o[0]-r[0],o[1]-r[1]],l=e.width*.04,c=e.height*.04;if(s&&r[0]>=e.x+l&&o[0]<=e.x+e.width-l&&r[1]>=e.y+c&&o[1]<=e.y+e.height-c&&Math.max(a[0],a[1])>=Math.min(e.width,e.height)*.08)return;Zp();let h=t?350:0,d=ct.mode==="iso"&&!Mt.enabled;if((!d||!s)&&!d){let T=e.x+e.width/2-(r[0]+o[0])/2,C=e.y+e.height/2-(r[1]+o[1])/2,b=Xi(),{right:S,up:L}=Er(),M=S.multiplyScalar(-T*b).addScaledVector(L,C*b),I=fo();I.target.add(M),I.mode==="iso"&&I.pos.add(M),Jh(I,h);return}let u=Qt.position.clone().sub(ct.target).normalize(),f=wr(n,u,e),g=Qt.position.distanceTo(ct.target),x=f.pos.distanceTo(f.target),m=6/(2*Math.tan(ci.degToRad(Qt.fov/2))),p=g/Math.max(x,m),v=s&&a[0]<=e.width*.98&&a[1]<=e.height*.98,_=p>=.7&&p<=1.4&&v?g:Math.max(x,m),y=f,A=_/x,R=n.getCenter(new U);y.target.sub(R).multiplyScalar(A).add(R),y.pos.copy(y.target).addScaledVector(u,_),Jh(y,h)}xu.mark="/*jump-b2*/";function $p(){if(!zt.size)return;let n=el();if(n.isEmpty())return;Zp(),ct.mode!=="iso"&&Ts();let t=n.getSize(new U),e=t.x>=t.z?new U(.45,.62,.85):new U(.85,.62,.45),i=wr(n,e.normalize(),On(),.8),s=6/(2*Math.tan(ci.degToRad(Qt.fov/2))),r=i.pos.distanceTo(i.target);if(r<s){let o=n.getCenter(new U);i.target.sub(o).multiplyScalar(s/r).add(o),i.pos.copy(i.target).addScaledVector(e,s)}Jh(i,600,XM)}var fi=new ms;function fp(n,t){let e=0,i=n.length-1;for(;e<=i;){let s=e+i>>1,r=n[s];if(t<r[0])i=s-1;else if(t>=r[1])e=s+1;else return r}return null}function $M(n,t){fi.setFromCamera(vr(n,t),Ee);let e=zt.size&&at.focus==="only",i=[];if(!e)for(let r of $a)r.visible&&i.push(r);for(let r of Pa)r.isMesh&&i.push(r);for(let r of Ha)if(!e)for(let o of r.colorMeshes)o.visible&&i.push(o);let s=fi.intersectObjects(i,!1);for(let r of s){if(!gr(r.point))continue;let o=fp(r.object.userData.cur,r.faceIndex*3);if(o&&Xe(Vt[o[2]]))return{el:Vt[o[2]],op:o[3],point:r.point}}if(!e&&at.edges){fi.params.Line.threshold=Xi()*5;let r=Ja.filter(o=>o.visible);for(let o of fi.intersectObjects(r,!1)){if(!gr(o.point))continue;let a=fp(o.object.userData.cur,o.index);if(a&&Xe(Vt[a[2]]))return{el:Vt[a[2]],op:null,point:o.point}}}return null}var JM=new le,pp=new cs,Th=new U,Ah=new U,KM=new U,vn=new U,Rh=new Te;function Va(n,t){if(!rt.indexedPick)return $M(n,t);fi.setFromCamera(vr(n,t),Ee);let e=fi.ray,i=ct.mode==="iso"?Qt.near:0,s=zt.size&&at.focus==="only",r=f=>Xe(f)&&(!s||zt.has(f.id))&&!f.box.isEmpty(),o=[];for(let f of Vt)if(r(f)){if(f.box.containsPoint(e.origin)){o.push([0,f]);continue}e.intersectBox(f.box,vn)&&o.push([vn.distanceTo(e.origin),f])}o.sort((f,g)=>f[0]-g[0]);let a=null,l=1/0,c=null,h=1/0,d=fi.intersectObjects(co.filter(f=>f.visible),!1).length>0;for(let[f,g]of o){if(f>l)break;let x=Ea.has(g.cat);if(!(x&&(d||f>h)))for(let m of g.parts){let p=m.mesh.geometry.attributes.position.array,v=m.mesh.userData.origIndex,_=m.mesh.matrixWorld;pp.copy(e).applyMatrix4(JM.copy(_).invert());let y=m.mesh.userData.baseMat.side!==ke;for(let A=m.s;A<m.e;A+=3){if(!pp.intersectTriangle(Th.fromArray(p,v[A]*3),Ah.fromArray(p,v[A+1]*3),KM.fromArray(p,v[A+2]*3),y,vn))continue;vn.applyMatrix4(_);let R=vn.distanceTo(e.origin);if(R<i||R>=(x?h:l)||!gr(vn))continue;let T={el:g,op:m.op,point:vn.clone()};x?(h=R,c=T):(l=R,a=T)}}}let u=null;if(tn.visible&&!bn.transparent){let f=qp(n,t);if(f&&gr(f)&&!d){let g=f.distanceTo(e.origin);u=x=>x.distanceTo(e.origin)>g+.2&&x.y<mi(x.x*1e3,-x.z*1e3)-cn-.07,a&&u(a.point)&&(a=null)}}if(c&&(!a||h<l&&!at.under))return c;if(a)return a;if(!s&&at.edges){let f=Xi()*5,g=f*f;l=1/0;for(let x of Vt)if(!(!x.eparts.length||!r(x))&&(Rh.copy(x.box).expandByScalar(f),!(!Rh.containsPoint(e.origin)&&!e.intersectBox(Rh,vn))))for(let m of x.eparts){let p=m.line.geometry.attributes.position.array,v=m.line.matrixWorld;for(let _=m.s;_+1<m.e;_+=2){Th.fromArray(p,_*3).applyMatrix4(v),Ah.fromArray(p,_*3+3).applyMatrix4(v);let y=e.distanceSqToSegment(Th,Ah,null,vn);y<g&&gr(vn)&&!(u!=null&&u(vn))&&(g=y,a={el:x,op:null,point:vn.clone()})}}}return a}function Ch(n,t,e,i){let s=0,r=1;for(let o=0;o<2;o++){let a=t[o]-n[o];if(!a){if(n[o]<e[o]||n[o]>i[o])return!1;continue}let l=(e[o]-n[o])/a,c=(i[o]-n[o])/a;if(s=Math.max(s,Math.min(l,c)),r=Math.min(r,Math.max(l,c)),s>r)return!1}return!0}function jM(n,t,e,i){let s=(l,c,h)=>(l[0]-h[0])*(c[1]-h[1])-(c[0]-h[0])*(l[1]-h[1]),r=s(n,t,e),o=s(n,e,i),a=s(n,i,t);return!((r<0||o<0||a<0)&&(r>0||o>0||a>0))}function Jp(n,t){if(at.solo)return Ih(n,t,Vt);let e=[],i=[];for(let r of Vt)(r.rec.isSite?e:i).push(r);let s=Ih(n,t,i,!0);return uo(s.length?s:Ih(n,t,e,!0))}function Ih(n,t,e,i=!1){let s=[Math.min(n[0],t[0]),Math.min(n[1],t[1])],r=[Math.max(n[0],t[0]),Math.max(n[1],t[1])],o=i||t[0]<n[0],a=new Set,l=Ae(),c=Me();Ee.updateMatrixWorld();let h=new le().multiplyMatrices(Ee.projectionMatrix,Ee.matrixWorldInverse),d=new le,u=new re,f=new U,g=zt.size&&at.focus==="only",x=br(),m=(A,R,T,C)=>(u.set(A,R,T,1).applyMatrix4(C),u.w<=1e-6?null:[(u.x/u.w+1)/2*l,(1-u.y/u.w)/2*c]),p=A=>A[0]>=s[0]&&A[0]<=r[0]&&A[1]>=s[1]&&A[1]<=r[1],v=[(s[0]+r[0])/2,(s[1]+r[1])/2],_=[],y=A=>{_.push(A.id),i&&a.add(A.rec)};for(let A of e){if(a.has(A.rec)||!Xe(A)||g&&!zt.has(A.id)||A.box.isEmpty()||x&&!io(A.box))continue;let T=yr(A.box).map(M=>m(M.x,M.y,M.z,h)).filter(Boolean);if(!T.length)continue;let C=[Math.min(...T.map(M=>M[0])),Math.min(...T.map(M=>M[1]))],b=[Math.max(...T.map(M=>M[0])),Math.max(...T.map(M=>M[1]))];if(b[0]<s[0]||C[0]>r[0]||b[1]<s[1]||C[1]>r[1])continue;if(T.length===8&&!x&&C[0]>=s[0]&&b[0]<=r[0]&&C[1]>=s[1]&&b[1]<=r[1]){y(A);continue}let L=!o;t:for(let M of A.parts){d.multiplyMatrices(h,M.mesh.matrixWorld);let I=M.mesh.geometry.attributes.position.array,D=M.mesh.userData.origIndex,O=M.mesh.matrixWorld,N=V=>!x||gr(f.set(I[V],I[V+1],I[V+2]).applyMatrix4(O));if(o)for(let V=M.s;V<M.e;V+=3){let F=D[V]*3,q=D[V+1]*3,$=D[V+2]*3;if(x&&!N(F)&&!N(q)&&!N($))continue;let it=m(I[F],I[F+1],I[F+2],d),tt=m(I[q],I[q+1],I[q+2],d),At=m(I[$],I[$+1],I[$+2],d);if(!(!it||!tt||!At)&&(Ch(it,tt,s,r)||Ch(tt,At,s,r)||Ch(At,it,s,r)||jM(v,it,tt,At))){L=!0;break t}}else for(let V=M.s;V<M.e;V++){let F=D[V]*3;if(!N(F))continue;let q=m(I[F],I[F+1],I[F+2],d);if(!q||!p(q)){L=!1;break t}}}L&&y(A)}return _}var jh=null;function qn(n,{jump:t=!1,animate:e=!0}={}){Ua=jh,jh=null,zt.clear();for(let i of uo(n)){let s=Vt[i];s&&Xe(s)&&zt.add(i)}qe(),t&&zt.size&&xu(el(),e)}function Qh(n,t){let e=t.ctrlKey||t.metaKey||t.shiftKey?new Set(zt):new Set;for(let i of uo(n))t.shiftKey?e.delete(i):e.add(i);qn(e)}function Tr(){qn([])}function La(n,t={}){Ru(Vp(n),t),We==="layers"&&nn("")}var Pe=et("measureMode"),Hi=et("measureResult"),Ph={linear:2,aligned:2,angle:3},Mn=[],Se=null,gi=null,_u=()=>ct.mode!=="iso";function Ts(){Mn=[],Se=null,Hi.textContent="",Zn()}function Yi(){let n=_u();Pe.disabled=!n,et("measureClear").disabled=!n,Pe.title=n?st("m_enabled"):st("m_disabled"),n||(Pe.value="",Mn=[],Se=null,gi=null,Hi.textContent="");let t=!!Pe.value;vs.dataset.measuring=String(t);let e=et("openMeasure");e.disabled=!n,e.title=n?st("measureAria"):st("d_measureOff"),e.setAttribute("aria-pressed",String(t||We==="measure")),!n&&We==="measure"&&nn(""),t&&!Hi.textContent&&(Hi.textContent=Pe.value==="angle"?st("m_hintAngle"):Pe.value==="linear"?st("m_hintLinear"):st("m_hint2")),oe.style.cursor=t?"crosshair":""}function yu(){Pe.value="",gi=null,Ts(),Yi(),nn("")}function Ar(){return Qa(ct.mode)}function vu(n,t){let{right:e,up:i}=Ar(),s=Ae()/Me(),r=n/Ae()*2-1,o=-(t/Me()*2-1),a=ct.target.clone().addScaledVector(e,r*ct.halfH*s).addScaledVector(i,o*ct.halfH);return[a.dot(e),a.dot(i)]}function QM([n,t]){let{right:e,up:i}=Ar();if(Math.abs(i.y)<.5){let o=e.clone().multiplyScalar(n).addScaledVector(i,t);return st("gndAt",an(mi(o.x*1e3,-o.z*1e3)))}let s=t/i.y+cn,r="EL. "+an(s);if(Mt.enabled&&Mt.axis<2&&Math.abs(Mt.axis===0?e.x:e.z)<.01){let o=e.clone().multiplyScalar(n),a=Mt.axis===0?Mt.position:o.x*1e3,l=Mt.axis===1?Mt.position:-o.z*1e3;r+=st("aboveG",hi(Math.round((s-mi(a,l))*1e3)))}return r}function Oi(n,t){let{right:e,up:i}=Ar(),s=Ae()/Me(),r=n-ct.target.dot(e),o=t-ct.target.dot(i);return[(r/(ct.halfH*s)+1)/2*Ae(),(1-o/ct.halfH)/2*Me()]}var _s=null;function tb(){let n=ct.mode+"|"+uu+"|"+ou+"|"+zt.size;if(_s&&_s.key===n)return _s;let{right:t,up:e}=Ar(),i=br(),s=zt.size&&at.focus==="only",r=[],o=new U,a=new U;for(let u of Vt){if(!Xe(u)||!u.eparts.length||s&&!zt.has(u.id)||i&&!io(u.box))continue;let f=u.rec.group.matrixWorld;for(let g of u.eparts){let x=g.line.geometry.attributes.position.array;for(let m=g.s;m+1<g.e;m+=2){if(o.fromArray(x,m*3).applyMatrix4(f),a.fromArray(x,m*3+3).applyMatrix4(f),i){let p=Oa(o,Mt.axis),_=Oa(a,Mt.axis)-p,y=0,A=1;if(Math.abs(_)<1e-9){if(p<i.lo||p>i.hi)continue}else{let R=(i.lo-p)/_,T=(i.hi-p)/_;if(y=Math.max(0,Math.min(R,T)),A=Math.min(1,Math.max(R,T)),y>A)continue}if(y>0||A<1){let R=o.clone(),T=a.clone();o.lerpVectors(R,T,y),a.lerpVectors(R,T,A)}}r.push(o.dot(t),o.dot(e),a.dot(t),a.dot(e))}}}let l=2,c=new Map,h=[],d=r.length/4;for(let u=0;u<d;u++){let f=r[u*4],g=r[u*4+1],x=r[u*4+2],m=r[u*4+3],p=Math.floor(Math.min(f,x)/l),v=Math.floor(Math.max(f,x)/l),_=Math.floor(Math.min(g,m)/l),y=Math.floor(Math.max(g,m)/l);if((v-p+1)*(y-_+1)>64){h.push(u);continue}for(let A=p;A<=v;A++)for(let R=_;R<=y;R++){let T=A*1e6+R,C=c.get(T);C||(C=[],c.set(T,C)),C.push(u)}}return _s={key:n,segs:new Float32Array(r),grid:c,long:h,cell:l},_s}function Mu(n,t){let e=tb(),[i,s]=vu(n,t),o=11*Xi(),a=new Set(e.long),l=Math.floor((i-o)/e.cell),c=Math.floor((i+o)/e.cell),h=Math.floor((s-o)/e.cell),d=Math.floor((s+o)/e.cell);for(let p=l;p<=c;p++)for(let v=h;v<=d;v++){let _=e.grid.get(p*1e6+v);if(_)for(let y of _)a.add(y)}let u=o,f=0,g=0,x=!1,m=e.segs;for(let p of a)for(let v of[0,2]){let _=Math.hypot(m[p*4+v]-i,m[p*4+v+1]-s);_<u&&(u=_,f=m[p*4+v],g=m[p*4+v+1],x=!0)}if(!x)for(let p of a){let v=m[p*4],_=m[p*4+1],y=m[p*4+2]-v,A=m[p*4+3]-_,R=y*y+A*A,T=R?Math.max(0,Math.min(1,((i-v)*y+(s-_)*A)/R)):0,C=v+y*T,b=_+A*T,S=Math.hypot(i-C,s-b);S<u&&(u=S,f=C,g=b,x=!0)}return x?[f,g]:null}var mp=n=>new Intl.NumberFormat("en-US",{maximumFractionDigits:1}).format(n);function gp(n){let t=[Math.abs(n.x),Math.abs(n.z),Math.abs(n.y)];return Ya[t.indexOf(Math.max(...t))]}function eb(n,t){let[e,i,s]=t,r=(o,a)=>Math.hypot(a[0]-o[0],a[1]-o[1]);if(n==="aligned")return{value:r(e,i)*1e3,line:[e,i]};if(n==="linear"){let o=Math.abs(i[0]-e[0]),a=Math.abs(i[1]-e[1]),{right:l,up:c}=Ar();return o>=a?{value:o*1e3,line:[e,[i[0],e[1]]],ext:[[i[0],e[1]],i],axis:gp(l)}:{value:a*1e3,line:[e,[e[0],i[1]]],ext:[[e[0],i[1]],i],axis:gp(c)}}if(n==="angle"){if(r(e,i)<1e-6||r(i,s)<1e-6)return null;let o=Math.atan2(e[1]-i[1],e[0]-i[0]),a=Math.atan2(s[1]-i[1],s[0]-i[0]),l=Math.atan2(Math.sin(a-o),Math.cos(a-o));return{value:Math.abs(l)*180/Math.PI,unit:"\xB0",line:t,center:i,rad:Math.min(r(e,i),r(i,s))*.28,start:o,sweep:l}}return null}function Kp(){if(!Se)return st("m_bad");let n=Se;return n.unit==="\xB0"?mp(n.value)+"\xB0":mp(n.value)+" mm"+(n.axis?" \xB7 \u0394"+n.axis:"")}function tu(n,t){let e=Pe.value;if(!_u()||!Ph[e])return;Mn.length===Ph[e]&&(Mn=[],Se=null);let i=Mu(n,t)||vu(n,t);Mn.push(i),Mn.length===Ph[e]?(Se=eb(e,Mn),Hi.textContent=Kp()+rt.measureHint(Se,pi.value,ur())):Hi.textContent=st("m_picked",Mn.length),Zn()}var Da=new Map,Lh=document.createElement("canvas").getContext("2d");function Ga(n){if(!Qe())return n;if(Da.has(n))return Da.get(n);Lh.fillStyle="#425367",Lh.fillStyle=n;let t=Lh.fillStyle,e=/^#[0-9a-f]{6}$/.test(t)?t.slice(1).match(/../g).map(r=>parseInt(r,16)):[66,83,103],i=r=>r.map(o=>o/255).map(o=>o<=.04045?o/12.92:((o+.055)/1.055)**2.4).reduce((o,a,l)=>o+a*[.2126,.7152,.0722][l],0);for(;i(e)>.275;)e=e.map(r=>Math.floor(r*.94));let s="rgb("+e.join(",")+")";return Da.set(n,s),s}function oo(n,t){let i=48*Math.min(n<480?.75:1,n/150,Math.max(.2,(t-34)/120)),s=n-8-i,r=t-31-i;return[s-i,r-i,s+i,r+i]}function nb(n,t,e){let[i,s,r,o]=oo(t,e),a=(r-i)/96,l=new Bt().setFromMatrix4(Ee.matrixWorldInverse);n.save(),n.translate((i+r)/2,(s+o)/2),n.scale(a,a),n.textAlign="center",n.textBaseline="middle",n.font="700 12px system-ui",n.lineWidth=2;for(let[c,h,d]of[[0,"X","#ffad63"],[1,"Y","#4dd9ed"],[2,"Z","#80e7a8"]]){let u=ui[c].clone().applyMatrix3(l),f=u.x,g=-u.y,x=u.z;n.strokeStyle=n.fillStyle=Ga(d),n.beginPath(),Math.hypot(f,g)<.05?(n.arc(0,0,5,0,Math.PI*2),n.stroke(),x>0&&(n.beginPath(),n.arc(0,0,2,0,Math.PI*2),n.fill()),n.fillText(h,0,13)):(n.moveTo(0,0),n.lineTo(f*30,g*30),n.stroke(),n.fillText("+"+h,f*37,g*37))}n.restore()}function bu(n,t){let[e,,,i]=oo(n,t),s=30*Math.min(1,n/480+.25);return[e-2*s-6,i-2*s-4,e-6,i-4]}function ib(n,t,e){let[i,s,r,o]=bu(t,e),a=(r-i)/2,l=a*.68;if(i<4)return;let c=new Bt().setFromMatrix4(Ee.matrixWorldInverse),h=(x,m,p=l)=>{let v=new U(x,0,-m).applyMatrix3(c);return[v.x*p,-v.y*p]};n.save(),n.translate((i+r)/2,(s+o)/2),n.textAlign="center",n.textBaseline="middle",n.font='700 12px "Microsoft YaHei",system-ui';let d=Ga("#ff7a6b"),u=Ga("#9db9c8"),f=h(0,1),g=Math.hypot(...f)/l;n.strokeStyle=u,n.lineWidth=1.2,n.beginPath();for(let x=0;x<=40;x++){let m=x/40*Math.PI*2,p=h(Math.sin(m),Math.cos(m));x?n.lineTo(...p):n.moveTo(...p)}if(n.stroke(),g>.12){n.fillStyle=d,n.beginPath(),n.moveTo(...f),n.lineTo(...h(.26,0)),n.lineTo(0,0),n.closePath(),n.fill(),n.globalAlpha=.6,n.beginPath(),n.moveTo(...f),n.lineTo(...h(-.26,0)),n.lineTo(0,0),n.closePath(),n.fill(),n.globalAlpha=1,n.strokeStyle=d,n.beginPath(),n.moveTo(0,0),n.lineTo(...h(0,-1)),n.stroke();let x=h(0,1,l+9/Math.max(.45,g));n.fillText(_n()?"\u5317":"N",...x)}else{let x=new U(0,0,-1).applyMatrix3(c).z<0;n.strokeStyle=n.fillStyle=d,n.beginPath(),n.arc(0,0,5,0,Math.PI*2),n.stroke(),n.beginPath(),x?(n.moveTo(-3.5,-3.5),n.lineTo(3.5,3.5),n.moveTo(3.5,-3.5),n.lineTo(-3.5,3.5),n.stroke()):(n.arc(0,0,2,0,Math.PI*2),n.fill()),n.fillText(_n()?"\u5317":"N",0,-13)}n.restore()}function sb(n,t,e){n.font='600 11px "Microsoft YaHei",system-ui',n.textAlign="left",n.textBaseline="bottom",n.lineWidth=3,n.strokeStyle=Qe()?"rgba(255,255,255,.9)":"rgba(8,16,26,.9)";let i=15,s=Mn.map(a=>{let l=Oi(...a);return[l[0]-5,l[1]-5,l[0]+5,l[1]+5]}),r=[],o=(a,l)=>a[0]<l[2]&&l[0]<a[2]&&a[1]<l[3]&&l[1]<a[3];for(let a of Mn){let l=QM(a);if(!l)continue;let c=Oi(...a),h=n.measureText(l).width,d=c[0]+8,u=c[0]-8-h,f=[];for(let p=0;p<4;p++)for(let v of[d,u])for(let _ of[c[1]-6-p*(i+2),c[1]+6+i+p*(i+2)])f.push([v,_-i,v+h,_]);let g=f.filter(p=>p[0]>=4&&p[2]<=t-4&&p[1]>=2&&p[3]<=e-2),x=g.filter(p=>!r.some(v=>o(p,v))),m=x.find(p=>!s.some(v=>o(p,v)))||x[0]||g[0]||f[0];r.push(m),n.strokeText(l,m[0],m[3]),n.fillText(l,m[0],m[3])}}var It=null;function Su(n=fr,t=Ae(),e=Me(),i=!0){if(i&&(n.save(),n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,n.canvas.width,n.canvas.height),n.restore()),Pe.value&&_u()){if(n.save(),n.strokeStyle=n.fillStyle=Ga("#ffe27a"),n.lineWidth=2,Se!=null&&Se.line){let[s,...r]=Se.line.map(o=>Oi(...o));n.beginPath(),n.moveTo(...s);for(let o of r)n.lineTo(...o);n.stroke()}if(Se!=null&&Se.ext){n.save(),n.setLineDash([4,4]),n.lineWidth=1;let[s,r]=Se.ext.map(o=>Oi(...o));n.beginPath(),n.moveTo(...s),n.lineTo(...r),n.stroke(),n.restore()}if(Se!=null&&Se.center){let{center:s,rad:r,start:o,sweep:a}=Se,l=Oi(...s),c=r/Xi();n.beginPath(),n.arc(...l,c,-o,-(o+a),a>0),n.stroke()}if(gi&&(!je.size||(It==null?void 0:It.kind)==="touch-measure")){let s=Mu(...gi);if(s){let r=Oi(...s);n.strokeRect(r[0]-5,r[1]-5,10,10)}}for(let s of Mn){let r=Oi(...s);n.beginPath(),n.arc(...r,4,0,Math.PI*2),n.fill()}rt.elevationDetails&&sb(n,t,e),n.restore()}if(i&&kp(n),(It==null?void 0:It.kind)==="frame"&&It.moved){let s=!at.solo||It.end[0]<It.start[0],r=Math.min(It.start[0],It.end[0]),o=Math.min(It.start[1],It.end[1]),a=Math.abs(It.end[0]-It.start[0]),l=Math.abs(It.end[1]-It.start[1]);n.save(),n.lineWidth=1,n.setLineDash(s?[6,4]:[]),n.strokeStyle=s?"#70e0ae":"#80bfff",n.fillStyle=s?"#3ac98d26":"#589fff26",n.fillRect(r,o,a,l),n.strokeRect(r+.5,o+.5,a,l),n.restore()}nb(n,t,e),rt.compass&&ib(n,t,e)}var Dh=!1;function Zn(){Dh||(Dh=!0,requestAnimationFrame(()=>{Dh=!1,Su()}))}function jp(){let n=et("sceneLabel"),t=ct.mode==="iso"?st("st_iso"):ct.mode==="top"?st("st_top"):st("v_"+ct.mode),e=br(),i=t+(e?st("st_cut",Ya[Mt.axis],Dt(Mt.position))+(rt.elevationDetails&&Mt.axis===2?" (EL. "+an(Mt.position/1e3+cn)+")":""):"");if(at.solo){let h=pn.find(d=>d.id===at.solo);h&&(i+=" / "+Fe(h))}n.textContent!==i&&(n.textContent=i);let s=1/(Xi()*1e3),r=Math.pow(10,Math.floor(Math.log10(80/s))),o=80/(r*s),a=(o>=5?5:o>=2?2:1)*r,l=et("scaleLabel"),c=Dt(a)+" mm";if(l.textContent!==c&&(l.textContent=c),!rt.resizeLabels)l.style.width=Math.round(a*s)+"px";else{let h=Math.round(a*s)+"px";if(l.style.width!==h||l.dataset.t!==c){l.style.width=h,l.dataset.t=c,l.style.right="12px";let d=l.scrollWidth-l.clientWidth;d>0&&(l.style.right=12+d+"px")}}}var Uh=!1,Nh=0;function Bn(){Uh||(Uh=!0,requestAnimationFrame(()=>{Uh=!1,nl()}))}var Wa={calls:0,triangles:0};function nl(){xe.render(Fn,Ee);let n=xe.info.render;Wa={calls:n.calls,triangles:n.triangles},jp(),kM(),Su(),Nh||(Nh=setTimeout(()=>{Nh=0,Qp()},250))}function Qp(){let n=st("stats",Wa.calls,Dt(Wa.triangles/1e3),Dt(Hp)),t=et("stats");t.textContent!==n&&(t.textContent=n)}function Eu(){let n=Ae(),t=Me(),e=xe.getPixelRatio();xe.setSize(n,t,!1),Fa.width=Math.round(n*e),Fa.height=Math.round(t*e),fr.setTransform(e,0,0,e,0,0),Ss(),nl()}var je=new Map,We="",eu="replace",wu=n=>{let t=oe.getBoundingClientRect();return[n.clientX-t.left,n.clientY-t.top]};function xp(){if(je.size!==2)return null;let[n,t]=[...je.values()];return{x:(n.x+t.x)/2,y:(n.y+t.y)/2,distance:Math.hypot(n.x-t.x,n.y-t.y)}}var xs=null,nu=()=>zt.size?el().getCenter(new U):ct.target.clone();oe.addEventListener("pointerdown",n=>{let t=n.pointerType==="touch";if(je.size>=2||je.size&&(!t||![...je.values()].every(s=>s.touch))||!t&&![0,1,2].includes(n.button))return;n.button===1&&n.preventDefault(),oe.focus({preventScroll:!0}),Zi(),qi(),oe.setPointerCapture(n.pointerId),je.set(n.pointerId,{x:n.clientX,y:n.clientY,touch:t});let e=wu(n);(We==="views"||We==="layers")&&nn("");let i=t?We==="frame"?"frame":Pe.value?"touch-measure":"touch":n.button===1?"pan":n.button===2?"context":Pe.value?"measure":"frame";t&&Pe.value&&(gi=je.size===1?e:null,Zn()),It=je.size===1?{kind:i,start:e,end:e,moved:!1,canPick:!0}:null,xs=null,t||(oe.dataset.gesture=i==="pan"&&n.shiftKey&&ct.mode==="iso"?"orbit":i)});oe.addEventListener("pointermove",n=>{let t=je.get(n.pointerId),e=wu(n);if(Pe.value&&(gi=je.size>1?null:e,Zn()),!t)return;let i=xp();if(je.set(n.pointerId,{x:n.clientX,y:n.clientY,touch:t.touch}),i){let o=xp(),a=oe.getBoundingClientRect();zi(o.x-i.x,o.y-i.y),i.distance>2&&Es(o.distance/i.distance,o.x-a.left,o.y-a.top);return}if(!It)return;let s=n.clientX-t.x,r=n.clientY-t.y;if(It.end=e,It.moved||(It.moved=Math.hypot(e[0]-It.start[0],e[1]-It.start[1])>=4),It.kind==="pan"){let o=n.shiftKey&&ct.mode==="iso";oe.dataset.gesture=o?"orbit":"pan",o?(xs||(xs=nu()),ys(s,r,xs)):zi(s,r)}else It.kind==="touch"&&It.moved?ct.mode==="iso"?(xs||(xs=nu()),ys(s,r,xs)):zi(s,r):It.kind==="frame"&&Zn()});function Tu(n,t){if(!je.delete(n.pointerId))return;let e=wu(n);if(t&&(It!=null&&It.canPick)){let s=It.moved||Math.hypot(e[0]-It.start[0],e[1]-It.start[1])>=4,r=n.pointerType==="touch"&&We==="frame"?{ctrlKey:eu==="add",shiftKey:eu==="remove"}:n;if(It.kind==="frame"&&s)Qh(Jp(It.start,e),r);else if(It.kind==="touch-measure"&&e[0]>=0&&e[1]>=0&&e[0]<=Ae()&&e[1]<=Me())tu(...e);else if(!s){if(It.kind==="context"){let o=Va(...e);o?ab(n,o.el):(Zi(),Tr())}else if(It.kind==="measure"||It.kind==="touch"&&Pe.value)tu(...e);else if(It.kind==="frame"||It.kind==="touch"){let o=rb(n.clientX,n.clientY);if(o){o.ids?Ru(o.ids(),r):La(o.rec,r),It=null,je.clear(),delete oe.dataset.gesture,Zn();return}let a=Va(...e);jh=a&&!(r.ctrlKey||r.metaKey||r.shiftKey)?a.op:null,Qh(a?[a.el.id]:[],r)}}}n.pointerType==="touch"&&(gi=null);let i=je.values().next().value;if(i){let s=oe.getBoundingClientRect(),r=[i.x-s.left,i.y-s.top];It={kind:"touch",start:r,end:r,moved:!1,canPick:!1}}else It=null;delete oe.dataset.gesture,Zn()}var Ua=null;function rb(n,t){if(!at.labels)return null;for(let e of Gi){if(!e.visible)continue;let i=e.div.getBoundingClientRect();if(n>=i.left&&n<=i.right&&t>=i.top&&t<=i.bottom)return e}return null}oe.addEventListener("pointerup",n=>Tu(n,!0));oe.addEventListener("pointercancel",n=>Tu(n,!1));oe.addEventListener("lostpointercapture",n=>Tu(n,!1));oe.addEventListener("pointerleave",()=>{gi&&(gi=null,Zn())});oe.addEventListener("contextmenu",n=>n.preventDefault());oe.addEventListener("mousedown",n=>{n.button===1&&n.preventDefault()});oe.addEventListener("auxclick",n=>{n.button===1&&n.preventDefault()});function ob(n){n.preventDefault(),qi();let t=n.deltaY*(n.deltaMode===1?16:n.deltaMode===2?Me():1),e=oe.getBoundingClientRect();Es(Math.exp(-t*.0015),n.clientX-e.left,n.clientY-e.top)}oe.addEventListener("wheel",ob,{passive:!1});oe.addEventListener("keydown",n=>{if(n.key==="+"||n.key==="=")Es(1.15);else if(n.key==="-"||n.key==="_")Es(.87);else if(n.key==="Home")Xp();else if(n.key.startsWith("Arrow"))if(qi(),ct.mode!=="iso")n.key==="ArrowLeft"&&zi(-25,0),n.key==="ArrowRight"&&zi(25,0),n.key==="ArrowUp"&&zi(0,-25),n.key==="ArrowDown"&&zi(0,25);else{let t=nu();n.key==="ArrowLeft"&&ys(-15,0,t),n.key==="ArrowRight"&&ys(15,0,t),n.key==="ArrowUp"&&ys(0,15,t),n.key==="ArrowDown"&&ys(0,-15,t)}else return;n.preventDefault()});document.addEventListener("keydown",n=>{var e;if(n.key!=="Escape")return;let t=n.target;t&&((e=t.matches)!=null&&e.call(t,"input[type=search],input[type=text]"))&&t.value||(n.preventDefault(),di.hidden?(It==null?void 0:It.kind)==="frame"?(It=null,delete oe.dataset.gesture,Zn()):We?nn(""):Pe.value?yu():Tr():Zi())});var di=et("barContextMenu"),on=null;function Zi(){di.hidden=!0,on=null}function ab(n,t){var s;qn([t.id]),on=t;let e=!at.solo;et("contextMark").textContent=e?Fe(t.rec):no(t),et("hideBarGroup").textContent=st(e?"hideRec":"hideEl"),et("soloRec").hidden=!e,et("soloRec").textContent=st(t.rec.isSite?"soloPart":"soloThis"),et("barColor").parentElement.hidden=et("resetBarColor").hidden=e;let i=(s=t.parts[0])==null?void 0:s.mesh.userData.baseMat;et("barColor").value=t.color||"#"+(i?i.color.getHexString($e):"cccccc"),di.hidden=!1,di.style.left=Math.max(8,Math.min(n.clientX,innerWidth-di.offsetWidth-8))+"px",di.style.top=Math.max(8,Math.min(n.clientY,innerHeight-di.offsetHeight-8))+"px"}et("hideBarGroup").onclick=()=>{if(on&&!at.solo){let n=on.rec.id;at.bldVis[n]=!1,ao.add(n),rm()}else on&&(fu(on,!0),zt.delete(on.id));Zi(),qe()};et("soloRec").onclick=()=>{let n=on==null?void 0:on.rec.id;Zi(),n&&Wi(n)};et("barColor").oninput=n=>{on&&(du(on,n.target.value),qe())};et("resetBarColor").onclick=()=>{on&&du(on,null),Zi(),qe()};document.addEventListener("pointerdown",n=>{!di.hidden&&!di.contains(n.target)&&Zi()});var ao=new Set;function tm(){let n=Vt.reduce((e,i)=>e+(i.hidden?1:0),0)+ao.size,t=et("restoreHidden");t.disabled=!n,t.textContent=n?st("restoreHiddenN",n):st("restoreHidden")}et("restoreHidden").onclick=()=>{for(let n of Vt)n.hidden&&fu(n,!1);for(let n of ao)at.bldVis[n]=!0;ao.clear(),rm(),qe()};et("clearSelection").onclick=Tr;et("focusMode").onchange=n=>{at.focus=n.target.value,qe()};var lb=/(?:(?:BES|SS0)-)?(?:CS|EL|FF|AR|IC|HV)-(?:GAD|DET|FND)-\d{4}|\bGAD-\d{4}/g;function cb(n){let t=[],e=n.units.length>1?za(n,n.units):"",i=n.bbox;e&&t.push(e),!rt.elevationDetails&&!n.isSite?t.push(st("extent",Dt(i.max.x-i.min.x,1),Dt(i.max.z-i.min.z,1)),st("zeroAt","+29.50")):!n.isSite&&n.units.filter(r=>r.uid).length<=3&&t.push(st("extent",Dt(i.max.x-i.min.x,1),Dt(i.max.z-i.min.z,1))),rt.elevationDetails&&!n.drape&&n.z0Abs!==null&&t.push(st("zeroAt",an(n.z0Abs)+(n.levelAssumed?st("assumed"):"")));let s=[...new Set((n.data.sources||[]).flatMap(r=>r.match(lb)||[]))];return s.length&&t.push(st(s.length>3?"drawingsN":"drawings",s.slice(0,3).join(_n()?"\u3001":", "),s.length)),t}function em(){var e;let n=[...zt];if(!n.length)return null;if(!at.solo){let i=[...new Set(n.map(o=>Vt[o].rec))],[s]=i;if(i.length===1)return{title:st("wholeBld",Fe(s),Dt(n.length)),lines:cb(s),rec:s,recs:i,alone:s};let r=i.length>8?[st("andMore",i.length-7)]:[];return{title:st("nBld",i.length,Dt(n.length)),lines:[...i.slice(0,r.length?7:8).map(Fe),...r],recs:i}}if(n.length===1){let i=Vt[n[0]],s=no(i)!==mr(i.cat)?[no(i)]:[],r=Vh(i);if(r&&s.push(st("size",r)),rt.elevationDetails?s.push(...gM(i)):i.z&&s.push(st("elev",hi(i.z[0]),hi(i.z[1]))),(e=i.opens)!=null&&e.length){let o={};i.opens.forEach(a=>{o[a]=(o[a]||0)+1}),s.push(st("openings",Object.entries(o).map(([a,l])=>a+" \xD7"+l).join(", ")))}return Ua&&i.cat&&i.parts.some(o=>o.op===Ua)&&s.push(st("clicked",xM(Ua))),{title:Fe(i.rec)+" \xB7 "+mr(i.cat),lines:s,el:i}}let t=new Set(n.map(i=>Vt[i].rec));if(t.size===1){let i=[...t][0],s=new Set(n.map(o=>Vt[o].unit));if(s.size===1&&[...s][0]){let o=[...s][0],a=Vt[n[0]];return{title:Fe(i)+(_r(o)?" \xB7 "+_r(o):"")+" \xB7 "+st("nEl",Dt(n.length)),lines:[st("gndAt",an(a.gnd))]}}if(i.rows&&s.size>1&&!s.has(null)){let o=new Set([...s].map(a=>a.row));if(o.size===1&&[...o][0]){let a=[...o][0];return{title:Fe(i)+" \xB7 "+st("rowName",a)+" \xB7 "+(za(i,[...s])||st("nEl",Dt(n.length))),lines:[],row:i.id+st("rowName",a)}}}if(i.elements.filter(Xe).length===n.length)return{title:st("wholeBld",Fe(i),Dt(n.length)),lines:[],rec:i}}return{title:t.size>1?st("nSelB",Dt(n.length),t.size):st("nSel",Dt(n.length))+" \xB7 "+Fe([...t][0]),lines:[]}}function hb(n){if(!su(n))return n;let t=/(?:MPD0003-HDEC-)?(?:(?:BES|SS0)-)?(?:CS|EL|FF|AR|IC|HV)-(?:GAD|DET|FND)-\d{4}|\bGAD-\d{4}/g,e=[...n.matchAll(t)];return e.length?e.map((i,s)=>{var h;if(s&&n[i.index-1]!=="\u3001")return"";let r=n.slice(i.index+i[0].length,(h=e[s+1])==null?void 0:h.index),o=r.match(/^\s*(Rev\.?\s?\d+)/),a=r.match(/20\d\d-\d\d-\d\d/),l=ub(r),c=[a&&a[0],l].filter(Boolean).join(", ");return i[0]+(o?" "+o[1]:/DWG/.test(r)?" DWG":"")+(c?" ("+c+")":"")}).filter(Boolean).join("; "):rt.elevationDetails&&n.startsWith("\u603B\u5E73\u63A7\u5236\u6570\u636E")?"Site layout control data (coordinates, design ground level)":""}function ub(n){let t=new Set,e=[];for(let s of n.matchAll(/第\s*(\d+(?:\s*[、，,～~–-]\s*\d+)*)\s*页|\bp\.?\s?(\d+(?:[～~–-]p?\.?\d+)?)/g))for(let r of(s[1]||s[2]).split(/[、，,]/)){let[o,a=o]=r.match(/\d+/g).map(Number);for(let l=o;l<=a&&l<o+200;l++)t.add(l)}let i=[...t].sort((s,r)=>s-r);for(let s=0;s<i.length;s++){let r=i[s];for(;i[s+1]===i[s]+1;)s++;e.push(r===i[s]?r:r+"\u2013"+i[s])}return i.length?(i.length>1?"pp. ":"p. ")+e.join(", "):""}function nm(){var d;let n=et("selectionCount"),t=et("picked");n.replaceChildren(),n.classList.remove("is-expanded");let e=em();for(let u of Gi)u.div.classList.toggle("is-selected",u.sel=!!e&&(u.kind===2?e.row===u.rec.id+u.text():e.recs?e.recs.includes(u.rec):e.rec===u.rec));let i=st(at.solo?"dims":"details"),s=()=>{let u=document.createElement("button");return u.type="button",u.className="selection-alone",u.textContent=st(e.alone.isSite?"soloPart":"soloThis"),u.onclick=()=>{We==="layers"&&nn(""),Wi(e.alone.id)},u};if(!e){n.hidden=!0,t.innerHTML="";let u=document.createElement("p");u.className="note",u.textContent=st("pickedNone"),t.append(u);return}let r=document.createElement("div");r.className="selection-main";let o=document.createElement("span");o.className="selection-summary",o.setAttribute("role","status"),o.textContent=e.title;let a=document.createElement("div");if(a.className="selection-actions",e.lines.length){let u=document.createElement("button");u.type="button",u.className="selection-toggle",u.textContent=i,u.setAttribute("aria-controls","selectionShape"),u.setAttribute("aria-expanded","false"),u.onclick=()=>{let f=n.classList.toggle("is-expanded");u.setAttribute("aria-expanded",String(f)),u.textContent=f?st("collapse"):i},a.append(u)}let l=document.createElement("button");if(l.type="button",l.className="selection-clear",l.textContent=st("selClear"),l.onclick=Tr,a.append(l),r.append(o,a),n.append(r),e.lines.length){let u=document.createElement("div");u.id="selectionShape",u.className="selection-shape";for(let f of e.lines){let g=document.createElement("small");g.textContent=f,u.append(g)}n.append(u)}e.alone&&n.append(s()),n.hidden=!1,t.innerHTML="";let c=document.createElement("p");c.className="pick-title",c.textContent=e.title,t.append(c);for(let u of e.lines){let f=document.createElement("p");f.className="note",f.textContent=u,t.append(f)}if(e.el){let u=document.createElement("p");u.className="note",u.textContent=st("layerOf",Hh(e.el.layer)),t.append(u)}e.alone&&t.append(s());let h=e.rec;if(h&&((d=h.data.sources)!=null&&d.length)){let u=(_n()?h.data.sources:[...new Set(h.data.sources.map(hb).filter(Boolean))]).slice(0,6);if(u.length){let f=document.createElement("p");f.className="note",f.textContent=st("sources")+":";let g=document.createElement("ul");g.className="note";for(let x of u){let m=document.createElement("li");m.textContent=x,g.append(m)}t.append(f,g)}}}function im(){let n=et("selectionCount"),t=Vi(".status"),e=Vi(".toolbar"),i=($f.offsetHeight?$f:vs).getBoundingClientRect(),s=e.getBoundingClientRect(),r=s.height>1?Math.max(i.top,s.bottom):i.top,o=Math.min(i.bottom,t.getBoundingClientRect().top);n.style.setProperty("--popup-bottom",Math.max(8,i.bottom-o+8)+"px"),n.style.setProperty("--popup-room",Math.max(0,o-r-16)+"px")}function db(){let n=et("layerTypes");n.replaceChildren();for(let[t,,,e]of lo){let i=document.createElement("div");i.className="tree-type",i.dataset.layer=t;let s=document.createElement("label");s.className="tree-eye";let r=document.createElement("input");r.type="checkbox",r.className="tree-visibility",r.id="toggle-"+t,r.checked=at.layers[t],r.setAttribute("aria-label",st("showLayer",Hh(t)));let o=document.createElement("span");o.className="tree-eye-icon",s.append(r,o);let a=document.createElement("i");a.className="swatch",a.style.background=e;let l=document.createElement("span");l.className="tree-type-name",l.textContent=Hh(t);let c=document.createElement("button");c.type="button",c.className="solo",c.id="solo-"+t,c.textContent=st("solo"),c.setAttribute("aria-pressed",String(at.soloLayer===t)),r.onchange=()=>{at.layers[t]=r.checked,at.soloLayer=null,sm(),qe()},c.onclick=()=>{il(h=>h===t,t),We==="layers"&&nn("")},i.append(s,a,l,c),n.append(i)}}function sm(){var n;for(let[t]of lo)(n=et("solo-"+t))==null||n.setAttribute("aria-pressed",String(at.soloLayer===t))}function il(n,t=null){at.soloLayer=t;for(let[e]of lo){at.layers[e]=n(e);let i=et("toggle-"+e);i&&(i.checked=at.layers[e])}sm(),zt.clear(),qe()}et("layersAll").onclick=()=>il(()=>!0);et("layersNone").onclick=()=>il(()=>!1);et("layersInvert").onclick=()=>il(n=>!at.layers[n]);var Fh=200,ws=new Map;function fb(){let n=et("markTree");n.replaceChildren(),ws.clear();for(let t of VM){let e=document.createElement("div");e.className="tree-part"+(t.isSite?" is-site":""),e.dataset.treePart=t.id;let i=document.createElement("div");i.className="tree-part-heading";let s=document.createElement("button");s.type="button",s.className="tree-expand",s.textContent="\u25B8",s.setAttribute("aria-expanded","false"),s.dataset.act="part-expand";let r=document.createElement("button");r.type="button",r.className="tree-part-name",r.dataset.act="part-select";let o=document.createElement("label");o.className="tree-eye";let a=document.createElement("input");a.type="checkbox",a.className="tree-visibility",a.checked=at.bldVis[t.id]!==!1,a.dataset.act="part-vis";let l=document.createElement("span");l.className="tree-eye-icon",o.append(a,l);let c=document.createElement("small");c.className="tree-part-count",i.append(s,r,o,c);let h=document.createElement("div");h.className="tree-part-body",h.hidden=!0,e.append(i,h),n.append(e);let d={rec:t,part:e,head:i,body:h,ex:s,name:r,vis:a,count:c,cats:new Map,built:!1};ws.set(t.id,d)}sl()}function rm(){for(let n of ws.values())n.vis.checked=at.bldVis[n.rec.id]!==!1}function om(n){if(!n.built){n.built=!0;for(let t of n.rec.groups.values()){let e=t.key,i=document.createElement("div");i.className="tree-category",i.dataset.treeLayer=e;let s=document.createElement("div");s.className="tree-category-row tree-category-plain";let r=document.createElement("button");r.type="button",r.className="tree-expand",r.textContent="\u25B8",r.setAttribute("aria-expanded","false"),r.dataset.act="cat-expand";let o=document.createElement("i");o.className="swatch",o.style.background=ln[t.cat||t.els[0].cat][2];let a=document.createElement("button");a.type="button",a.className="tree-category-name",a.dataset.act="cat-select";let l=document.createElement("small");l.className="tree-count",s.append(r,o,a,l);let c=document.createElement("div");c.className="tree-category-marks",c.hidden=!0,i.append(s,c),n.body.append(i),n.cats.set(e,{g:t,wrap:i,row:s,ex:r,name:a,count:l,marks:c,rendered:null})}sl(n)}}function sl(n){for(let t of n?[n]:ws.values()){let e=t.rec;t.name.textContent=Fe(e),t.name.title=st("selectOnly"),t.ex.setAttribute("aria-label",st("expand")+" "+Fe(e)),t.ex.title=st("expand"),t.vis.setAttribute("aria-label",st("showBuilding",Fe(e)));let i=e.units.length>1?za(e,e.units):"";t.count.textContent=i?i+" \xB7 "+st("catCount",Dt(e.elements.length)):st("partCount",e.cats.size,Dt(e.elements.length));for(let s of t.cats.values()){let r=st(at.solo?"expand":"expandOnly");s.name.textContent=_p(s.g),s.name.title=st(at.solo?"selectOnly":"pickWhole"),s.ex.setAttribute("aria-label",r+" "+_p(s.g)),s.ex.title=r,s.count.textContent=s.g.row&&za(e,s.g.units)||st("catCount",Dt(s.g.els.length)),s.rendered&&eo(t,s,s.rendered.filter)}}}var _p=n=>n.row?st("rowName",n.row):mr(n.cat),Au=n=>(n.uid+" "+n.uidEn+" "+n.n+" "+n.nEn+" "+Sp(n.n)+" "+ln[n.cat][1]+" "+ln[n.cat][3]).toLowerCase().replaceAll("chequer","checker");function eo(n,t,e=""){let i=!!t.g.row,s=o=>Au(o).includes(e),r=i?t.g.units.filter(o=>!e||o.els.some(s)).map(o=>o.els[0]):t.g.els.filter(o=>!e||s(o));t.marks.replaceChildren();for(let o of r.slice(0,Fh)){let a=document.createElement("div");a.className="tree-leaf",a.dataset.eid=o.id,i&&(a.dataset.unit="1");let l=document.createElement("label");l.className="nav-check-target";let c=document.createElement("input");c.type="checkbox",c.className="nav-check",c.dataset.act="leaf-check",c.setAttribute("aria-label",i?_r(o):no(o)),l.append(c);let h=document.createElement("button");h.type="button",h.className="tree-leaf-name",h.dataset.act="leaf-select",at.solo||(h.title=st("pickWhole"));let d=document.createElement("b");d.textContent=i?_r(o):no(o);let u=document.createElement("small");u.textContent=i?st("catCount",Dt(o.unit.els.length))+" \xB7 "+st("gndAt",an(o.gnd)):[Vh(o)?Vh(o)+" mm":"",o.z?(rt.elevationDetails?"EL. "+an(o.base+o.z[0]/1e3)+" ~ "+an(o.base+o.z[1]/1e3):hi(o.z[0])+" ~ "+hi(o.z[1]))+" m":""].filter(Boolean).join(" \xB7 "),h.append(d,u),a.append(l,h),t.marks.append(a),(i?o.unit.els.every(f=>f.hidden):o.hidden)&&(a.style.opacity=".45")}if(r.length>Fh){let o=document.createElement("div");o.className="tree-more",o.textContent=st("more",Dt(r.length-Fh)),t.marks.append(o)}if(!r.length){let o=document.createElement("div");o.className="tree-empty",o.textContent=st("noMatch"),t.marks.append(o)}t.rendered={filter:e},am(t)}function am(n){for(let t of n.marks.querySelectorAll(".tree-leaf")){let e=Vt[+t.dataset.eid],i=t.dataset.unit?e.unit.els.some(r=>zt.has(r.id)):zt.has(e.id);t.classList.toggle("is-selected",i);let s=t.querySelector(".nav-check");s&&(s.checked=i)}}function pb(){var e;let n=new Map,t=new Map;for(let i of zt){let s=Vt[i];n.set(s.rec.id,(n.get(s.rec.id)||0)+1);let r=s.rec.id+"|"+(s.rec.rows&&((e=s.unit)!=null&&e.row)?"row:"+s.unit.row:s.cat);t.set(r,(t.get(r)||0)+1)}for(let i of ws.values()){let s=n.get(i.rec.id)||0,r=s?i.rec.elements.filter(Xe).length:1;i.part.classList.toggle("tree-sel-all",s>0&&s>=r),i.part.classList.toggle("tree-sel-some",s>0&&s<r),i.part.toggleAttribute("data-out-of-scope",!!at.solo&&at.solo!==i.rec.id);for(let o of i.cats.values()){let a=t.get(i.rec.id+"|"+o.g.key)||0,l=a?o.g.els.filter(Xe).length:1;o.wrap.classList.toggle("tree-sel-all",a>0&&a>=l),o.wrap.classList.toggle("tree-sel-some",a>0&&a<l),o.rendered&&!o.marks.hidden&&am(o)}}}function Xa(n,t,e){t.hidden=!e,n.setAttribute("aria-expanded",String(e)),n.textContent=e?"\u25BE":"\u25B8"}function Ru(n,t){let e=uo(n);if(t.ctrlKey||t.metaKey){let i=new Set(zt);e.forEach(s=>i.add(s)),qn(i,{jump:!0})}else if(t.shiftKey){let i=new Set(zt);e.forEach(s=>i.delete(s)),qn(i)}else qn(e,{jump:!0})}et("markTree").addEventListener("click",n=>{let t=n.target.closest("[data-act]");if(!t)return;let e=t.closest(".tree-part"),i=ws.get(e.dataset.treePart),s=t.dataset.act;if(s==="part-vis"){at.bldVis[i.rec.id]=t.checked,ao.delete(i.rec.id),qe();return}if(s==="part-expand"){let d=i.body.hidden;om(i),Xa(i.ex,i.body,d),d&&La(i.rec,n);return}if(s==="part-select"){La(i.rec,n);return}let r=t.closest(".tree-category"),o=r&&i.cats.get(r.dataset.treeLayer);if(s==="cat-expand"||s==="cat-select"){let d=o.g.els.filter(Xe).map(u=>u.id);if(s==="cat-expand"){let u=o.marks.hidden;if(u&&!o.rendered&&eo(i,o,o.g.els.some(f=>Au(f).includes(Dn))?Dn:""),Xa(o.ex,o.marks,u),!u||!at.solo)return}Ru(d,n),!at.solo&&We==="layers"&&nn("");return}if(!at.solo){La(i.rec,n);return}let a=t.closest(".tree-leaf"),l=+a.dataset.eid,c=a.dataset.unit?Vt[l].unit.els.filter(Xe).map(d=>d.id):[l],h=c.some(d=>zt.has(d));if(s==="leaf-check"){let d=new Set(zt);for(let u of c)t.checked?d.add(u):d.delete(u);qn(d,{jump:t.checked});return}if(s==="leaf-select"){if(n.ctrlKey||n.metaKey){let d=new Set(zt);for(let u of c)h?d.delete(u):d.add(u);qn(d,{jump:!0})}else qn(c,{jump:!0});We==="layers"&&nn("")}});var Dn="";function Cu(n){Dn=n.trim().toLowerCase().replaceAll("chequer","checker");let t=!Dn;for(let e of ws.values()){let i=e.rec;if(!Dn){e.part.hidden=!1;for(let a of e.cats.values())a.wrap.hidden=!1,a.rendered&&a.rendered.filter&&eo(e,a,"");continue}let s=[i.id,i.name,i.nameEn,rt.buildingNames[i.id]||"",rt.partNames[i.id]||""].join(" ").toLowerCase().includes(Dn),r=s,o=new Map;for(let[a,l]of i.groups){let c=s||(l.row?["Row "+l.row,l.row+" \u6392",l.row+"\u6392"]:[a,ln[a][1],ln[a][3]]).join("|").toLowerCase().includes(Dn);(c||l.els.some(h=>Au(h).includes(Dn)))&&(r=!0,o.set(a,c?"all":"some"))}if(e.part.hidden=!r,!!r){t=!0,s||(om(e),Xa(e.ex,e.body,!0));for(let a of e.cats.values()){let l=o.get(a.g.key);a.wrap.hidden=!l,l==="some"?(eo(e,a,Dn),Xa(a.ex,a.marks,!0)):a.rendered&&a.rendered.filter&&eo(e,a,"")}}}et("treeNone").hidden=t}et("markSearch").addEventListener("input",n=>Cu(n.target.value));et("searchClear").onclick=()=>{et("markSearch").value="",Cu("")};function mb(){let n=ki();rt.elevationDetails&&Mt.axis===2&&!at.solo&&(n.min.y=bs.min.y,n.max.y=bs.max.y);let t=["x","z","y"][Mt.axis],e=Mt.axis===1?-1:1,i=n.min[t]*e*1e3,s=n.max[t]*e*1e3;return i>s&&([i,s]=[s,i]),Mt.axis===2&&(i=Math.min(i,-3e3),s=Math.max(s,1e3)),[Math.floor(i/100)*100,Math.ceil(s/100)*100]}function rl(){let[n,t]=mb();for(let e of["cutPosition","cutSlider"]){let i=et(e);i.min=n,i.max=t,i.value=Mt.position}et("cutSlider").step=Mt.axis===2?10:100,et("cutEnabled").checked=Mt.enabled,et("cutAxis").value=String(Mt.axis),et("cutSide").value=Mt.side,et("cutThickness").value=Mt.thickness,et("cutInfo").textContent=st("cutInfo",Ya[Mt.axis],Dt(Mt.position)+(rt.elevationDetails?" mm"+(Mt.axis===2?" = EL. "+an(Mt.position/1e3+cn)+" m":""):""),Mt.side==="slice"?st("cutSlice",Dt(Mt.thickness)):st("cutHalf"))}function xi(){au(),rl(),_s=null;for(let n of[...zt])io(Vt[n].box)||zt.delete(n);qe()}et("cutEnabled").onchange=n=>{Mt.enabled=n.target.checked,xi()};et("cutAxis").onchange=n=>{Mt.axis=+n.target.value;let e=ki().getCenter(new U);Mt.position=Mt.axis===2?1500:Math.round(Oa(e,Mt.axis)/10)*10,xi()};for(let n of["cutPosition","cutSlider"])et(n).oninput=t=>{let e=Number(t.target.value);Number.isFinite(e)&&(Mt.position=e,Mt.enabled=!0,xi())};et("cutThickness").oninput=n=>{Mt.thickness=Math.max(1,Math.min(4e5,Number(n.target.value)||1)),xi()};et("cutSide").onchange=n=>{Mt.side=n.target.value,xi()};et("cutFace").onclick=()=>{Mt.enabled=!0,xi(),po(["right","front","top"][Mt.axis],{keepCut:!0})};et("cutClear").onclick=()=>{Mt.enabled=!1,xi()};var Mr=[];function Iu(){let n=et("savedCuts"),t=n.value;n.replaceChildren();let e=document.createElement("option");e.value="",e.textContent=st("savedPick"),n.append(e),Mr.forEach((i,s)=>{let r=document.createElement("option");r.value=String(s),r.textContent=i.name,n.append(r)}),n.value=t&&Mr[+t]?t:""}et("cutSave").onclick=()=>{let n=et("cutName").value.trim()||Ya[Mt.axis]+"="+Dt(Mt.position);Mr.push({name:n,cut:{...Mt,enabled:!0},view:fo(),solo:at.solo}),Iu(),et("savedCuts").value=String(Mr.length-1),et("cutName").value=""};et("savedCuts").onchange=n=>{let t=Mr[Number(n.target.value)];n.target.value===""||!t||(t.solo!==at.solo&&Wi(t.solo,{fit:!1}),Object.assign(Mt,t.cut),xi(),Ts(),Yn(t.view))};et("cutDelete").onclick=()=>{let n=et("savedCuts").value;n!==""&&(Mr.splice(Number(n),1),et("savedCuts").value="",Iu())};document.querySelectorAll("[data-view]").forEach(n=>{n.onclick=()=>po(n.dataset.view)});et("direction").onchange=n=>po(n.target.value);et("zoomIn").onclick=()=>{qi(),Es(1.25)};et("zoomOut").onclick=()=>{qi(),Es(.8)};et("reset").onclick=()=>{Tr(),po(ct.mode)};et("bestAngle").onclick=$p;Pe.onchange=()=>{Ts(),Yi(),We==="measure"&&Pe.value&&nn(""),Zn()};et("measureClear").onclick=()=>{Ts(),Yi()};et("finishMeasure").onclick=yu;et("navBack").onclick=()=>{ro&&(qi(),Yn(ro),gu())};et("opt-edges").onchange=n=>{at.edges=n.target.checked,_s=null,qe({tree:!1})};et("opt-shadow").checked=xe.shadowMap.enabled;et("opt-shadow").onchange=n=>{xe.shadowMap.enabled=n.target.checked,qa();for(let t of Tp)t.needsUpdate=!0;Bn()};et("opt-labels").checked=at.labels;et("opt-labels").onchange=n=>{at.labels=n.target.checked,qe({tree:!1})};et("opt-under").onchange=n=>{at.under=n.target.checked,qe({tree:!1})};var gb=Vi("main"),Pu={views:et("openViews"),layers:et("openLayers"),frame:et("openFrame"),measure:et("openMeasure")};function nn(n){We=n,vs.dataset.panel=n,gb.toggleAttribute("data-drawer-open",n==="layers"),et("framePanel").hidden=n!=="frame";for(let[t,e]of Object.entries(Pu))e.setAttribute("aria-expanded",String(t===n)),e.setAttribute("aria-pressed",String(t===n||t==="measure"&&!!Pe.value))}for(let[n,t]of Object.entries(Pu))t.onclick=()=>{if(We===n){nn("");return}n==="frame"&&Pe.value&&yu(),n==="frame"&&lm("replace"),nn(n)};et("closeLayers").onclick=()=>{nn(""),Pu.layers.focus()};et("finishFrame").onclick=()=>nn("");function lm(n){eu=n;for(let t of document.querySelectorAll("[data-frame-mode]"))t.setAttribute("aria-pressed",String(t.dataset.frameMode===n))}document.querySelectorAll("[data-frame-mode]").forEach(n=>{n.onclick=()=>lm(n.dataset.frameMode)});var pi=et("variant"),iu=et("language"),xb=()=>rt.treeGroups(ho,Sr);function _b(){let n=at.solo||"";pi.replaceChildren();let t=document.createElement("option");t.value="",t.textContent=st("wholeSite"),pi.append(t);for(let[e,i]of xb()){if(!i.length)continue;let s=document.createElement("optgroup");s.label=st(e),pi.append(s);for(let r of i){let o=document.createElement("option");o.value=r.id,o.textContent=Fe(r),s.append(o)}}pi.value=n}var yb=["instructions","selNote","frameNote"].map(n=>[n,[...document.querySelectorAll(`[data-i18n="${n}"]`)]]);function cm(){for(let[n,t]of yb)for(let e of t)e.dataset.i18n=at.solo?n+"One":n,e.textContent=st(e.dataset.i18n);et("markTree").classList.toggle("is-whole",!at.solo),sl()}var Oh=window.history;function hm(n){let t=at.solo,e=Oh.state;t&&!n&&!(e!=null&&e.step)?Oh.pushState({solo:t,step:1},""):Oh.replaceState({...e,solo:t},"")}addEventListener("popstate",n=>{!n.state||!("solo"in n.state)||(n.state.solo!==at.solo?(Zi(),Wi(n.state.solo,{step:!1})):mo())});function Wi(n,{fit:t=!0,step:e=!0}={}){let i=at.solo;if(at.solo=n&&pn.some(s=>s.id===n)?n:null,pi.value=at.solo||"",i!==at.solo&&(zt.clear(),cm()),rt.adaptiveShadows){let s=ki();at.solo||(s.min.y=Math.min(s.min.y,bs.min.y),s.max.y=Math.max(s.max.y,Math.min(bs.max.y,20))),yM(s)}qe(),rl(),t&&(Ts(),ct.mode==="iso"?Yn(wr(ki(),pu,On(),ja)):Yn(mu(ki(),ct.mode)),gu()),e&&hm(i),mo()}pi.onchange=()=>Wi(pi.value||null);var vb=Hf(et("siteArea"),ur,Qe);function mo(){let n=new URL(location.href);n.searchParams.set("lang",ur()),n.searchParams.set("theme",Qe()?"light":"dark"),at.solo?n.searchParams.set("b",at.solo):n.searchParams.delete("b"),n.href!==location.href&&history.replaceState(history.state,"",n.href)}function um(){zf(),document.title=st("docTitle"),rt.elevationDetails&&(Vi('[data-i18n="scope1"]').textContent=st("scope1",...AM.map(an))),et("summary").textContent=st("summary",ho.length,Sr.length,Dt(Vt.length)),vb(),_b(),db(),sl(),Iu(),rl(),Yi(),dm(),tm(),nm(),Qp(),jp(),Se&&(Hi.textContent=Kp()+rt.measureHint(Se,pi.value,ur())),Dn&&Cu(Dn)}iu.value=ur();iu.onchange=()=>{Sh(iu.value),um(),mo(),Bn()};function dm(){let n=et("themeToggle");n.textContent=Qe()?st("dark"):st("light"),n.setAttribute("aria-pressed",String(Qe()))}function fm(){let n=Qe();bn.color.set(rt.groundColors[n?0:1]),en&&(Za.color.set(n?"#a08c66":"#2e281e"),Ip()),Da.clear(),dm(),Bn()}et("themeToggle").onclick=()=>{xr.dataset.theme=Qe()?"dark":"light";try{localStorage.setItem("rebar-viewer-theme",xr.dataset.theme)}catch{}fm(),mo()};var Bh=et("chromeNote"),yp=0;function Mb(n){Bh.textContent=st(n),Bh.hidden=!1,clearTimeout(yp),yp=setTimeout(()=>{Bh.hidden=!0},5500)}function bb(n){return n.normalize("NFKC").replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-|-$/g,"").slice(0,96)||"site-model"}function zh(n,t,e){let i=[],s="";for(let r of t.trim().match(/[^\s\u2e80-\uffff]+|[\s\u2e80-\uffff]/gu)||[])s&&n.measureText(s+r).width>e&&(i.push(s.trim()),s=""),s+=r;return s.trim()&&i.push(s.trim()),i}async function Sb(){let n=Ae(),t=Me(),e=rt.imageTitleHeight,i=Math.min(Math.min(4,2*xe.getPixelRatio()),6e3/Math.max(n,t+e)),s=document.createElement("canvas");s.width=Math.floor(n*i),s.height=Math.floor((t+e)*i);let r=s.getContext("2d",{alpha:!1});r.scale(i,i);let o=getComputedStyle(xr);if(r.fillStyle=o.getPropertyValue("--bg").trim()||"#0c1522",r.fillRect(0,0,n,t+e),!Qe()){let u=r.createRadialGradient(n*.52,e+t*.42,0,n*.52,e+t*.42,Math.max(n,t)*.77);u.addColorStop(0,"#1c3046"),u.addColorStop(1,"#0b1421"),r.fillStyle=u,r.fillRect(0,e,n,t)}r.fillStyle=o.getPropertyValue("--chrome").trim()||"#101c2b",r.fillRect(0,0,n,e),r.fillStyle=o.getPropertyValue("--text").trim()||"#f2f7ff",r.font='700 16px "Microsoft YaHei",system-ui';let a=et("modelVersion").previousElementSibling.textContent.trim()+" "+et("modelVersion").textContent.trim();at.solo&&(a+=" \xB7 "+Fe(pn.find(u=>u.id===at.solo))),rt.imageTitleHeight===52?(r.textBaseline="middle",zh(r,a,n-32).slice(0,2).forEach((u,f,g)=>r.fillText(u,16,e/2+1+(f-(g.length-1)/2)*19))):zh(r,a,n-24).slice(0,2).forEach((u,f)=>r.fillText(u,12,17+f*17));let l=xe.getPixelRatio();try{xe.setPixelRatio(i),xe.setSize(n,t,!1),xe.render(Fn,Ee),r.drawImage(oe,0,e,n,t)}finally{xe.setPixelRatio(l),Eu()}if(at.labels){r.save(),r.translate(0,e),kp(r),r.restore(),r.font=`600 ${Zh()}px "Microsoft YaHei",system-ui`,r.textBaseline="middle";for(let u of Gi){if(!u.visible)continue;let[f,g]=u.at,x=u.shown,m=u.w,p=Op();r.fillStyle=Qe()?"#ffffffe6":"#101c2bd9",r.strokeStyle=Qe()?"#8199ae":"#3b4f68",r.fillRect(f-m/2,e+g-p/2,m,p),r.strokeRect(f-m/2+.5,e+g-p/2+.5,m-1,p-1),r.fillStyle=Qe()?"#12243a":"#f2f7ff",r.textAlign="center",r.fillText(x,f,e+g),r.textAlign="start"}}r.save(),r.translate(0,e),Su(r,n,t,!1),r.restore();let c=em();if(c){r.font='600 13px "Microsoft YaHei",system-ui',r.textBaseline="alphabetic";let u=[c.title,...c.lines].flatMap(m=>zh(r,m,260)),f=20+u.length*17,g=16,x=e+t-f-40;r.fillStyle=o.getPropertyValue("--chrome").trim(),r.fillRect(g,x,284,f),r.strokeStyle="#67bdd9",r.strokeRect(g+.5,x+.5,283,f-1),r.fillStyle=o.getPropertyValue("--text").trim(),u.forEach((m,p)=>r.fillText(m,g+10,x+22+17*p))}let h=await new Promise(u=>s.toBlob(u,"image/png"));if(!h)throw Error("PNG failed");let d=document.createElement("a");d.href=URL.createObjectURL(h),d.download=bb(a)+".png",d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),3e3),window.__lastExport={width:s.width,height:s.height,bytes:h.size,name:d.download}}et("saveImage").onclick=async()=>{let n=et("saveImage");n.disabled=!0;try{await Sb()}catch(t){console.warn(t),Mb("noteSaveFail")}finally{n.disabled=!1}};new ResizeObserver(()=>Eu()).observe(oe);new ResizeObserver(()=>{let n=Vi(".toolbar").getBoundingClientRect(),t=vs.getBoundingClientRect();vs.style.setProperty("--chrome-legend-top",Math.max(5,n.bottom-t.top+4)+"px"),im()}).observe(Vi(".toolbar"));new ResizeObserver(im).observe(vs);if(rt.resizeLabels){let n=new ResizeObserver(()=>Bn());for(let t of Bp)n.observe(t)}rt.equipmentRows||Fp();fb();au();um();fm();Eu();Wp();var kh=Na.get("b");cm();kh&&pn.some(n=>n.id===kh)?Wi(kh,{step:!1}):(rt.terrainGrid&&Wi(null,{fit:!1,step:!1}),ct.mode="iso",Yn(wr(ki(),pu,On(),ja)));tl();Yi();qe();hm(at.solo);mo();xr.dataset.viewerReady="true";window.__viewer={scene:Fn,renderer:xe,records:pn,elements:Vt,selection:zt,state:at,cut:Mt,nav:ct,get camera(){return Ee},setSelection:qn,selectHits:Qh,clearSelection:Tr,setView:po,fitCurrent:Xp,pickAt:Va,windowSelect:Jp,project:Yp,render:Bn,renderNow:nl,snapshot:fo,restore:Yn,zoomAt:Es,panBy:zi,orbitBy:ys,jumpTo:xu,bestAngle:$p,setSolo:Wi,applyCut:xi,measureAt:tu,snapMeasure:Mu,screenToUV:vu,uvToScreen:Oi,viewPlane:Ar,get measure(){return{points:Mn,geometry:Se,text:Hi.textContent}},setElementHidden:fu,setElementColor:du,refresh:qe,stats:()=>({...Wa,buildMs:Hp,...en?{holeMs:Np}:{},elements:Vt.length,meshes:$a.length,edges:Ja.length}),selectionBox:el,freeArea:On,worldPerPixel:Xi,labels:Gi,...en?{groundAbs:mi,ground:tn,GRID:hu,holeMeshes:co}:{}};})();
