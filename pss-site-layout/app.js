(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Mh="170";var qm=0,ld=1,Ym=2;var Mf=1,bh=2,ai=3,Ui=0,We=1,Ge=2,Di=0,Qs=1,cd=2,hd=3,ud=4,Zm=5,as=100,$m=101,Jm=102,Km=103,jm=104,Qm=200,tg=201,eg=202,ng=203,ic=204,sc=205,ig=206,sg=207,rg=208,og=209,ag=210,lg=211,cg=212,hg=213,ug=214,rc=0,oc=1,ac=2,ir=3,lc=4,cc=5,hc=6,uc=7,bf=0,dg=1,fg=2,Ni=0,pg=1,mg=2,gg=3,Sh=4,xg=5,yg=6,_g=7;var Sf=300,sr=301,rr=302,dc=303,fc=304,Ca=306,pc=1e3,hs=1001,mc=1002,Nn=1003,vg=1004;var Lo=1005;var Yn=1006,Tl=1007;var us=1008;var ui=1009,wf=1010,Ef=1011,Qr=1012,wh=1013,ds=1014,li=1015,ao=1016,Eh=1017,Th=1018,or=1020,Tf=35902,Af=1021,Rf=1022,Dn=1023,Cf=1024,If=1025,tr=1026,ar=1027,Pf=1028,Ah=1029,Lf=1030,Rh=1031;var Ch=1033,sa=33776,ra=33777,oa=33778,aa=33779,gc=35840,xc=35841,yc=35842,_c=35843,vc=36196,Mc=37492,bc=37496,Sc=37808,wc=37809,Ec=37810,Tc=37811,Ac=37812,Rc=37813,Cc=37814,Ic=37815,Pc=37816,Lc=37817,Dc=37818,Nc=37819,Uc=37820,Fc=37821,la=36492,Oc=36494,Bc=36495,Df=36283,kc=36284,zc=36285,Hc=36286;var ca=2300,Vc=2301,Al=2302,dd=2400,fd=2401,pd=2402;var Mg=3200,bg=3201;var Nf=0,Sg=1,Pi="",je="srgb",pr="srgb-linear",Ia="linear",ce="srgb";var Fs=7680,Uf=7681;var Ff=514;var Of=517;var ha=519,wg=512,Eg=513,Tg=514,Bf=515,Ag=516,Rg=517,Cg=518,Ig=519,md=35044;var gd="300 es",ci=2e3,ua=2001,Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xd=1234567,Jr=Math.PI/180,to=180/Math.PI;function mr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]).toLowerCase()}function Qe(n,t,e){return Math.max(t,Math.min(e,n))}function Ih(n,t){return(n%t+t)%t}function Pg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Lg(n,t,e){return n!==t?(e-n)/(t-n):0}function Kr(n,t,e){return(1-e)*n+e*t}function Dg(n,t,e,i){return Kr(n,t,1-Math.exp(-e*i))}function Ng(n,t=1){return t-Math.abs(Ih(n,t*2)-t)}function Ug(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Fg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Og(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Bg(n,t){return n+Math.random()*(t-n)}function kg(n){return n*(.5-Math.random())}function zg(n){n!==void 0&&(xd=n);let t=xd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hg(n){return n*Jr}function Vg(n){return n*to}function Gg(n){return(n&n-1)===0&&n!==0}function Wg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Xg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qg(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Js(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Je(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _s={DEG2RAD:Jr,RAD2DEG:to,generateUUID:mr,clamp:Qe,euclideanModulo:Ih,mapLinear:Pg,inverseLerp:Lg,lerp:Kr,damp:Dg,pingpong:Ng,smoothstep:Ug,smootherstep:Fg,randInt:Og,randFloat:Bg,randFloatSpread:kg,seededRandom:zg,degToRad:Hg,radToDeg:Vg,isPowerOfTwo:Gg,ceilPowerOfTwo:Wg,floorPowerOfTwo:Xg,setQuaternionFromProperEuler:qg,normalize:Je,denormalize:Js},qt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],_=s[7],E=s[2],A=s[5],R=s[8];return r[0]=o*x+a*v+l*E,r[3]=o*m+a*y+l*A,r[6]=o*p+a*_+l*R,r[1]=c*x+h*v+d*E,r[4]=c*m+h*y+d*A,r[7]=c*p+h*_+d*R,r[2]=u*x+f*v+g*E,r[5]=u*m+f*y+g*A,r[8]=u*p+f*_+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=e*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Rl.makeScale(t,e)),this}rotate(t){return this.premultiply(Rl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rl=new kt;function kf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yg(){let n=da("canvas");return n.style.display="block",n}var yd={};function Zr(n){n in yd||(yd[n]=!0,console.warn(n))}function Zg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function $g(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jg(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(n.r=hi(n.r),n.g=hi(n.g),n.b=hi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(n.r=er(n.r),n.g=er(n.g),n.b=er(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Pi?Ia:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _d=[.64,.33,.3,.6,.15,.06],vd=[.2126,.7152,.0722],Md=[.3127,.329],bd=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sd=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[pr]:{primaries:_d,whitePoint:Md,transfer:Ia,toXYZ:bd,fromXYZ:Sd,luminanceCoefficients:vd,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:_d,whitePoint:Md,transfer:ce,toXYZ:bd,fromXYZ:Sd,luminanceCoefficients:vd,outputColorSpaceConfig:{drawingBufferColorSpace:je}}});var Os,Gc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Os===void 0&&(Os=da("canvas")),Os.width=t.width,Os.height=t.height;let i=Os.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Os}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=da("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hi(e[i]/255)*255):e[i]=hi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kg=0,fa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=mr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cl(s[o].image)):r.push(Cl(s[o]))}else r=Cl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Cl(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Gc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jg=0,_n=class n extends Fi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=hs,s=hs,r=Yn,o=us,a=Dn,l=ui,c=n.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=mr(),this.name="",this.source=new fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pc:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case mc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pc:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case mc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Sf;_n.DEFAULT_ANISOTROPY=1;var oe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(f+1)/2,E=(p+1)/2,A=(h+u)/4,R=(d+x)/4,P=(g+m)/4;return y>_&&y>E?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=R/i):_>E?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=P/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=R/r,s=P/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wc=class extends Fi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new _n(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new fa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends Wc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},pa=class extends _n{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xc=class extends _n{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==g){let m=1-a,p=l*u+c*f+h*g+d*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let E=Math.sqrt(y),A=Math.atan2(E,p*v);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}let _=a*v;if(l=l*m+u*_,c=c*m+f*_,h=h*m+g*_,d=d*m+x*_,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Il.copy(this).projectOnVector(t),this.sub(Il)}reflect(t){return this.sub(Il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Il=new N,wd=new Un,Ee=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,In):In.fromBufferAttribute(r,o),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Do.copy(i.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vr),No.subVectors(this.max,Vr),Bs.subVectors(t.a,Vr),ks.subVectors(t.b,Vr),zs.subVectors(t.c,Vr),Ei.subVectors(ks,Bs),Ti.subVectors(zs,ks),ts.subVectors(Bs,zs);let e=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-ts.z,ts.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,ts.z,0,-ts.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-ts.y,ts.x,0];return!Pl(e,Bs,ks,zs,No)||(e=[1,0,0,0,1,0,0,0,1],!Pl(e,Bs,ks,zs,No))?!1:(Uo.crossVectors(Ei,Ti),e=[Uo.x,Uo.y,Uo.z],Pl(e,Bs,ks,zs,No))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ni=[new N,new N,new N,new N,new N,new N,new N,new N],In=new N,Do=new Ee,Bs=new N,ks=new N,zs=new N,Ei=new N,Ti=new N,ts=new N,Vr=new N,No=new N,Uo=new N,es=new N;function Pl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){es.fromArray(n,r);let a=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),h=i.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qg=new Ee,Gr=new N,Ll=new N,lr=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Qg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Gr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(Ll)),this.expandByPoint(Gr.copy(t.center).sub(Ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new N,Dl=new N,Fo=new N,Ai=new N,Nl=new N,Oo=new N,Ul=new N,Oi=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Dl.copy(t).add(e).multiplyScalar(.5),Fo.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(Dl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Fo),a=Ai.dot(this.direction),l=-Ai.dot(Fo),c=Ai.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Dl).addScaledVector(Fo,u),f}intersectSphere(t,e){ii.subVectors(t.center,this.origin);let i=ii.dot(this.direction),s=ii.dot(ii)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,i,s,r){Nl.subVectors(e,t),Oo.subVectors(i,t),Ul.crossVectors(Nl,Oo);let o=this.direction.dot(Ul),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,t);let l=a*this.direction.dot(Oo.crossVectors(Ai,Oo));if(l<0)return null;let c=a*this.direction.dot(Nl.cross(Ai));if(c<0||l+c>o)return null;let h=-a*Ai.dot(Ul);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class n{constructor(t,e,i,s,r,o,a,l,c,h,d,u,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,u,f,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,d,u,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),o=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(t0,t,e0)}lookAt(t,e,i){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ri.crossVectors(i,dn),Ri.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ri.crossVectors(i,dn)),Ri.normalize(),Bo.crossVectors(dn,Ri),s[0]=Ri.x,s[4]=Bo.x,s[8]=dn.x,s[1]=Ri.y,s[5]=Bo.y,s[9]=dn.y,s[2]=Ri.z,s[6]=Bo.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],y=i[7],_=i[11],E=i[15],A=s[0],R=s[4],P=s[8],M=s[12],b=s[1],I=s[5],S=s[9],C=s[13],D=s[2],O=s[6],F=s[10],G=s[14],U=s[3],Z=s[7],J=s[11],it=s[15];return r[0]=o*A+a*b+l*D+c*U,r[4]=o*R+a*I+l*O+c*Z,r[8]=o*P+a*S+l*F+c*J,r[12]=o*M+a*C+l*G+c*it,r[1]=h*A+d*b+u*D+f*U,r[5]=h*R+d*I+u*O+f*Z,r[9]=h*P+d*S+u*F+f*J,r[13]=h*M+d*C+u*G+f*it,r[2]=g*A+x*b+m*D+p*U,r[6]=g*R+x*I+m*O+p*Z,r[10]=g*P+x*S+m*F+p*J,r[14]=g*M+x*C+m*G+p*it,r[3]=v*A+y*b+_*D+E*U,r[7]=v*R+y*I+_*O+E*Z,r[11]=v*P+y*S+_*F+E*J,r[15]=v*M+y*C+_*G+E*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*c*d-r*a*u+i*c*u+s*a*f-i*l*f)+x*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+m*(+e*c*d-e*a*f-r*o*d+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*d+e*a*u+s*o*d-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=d*m*c-x*u*c+x*l*f-a*m*f-d*l*p+a*u*p,y=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,_=h*x*c-g*d*c+g*a*f-o*x*f-h*a*p+o*d*p,E=g*d*l-h*x*l-g*a*u+o*x*u+h*a*m-o*d*m,A=e*v+i*y+s*_+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=v*R,t[1]=(x*u*r-d*m*r-x*s*f+i*m*f+d*s*p-i*u*p)*R,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*R,t[3]=(d*l*r-a*u*r-d*s*c+i*u*c+a*s*f-i*l*f)*R,t[4]=y*R,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*R,t[8]=_*R,t[9]=(g*d*r-h*x*r-g*i*f+e*x*f+h*i*p-e*d*p)*R,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*R,t[11]=(h*a*r-o*d*r-h*i*c+e*d*c+o*i*f-e*a*f)*R,t[12]=E*R,t[13]=(h*x*s-g*d*s+g*i*u-e*x*u-h*i*m+e*d*m)*R,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*R,t[15]=(o*d*s-h*a*s+h*i*l-e*d*l-o*i*u+e*a*u)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,x=o*h,m=o*d,p=a*d,v=l*c,y=l*h,_=l*d,E=i.x,A=i.y,R=i.z;return s[0]=(1-(x+p))*E,s[1]=(f+_)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(u+p))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(g+y)*R,s[9]=(m-v)*R,s[10]=(1-(u+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),a=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);let c=1/r,h=1/o,d=1/a;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ci){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),f,g;if(a===ci)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ua)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ci){let l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(o-r),u=(e+t)*c,f=(i+s)*h,g,x;if(a===ci)g=(o+r)*d,x=-2*d;else if(a===ua)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Hs=new N,Pn=new le,t0=new N(0,0,0),e0=new N(1,1,1),Ri=new N,Bo=new N,dn=new N,Ed=new le,Td=new Un,Zn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ed.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ed,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Td.setFromEuler(this),this.setFromQuaternion(Td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},n0=0,Ad=new N,Vs=new Un,si=new le,ko=new N,Wr=new N,i0=new N,s0=new Un,Rd=new N(1,0,0),Cd=new N(0,1,0),Id=new N(0,0,1),Pd={type:"added"},r0={type:"removed"},Gs={type:"childadded",child:null},Fl={type:"childremoved",child:null},qe=class n extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Zn,i=new Un,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new kt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(Rd,t)}rotateY(t){return this.rotateOnAxis(Cd,t)}rotateZ(t){return this.rotateOnAxis(Id,t)}translateOnAxis(t,e){return Ad.copy(t).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rd,t)}translateY(t){return this.translateOnAxis(Cd,t)}translateZ(t){return this.translateOnAxis(Id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ko.copy(t):ko.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Wr,ko,this.up):si.lookAt(ko,Wr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(si),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pd),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(r0),Fl.child=t,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pd),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,i0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,s0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};qe.DEFAULT_UP=new N(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new N,ri=new N,Ol=new N,oi=new N,Ws=new N,Xs=new N,Ld=new N,Bl=new N,kl=new N,zl=new N,Hl=new oe,Vl=new oe,Gl=new oe,ls=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ln.subVectors(s,e),ri.subVectors(i,e),Ol.subVectors(t,e);let o=Ln.dot(Ln),a=Ln.dot(ri),l=Ln.dot(Ol),c=ri.dot(ri),h=ri.dot(Ol),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Hl.setScalar(0),Vl.setScalar(0),Gl.setScalar(0),Hl.fromBufferAttribute(t,e),Vl.fromBufferAttribute(t,i),Gl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Hl,r.x),o.addScaledVector(Vl,r.y),o.addScaledVector(Gl,r.z),o}static isFrontFacing(t,e,i,s){return Ln.subVectors(i,e),ri.subVectors(t,e),Ln.cross(ri).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Ln.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ws.subVectors(s,i),Xs.subVectors(r,i),Bl.subVectors(t,i);let l=Ws.dot(Bl),c=Xs.dot(Bl);if(l<=0&&c<=0)return e.copy(i);kl.subVectors(t,s);let h=Ws.dot(kl),d=Xs.dot(kl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ws,o);zl.subVectors(t,r);let f=Ws.dot(zl),g=Xs.dot(zl);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Xs,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Ld.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Ld,a);let p=1/(m+x+u);return o=x*p,a=u*p,e.copy(i).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},zo={h:0,s:0,l:0};function Wl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=Ih(t,1),e=Qe(e,0,1),i=Qe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Wl(o,r,t+1/3),this.g=Wl(o,r,t),this.b=Wl(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=zf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return ne.fromWorkingColorSpace(Ve.copy(this),t),Math.round(Qe(Ve.r*255,0,255))*65536+Math.round(Qe(Ve.g*255,0,255))*256+Math.round(Qe(Ve.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Ve.copy(this),e);let i=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=je){ne.fromWorkingColorSpace(Ve.copy(this),t);let e=Ve.r,i=Ve.g,s=Ve.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(zo);let i=Kr(Ci.h,zo.h,e),s=Kr(Ci.s,zo.s,e),r=Kr(Ci.l,zo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Xt;Xt.NAMES=zf;var o0=0,Bi=class extends Fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=mr(),this.name="",this.blending=Qs,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ha,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ic&&(i.blendSrc=this.blendSrc),this.blendDst!==sc&&(i.blendDst=this.blendDst),this.blendEquation!==as&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ha&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fi=class extends Bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new N,Ho=new qt,Me=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=md,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ho.fromBufferAttribute(this,e),Ho.applyMatrix3(t),this.setXY(e,Ho.x,Ho.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Js(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Js(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Js(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Js(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Js(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==md&&(t.usage=this.usage),t}};var ma=class extends Me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ga=class extends Me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xe=class extends Me{constructor(t,e,i){super(new Float32Array(t),e,i)}},a0=0,yn=new le,Xl=new qe,qs=new N,fn=new Ee,Xr=new Ee,De=new N,Re=class n extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kf(t)?ga:ma)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,i){return yn.makeTranslation(t,e,i),this.applyMatrix4(yn),this}scale(t,e,i){return yn.makeScale(t,e,i),this.applyMatrix4(yn),this}lookAt(t){return Xl.lookAt(t),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ee);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(fn.min,Xr.min),fn.expandByPoint(De),De.addVectors(fn.max,Xr.max),fn.expandByPoint(De)):(fn.expandByPoint(Xr.min),fn.expandByPoint(Xr.max))}fn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)De.fromBufferAttribute(a,c),l&&(qs.fromBufferAttribute(t,c),De.add(qs)),s=Math.max(s,i.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new N,l[P]=new N;let c=new N,h=new N,d=new N,u=new qt,f=new qt,g=new qt,x=new N,m=new N;function p(P,M,b){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,M),d.fromBufferAttribute(i,b),u.fromBufferAttribute(r,P),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(I),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[P].add(x),a[M].add(x),a[b].add(x),l[P].add(m),l[M].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,M=v.length;P<M;++P){let b=v[P],I=b.start,S=b.count;for(let C=I,D=I+S;C<D;C+=3)p(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new N,_=new N,E=new N,A=new N;function R(P){E.fromBufferAttribute(s,P),A.copy(E);let M=a[P];y.copy(M),y.sub(E.multiplyScalar(E.dot(M))).normalize(),_.crossVectors(A,M);let I=_.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,I)}for(let P=0,M=v.length;P<M;++P){let b=v[P],I=b.start,S=b.count;for(let C=I,D=I+S;C<D;C+=3)R(t.getX(C+0)),R(t.getX(C+1)),R(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Me(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dd=new le,ns=new Oi,Vo=new lr,Nd=new N,Go=new N,Wo=new N,Xo=new N,ql=new N,qo=new N,Ud=new N,Yo=new N,Jt=class extends qe{constructor(t=new Re,e=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(ql.fromBufferAttribute(d,t),o?qo.addScaledVector(ql,h):qo.addScaledVector(ql.sub(e),h))}e.add(qo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(Vo.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Vo,Nd)===null||ns.origin.distanceToSquared(Nd)>(t.far-t.near)**2))&&(Dd.copy(r).invert(),ns.copy(t.ray).applyMatrix4(Dd),!(i.boundingBox!==null&&ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,E=y;_<E;_+=3){let A=a.getX(_),R=a.getX(_+1),P=a.getX(_+2);s=Zo(this,p,t,i,c,h,d,A,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=Zo(this,o,t,i,c,h,d,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,E=y;_<E;_+=3){let A=_,R=_+1,P=_+2;s=Zo(this,p,t,i,c,h,d,A,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,_=m+2;s=Zo(this,o,t,i,c,h,d,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function l0(n,t,e,i,s,r,o,a){let l;if(t.side===We?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ui,a),l===null)return null;Yo.copy(a),Yo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Yo);return c<e.near||c>e.far?null:{distance:c,point:Yo.clone(),object:n}}function Zo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Go),n.getVertexPosition(l,Wo),n.getVertexPosition(c,Xo);let h=l0(n,t,e,i,Go,Wo,Xo,Ud);if(h){let d=new N;ls.getBarycoord(Ud,Go,Wo,Xo,d),s&&(h.uv=ls.getInterpolatedAttribute(s,a,l,c,d,new qt)),r&&(h.uv1=ls.getInterpolatedAttribute(r,a,l,c,d,new qt)),o&&(h.normal=ls.getInterpolatedAttribute(o,a,l,c,d,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};ls.getNormal(Go,Wo,Xo,u.normal),h.face=u,h.barycoord=d}return h}var fs=class n extends Re{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2));function g(x,m,p,v,y,_,E,A,R,P,M){let b=_/R,I=E/P,S=_/2,C=E/2,D=A/2,O=R+1,F=P+1,G=0,U=0,Z=new N;for(let J=0;J<F;J++){let it=J*I-C;for(let st=0;st<O;st++){let yt=st*b-S;Z[x]=yt*v,Z[m]=it*y,Z[p]=D,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[p]=A>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(st/R),d.push(1-J/P),G+=1}}for(let J=0;J<P;J++)for(let it=0;it<R;it++){let st=u+it+O*J,yt=u+it+O*(J+1),q=u+(it+1)+O*(J+1),K=u+(it+1)+O*J;l.push(st,yt,K),l.push(yt,q,K),U+=6}a.addGroup(f,U,M),f+=U,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ke(n){let t={};for(let e=0;e<n.length;e++){let i=cr(n[e]);for(let s in i)t[s]=i[s]}return t}function c0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var h0={clone:cr,merge:Ke},u0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends Bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u0,this.fragmentShader=d0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=c0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},xa=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new N,Fd=new qt,Od=new qt,Ue=class extends xa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=to*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return to*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,Fd,Od),e.subVectors(Od,Fd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ys=-90,Zs=1,qc=class extends qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(Ys,Zs,t,e);s.layers=this.layers,this.add(s);let r=new Ue(Ys,Zs,t,e);r.layers=this.layers,this.add(r);let o=new Ue(Ys,Zs,t,e);o.layers=this.layers,this.add(o);let a=new Ue(Ys,Zs,t,e);a.layers=this.layers,this.add(a);let l=new Ue(Ys,Zs,t,e);l.layers=this.layers,this.add(l);let c=new Ue(Ys,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ya=class extends _n{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:sr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yc=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ya(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fs(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:We,blending:Di});r.uniforms.tEquirect.value=e;let o=new Jt(s,r),a=e.minFilter;return e.minFilter===us&&(e.minFilter=Yn),new qc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Yl=new N,f0=new N,p0=new kt,pn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Yl.subVectors(i,e).cross(f0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Yl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||p0.getNormalMatrix(t),s=this.coplanarPoint(Yl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new lr,$o=new N,ps=class{constructor(t=new pn,e=new pn,i=new pn,s=new pn,r=new pn,o=new pn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ci){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],y=s[14],_=s[15];if(i[0].setComponents(l-r,u-c,m-f,_-p).normalize(),i[1].setComponents(l+r,u+c,m+f,_+p).normalize(),i[2].setComponents(l+o,u+h,m+g,_+v).normalize(),i[3].setComponents(l-o,u-h,m-g,_-v).normalize(),i[4].setComponents(l-a,u-d,m-x,_-y).normalize(),e===ci)i[5].setComponents(l+a,u+d,m+x,_+y).normalize();else if(e===ua)i[5].setComponents(a,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if($o.x=s.normal.x>0?t.max.x:t.min.x,$o.y=s.normal.y>0?t.max.y:t.min.y,$o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function m0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var _a=class n extends Re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*u-o;for(let y=0;y<c;y++){let _=y*d-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let y=v+c*p,_=v+c*(p+1),E=v+1+c*(p+1),A=v+1+c*p;f.push(y,_,A),f.push(_,E,A)}this.setIndex(f),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},g0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b0=`#ifdef USE_AOMAP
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
#endif`,S0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w0=`#ifdef USE_BATCHING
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
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,z0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ix=`#ifdef USE_GRADIENTMAP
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
}`,sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ax=`uniform bool receiveShadow;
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
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fx=`PhysicalMaterial material;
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
#endif`,px=`struct PhysicalMaterial {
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
}`,mx=`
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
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
#endif`,xx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_x=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ex=`#if defined( USE_POINTS_UV )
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
#endif`,Tx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Px=`#ifdef USE_MORPHTARGETS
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
#endif`,Lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bx=`#ifdef USE_NORMALMAP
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
#endif`,kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ty=`float getShadowMask() {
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
}`,ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ay=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,my=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gy=`uniform sampler2D t2D;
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`#include <common>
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
}`,by=`#if DEPTH_PACKING == 3200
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
}`,Sy=`#define DISTANCE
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
}`,wy=`#define DISTANCE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`uniform float scale;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Cy=`#include <common>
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Py=`#define LAMBERT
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
}`,Ly=`#define LAMBERT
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
}`,Dy=`#define MATCAP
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
}`,Ny=`#define MATCAP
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
}`,Uy=`#define NORMAL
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
}`,Fy=`#define NORMAL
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
}`,Oy=`#define PHONG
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
}`,By=`#define PHONG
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
}`,ky=`#define STANDARD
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
}`,zy=`#define STANDARD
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
}`,Hy=`#define TOON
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
}`,Vy=`#define TOON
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
}`,Gy=`uniform float size;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,qy=`uniform vec3 color;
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
}`,Yy=`uniform float rotation;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:g0,alphahash_pars_fragment:x0,alphamap_fragment:y0,alphamap_pars_fragment:_0,alphatest_fragment:v0,alphatest_pars_fragment:M0,aomap_fragment:b0,aomap_pars_fragment:S0,batching_pars_vertex:w0,batching_vertex:E0,begin_vertex:T0,beginnormal_vertex:A0,bsdfs:R0,iridescence_fragment:C0,bumpmap_pars_fragment:I0,clipping_planes_fragment:P0,clipping_planes_pars_fragment:L0,clipping_planes_pars_vertex:D0,clipping_planes_vertex:N0,color_fragment:U0,color_pars_fragment:F0,color_pars_vertex:O0,color_vertex:B0,common:k0,cube_uv_reflection_fragment:z0,defaultnormal_vertex:H0,displacementmap_pars_vertex:V0,displacementmap_vertex:G0,emissivemap_fragment:W0,emissivemap_pars_fragment:X0,colorspace_fragment:q0,colorspace_pars_fragment:Y0,envmap_fragment:Z0,envmap_common_pars_fragment:$0,envmap_pars_fragment:J0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:lx,envmap_vertex:j0,fog_vertex:Q0,fog_pars_vertex:tx,fog_fragment:ex,fog_pars_fragment:nx,gradientmap_pars_fragment:ix,lightmap_pars_fragment:sx,lights_lambert_fragment:rx,lights_lambert_pars_fragment:ox,lights_pars_begin:ax,lights_toon_fragment:cx,lights_toon_pars_fragment:hx,lights_phong_fragment:ux,lights_phong_pars_fragment:dx,lights_physical_fragment:fx,lights_physical_pars_fragment:px,lights_fragment_begin:mx,lights_fragment_maps:gx,lights_fragment_end:xx,logdepthbuf_fragment:yx,logdepthbuf_pars_fragment:_x,logdepthbuf_pars_vertex:vx,logdepthbuf_vertex:Mx,map_fragment:bx,map_pars_fragment:Sx,map_particle_fragment:wx,map_particle_pars_fragment:Ex,metalnessmap_fragment:Tx,metalnessmap_pars_fragment:Ax,morphinstance_vertex:Rx,morphcolor_vertex:Cx,morphnormal_vertex:Ix,morphtarget_pars_vertex:Px,morphtarget_vertex:Lx,normal_fragment_begin:Dx,normal_fragment_maps:Nx,normal_pars_fragment:Ux,normal_pars_vertex:Fx,normal_vertex:Ox,normalmap_pars_fragment:Bx,clearcoat_normal_fragment_begin:kx,clearcoat_normal_fragment_maps:zx,clearcoat_pars_fragment:Hx,iridescence_pars_fragment:Vx,opaque_fragment:Gx,packing:Wx,premultiplied_alpha_fragment:Xx,project_vertex:qx,dithering_fragment:Yx,dithering_pars_fragment:Zx,roughnessmap_fragment:$x,roughnessmap_pars_fragment:Jx,shadowmap_pars_fragment:Kx,shadowmap_pars_vertex:jx,shadowmap_vertex:Qx,shadowmask_pars_fragment:ty,skinbase_vertex:ey,skinning_pars_vertex:ny,skinning_vertex:iy,skinnormal_vertex:sy,specularmap_fragment:ry,specularmap_pars_fragment:oy,tonemapping_fragment:ay,tonemapping_pars_fragment:ly,transmission_fragment:cy,transmission_pars_fragment:hy,uv_pars_fragment:uy,uv_pars_vertex:dy,uv_vertex:fy,worldpos_vertex:py,background_vert:my,background_frag:gy,backgroundCube_vert:xy,backgroundCube_frag:yy,cube_vert:_y,cube_frag:vy,depth_vert:My,depth_frag:by,distanceRGBA_vert:Sy,distanceRGBA_frag:wy,equirect_vert:Ey,equirect_frag:Ty,linedashed_vert:Ay,linedashed_frag:Ry,meshbasic_vert:Cy,meshbasic_frag:Iy,meshlambert_vert:Py,meshlambert_frag:Ly,meshmatcap_vert:Dy,meshmatcap_frag:Ny,meshnormal_vert:Uy,meshnormal_frag:Fy,meshphong_vert:Oy,meshphong_frag:By,meshphysical_vert:ky,meshphysical_frag:zy,meshtoon_vert:Hy,meshtoon_frag:Vy,points_vert:Gy,points_frag:Wy,shadow_vert:Xy,shadow_frag:qy,sprite_vert:Yy,sprite_frag:Zy},ut={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},qn={basic:{uniforms:Ke([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ke([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ke([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ke([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ke([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ke([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ke([ut.points,ut.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ke([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ke([ut.common,ut.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ke([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ke([ut.sprite,ut.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ke([ut.common,ut.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ke([ut.lights,ut.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};qn.physical={uniforms:Ke([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Jo={r:0,b:0,g:0},ss=new Zn,$y=new le;function Jy(n,t,e,i,s,r,o){let a=new Xt(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,_=g(v);_===null?p(a,l):_&&_.isColor&&(p(_,1),y=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,y){let _=g(y);_&&(_.isCubeTexture||_.mapping===Ca)?(h===void 0&&(h=new Jt(new fs(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:cr(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ss.copy(y.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($y.makeRotationFromEuler(ss)),h.material.toneMapped=ne.getTransfer(_.colorSpace)!==ce,(d!==_||u!==_.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,f=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Jt(new _a(2,2),new $n({name:"BackgroundMaterial",uniforms:cr(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ne.getTransfer(_.colorSpace)!==ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(Jo,Hf(n)),i.buffers.color.setClear(Jo.r,Jo.g,Jo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:m}}function Ky(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(b,I,S,C,D){let O=!1,F=d(C,S,I);r!==F&&(r=F,c(r.object)),O=f(b,C,S,D),O&&g(b,C,S,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(b,I,S,C),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function d(b,I,S){let C=S.wireframe===!0,D=i[b.id];D===void 0&&(D={},i[b.id]=D);let O=D[I.id];O===void 0&&(O={},D[I.id]=O);let F=O[C];return F===void 0&&(F=u(l()),O[C]=F),F}function u(b){let I=[],S=[],C=[];for(let D=0;D<e;D++)I[D]=0,S[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:S,attributeDivisors:C,object:b,attributes:{},index:null}}function f(b,I,S,C){let D=r.attributes,O=I.attributes,F=0,G=S.getAttributes();for(let U in G)if(G[U].location>=0){let J=D[U],it=O[U];if(it===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(it=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(it=b.instanceColor)),J===void 0||J.attribute!==it||it&&J.data!==it.data)return!0;F++}return r.attributesNum!==F||r.index!==C}function g(b,I,S,C){let D={},O=I.attributes,F=0,G=S.getAttributes();for(let U in G)if(G[U].location>=0){let J=O[U];J===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));let it={};it.attribute=J,J&&J.data&&(it.data=J.data),D[U]=it,F++}r.attributes=D,r.attributesNum=F,r.index=C}function x(){let b=r.newAttributes;for(let I=0,S=b.length;I<S;I++)b[I]=0}function m(b){p(b,0)}function p(b,I){let S=r.newAttributes,C=r.enabledAttributes,D=r.attributeDivisors;S[b]=1,C[b]===0&&(n.enableVertexAttribArray(b),C[b]=1),D[b]!==I&&(n.vertexAttribDivisor(b,I),D[b]=I)}function v(){let b=r.newAttributes,I=r.enabledAttributes;for(let S=0,C=I.length;S<C;S++)I[S]!==b[S]&&(n.disableVertexAttribArray(S),I[S]=0)}function y(b,I,S,C,D,O,F){F===!0?n.vertexAttribIPointer(b,I,S,D,O):n.vertexAttribPointer(b,I,S,C,D,O)}function _(b,I,S,C){x();let D=C.attributes,O=S.getAttributes(),F=I.defaultAttributeValues;for(let G in O){let U=O[G];if(U.location>=0){let Z=D[G];if(Z===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){let J=Z.normalized,it=Z.itemSize,st=t.get(Z);if(st===void 0)continue;let yt=st.buffer,q=st.type,K=st.bytesPerElement,dt=q===n.INT||q===n.UNSIGNED_INT||Z.gpuType===wh;if(Z.isInterleavedBufferAttribute){let ht=Z.data,Rt=ht.stride,Nt=Z.offset;if(ht.isInstancedInterleavedBuffer){for(let Ft=0;Ft<U.locationSize;Ft++)p(U.location+Ft,ht.meshPerAttribute);b.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ft=0;Ft<U.locationSize;Ft++)m(U.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let Ft=0;Ft<U.locationSize;Ft++)y(U.location+Ft,it/U.locationSize,q,J,Rt*K,(Nt+it/U.locationSize*Ft)*K,dt)}else{if(Z.isInstancedBufferAttribute){for(let ht=0;ht<U.locationSize;ht++)p(U.location+ht,Z.meshPerAttribute);b.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ht=0;ht<U.locationSize;ht++)m(U.location+ht);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let ht=0;ht<U.locationSize;ht++)y(U.location+ht,it/U.locationSize,q,J,it*K,it/U.locationSize*ht*K,dt)}}else if(F!==void 0){let J=F[G];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(U.location,J);break;case 3:n.vertexAttrib3fv(U.location,J);break;case 4:n.vertexAttrib4fv(U.location,J);break;default:n.vertexAttrib1fv(U.location,J)}}}}v()}function E(){P();for(let b in i){let I=i[b];for(let S in I){let C=I[S];for(let D in C)h(C[D].object),delete C[D];delete I[S]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;let I=i[b.id];for(let S in I){let C=I[S];for(let D in C)h(C[D].object),delete C[D];delete I[S]}delete i[b.id]}function R(b){for(let I in i){let S=i[I];if(S[b.id]===void 0)continue;let C=S[b.id];for(let D in C)h(C[D].object),delete C[D];delete S[b.id]}}function P(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function jy(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Qy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Dn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===ao&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ui&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==li&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:E,maxSamples:A}}function t_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new pn,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,y=v*4,_=p.clippingState||null;l.value=_,_=h(g,u,y,f);for(let E=0;E!==y;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==x;++y,_+=4)o.copy(d[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function e_(n){let t=new WeakMap;function e(o,a){return a===dc?o.mapping=sr:a===fc&&(o.mapping=rr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===dc||a===fc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Yc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var hr=class extends xa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ks=4,Bd=[.125,.215,.35,.446,.526,.582],cs=20,Zl=new hr,kd=new Xt,$l=null,Jl=0,Kl=0,jl=!1,os=(1+Math.sqrt(5))/2,$s=1/os,zd=[new N(-os,$s,0),new N(os,$s,0),new N(-$s,0,os),new N($s,0,os),new N(0,os,-$s),new N(0,os,$s),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],ur=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){$l=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($l,Jl,Kl),this._renderer.xr.enabled=jl,t.scissorTest=!1,Ko(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===sr||t.mapping===rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$l=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:ao,format:Dn,colorSpace:pr,depthBuffer:!1},s=Hd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n_(r)),this._blurMaterial=i_(r,t,e)}return s}_compileMaterial(t){let e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,Zl)}_sceneToCubeUV(t,e,i,s){let a=new Ue(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(kd),h.toneMapping=Ni,h.autoClear=!1;let f=new fi({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),g=new Jt(new fs,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(kd),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let y=this._cubeSize;Ko(s,v*y,p>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===sr||t.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ko(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Zl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zd[(s-r-1)%zd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Jt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*cs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):cs;m>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cs}`);let p=[],v=0;for(let R=0;R<cs;++R){let P=R/x,M=Math.exp(-P*P/2);p.push(M),R===0?v+=M:R<m&&(v+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-i;let _=this._sizeLods[s],E=3*_*(s>y-Ks?s-y+Ks:0),A=4*(this._cubeSize-_);Ko(e,E,A,3*_,2*_),l.setRenderTarget(e),l.render(d,Zl)}};function n_(n){let t=[],e=[],i=[],s=n,r=n-Ks+1+Bd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ks?l=Bd[o-n+Ks-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),y=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,P=A>2?0:-1,M=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];v.set(M,x*g*A),y.set(u,m*g*A);let b=[A,A,A,A,A,A];_.set(b,p*g*A)}let E=new Re;E.setAttribute("position",new Me(v,x)),E.setAttribute("uv",new Me(y,m)),E.setAttribute("faceIndex",new Me(_,p)),t.push(E),s>Ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Hd(n,t,e){let i=new di(n,t,e);return i.texture.mapping=Ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ko(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function i_(n,t,e){let i=new Float32Array(cs),s=new N(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Vd(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Gd(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Ph(){return`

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
	`}function s_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===dc||l===fc,h=l===sr||l===rr;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ur(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ur(n)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function r_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Zr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function o_(n,t,e,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)t.update(u[g],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let y=0,_=v.length;y<_;y+=3){let E=v[y+0],A=v[y+1],R=v[y+2];u.push(E,A,A,R,R,E)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let E=y+0,A=y+1,R=y+2;u.push(E,A,A,R,R,E)}}else return;let m=new(kf(u)?ga:ma)(u,1);m.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function a_(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,u*o,g),e.update(f,i,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function d(u,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function l_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function c_(n,t,e){let i=new WeakMap,s=new oe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let M=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*E*4*d),R=new pa(A,_,E,d);R.type=li,R.needsUpdate=!0;let P=y*4;for(let b=0;b<d;b++){let I=m[b],S=p[b],C=v[b],D=_*E*4*b;for(let O=0;O<I.count;O++){let F=O*P;f===!0&&(s.fromBufferAttribute(I,O),A[D+F+0]=s.x,A[D+F+1]=s.y,A[D+F+2]=s.z,A[D+F+3]=0),g===!0&&(s.fromBufferAttribute(S,O),A[D+F+4]=s.x,A[D+F+5]=s.y,A[D+F+6]=s.z,A[D+F+7]=0),x===!0&&(s.fromBufferAttribute(C,O),A[D+F+8]=s.x,A[D+F+9]=s.y,A[D+F+10]=s.z,A[D+F+11]=C.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new qt(_,E)},i.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function h_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var va=class extends _n{constructor(t,e,i,s,r,o,a,l,c,h=tr){if(h!==tr&&h!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===tr&&(i=ds),i===void 0&&h===ar&&(i=or),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Nn,this.minFilter=l!==void 0?l:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gf=new _n,Wd=new va(1,1),Wf=new pa,Xf=new Xc,qf=new ya,Xd=[],qd=[],Yd=new Float32Array(16),Zd=new Float32Array(9),$d=new Float32Array(4);function gr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Xd[s];if(r===void 0&&(r=new Float32Array(s),Xd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Pe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Le(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Pa(n,t){let e=qd[t];e===void 0&&(e=new Int32Array(t),qd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function u_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2fv(this.addr,t),Le(e,t)}}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;n.uniform3fv(this.addr,t),Le(e,t)}}function p_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4fv(this.addr,t),Le(e,t)}}function m_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;$d.set(i),n.uniformMatrix2fv(this.addr,!1,$d),Le(e,i)}}function g_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Zd.set(i),n.uniformMatrix3fv(this.addr,!1,Zd),Le(e,i)}}function x_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Yd.set(i),n.uniformMatrix4fv(this.addr,!1,Yd),Le(e,i)}}function y_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2iv(this.addr,t),Le(e,t)}}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3iv(this.addr,t),Le(e,t)}}function M_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4iv(this.addr,t),Le(e,t)}}function b_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function S_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2uiv(this.addr,t),Le(e,t)}}function w_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3uiv(this.addr,t),Le(e,t)}}function E_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4uiv(this.addr,t),Le(e,t)}}function T_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Wd.compareFunction=Bf,r=Wd):r=Gf,e.setTexture2D(t||r,s)}function A_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Xf,s)}function R_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||qf,s)}function C_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Wf,s)}function I_(n){switch(n){case 5126:return u_;case 35664:return d_;case 35665:return f_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return y_;case 35667:case 35671:return __;case 35668:case 35672:return v_;case 35669:case 35673:return M_;case 5125:return b_;case 36294:return S_;case 36295:return w_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}function P_(n,t){n.uniform1fv(this.addr,t)}function L_(n,t){let e=gr(t,this.size,2);n.uniform2fv(this.addr,e)}function D_(n,t){let e=gr(t,this.size,3);n.uniform3fv(this.addr,e)}function N_(n,t){let e=gr(t,this.size,4);n.uniform4fv(this.addr,e)}function U_(n,t){let e=gr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function F_(n,t){let e=gr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function O_(n,t){let e=gr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function B_(n,t){n.uniform1iv(this.addr,t)}function k_(n,t){n.uniform2iv(this.addr,t)}function z_(n,t){n.uniform3iv(this.addr,t)}function H_(n,t){n.uniform4iv(this.addr,t)}function V_(n,t){n.uniform1uiv(this.addr,t)}function G_(n,t){n.uniform2uiv(this.addr,t)}function W_(n,t){n.uniform3uiv(this.addr,t)}function X_(n,t){n.uniform4uiv(this.addr,t)}function q_(n,t,e){let i=this.cache,s=t.length,r=Pa(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Gf,r[o])}function Y_(n,t,e){let i=this.cache,s=t.length,r=Pa(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xf,r[o])}function Z_(n,t,e){let i=this.cache,s=t.length,r=Pa(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||qf,r[o])}function $_(n,t,e){let i=this.cache,s=t.length,r=Pa(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wf,r[o])}function J_(n){switch(n){case 5126:return P_;case 35664:return L_;case 35665:return D_;case 35666:return N_;case 35674:return U_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return k_;case 35668:case 35672:return z_;case 35669:case 35673:return H_;case 5125:return V_;case 36294:return G_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return $_}}var Zc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=I_(e.type)}},$c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J_(e.type)}},Jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ql=/(\w+)(\])?(\[|\.)?/g;function Jd(n,t){n.seq.push(t),n.map[t.id]=t}function K_(n,t,e){let i=n.name,s=i.length;for(Ql.lastIndex=0;;){let r=Ql.exec(i),o=Ql.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jd(e,c===void 0?new Zc(a,n,t):new $c(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Jc(a),Jd(e,d)),e=d}}}var nr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);K_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Kd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var j_=37297,Q_=0;function tv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var jd=new kt;function ev(n){ne._getMatrix(jd,ne.workingColorSpace,n);let t=`mat3( ${jd.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case Ia:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Qd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+tv(n.getShaderSource(t),o)}else return s}function nv(n,t){let e=ev(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function iv(n,t){let e;switch(t){case pg:e="Linear";break;case mg:e="Reinhard";break;case gg:e="Cineon";break;case Sh:e="ACESFilmic";break;case yg:e="AgX";break;case _g:e="Neutral";break;case xg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jo=new N;function sv(){ne.getLuminanceCoefficients(jo);let n=jo.x.toFixed(4),t=jo.y.toFixed(4),e=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function ov(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function av(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function $r(n){return n!==""}function tf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ef(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(n){return n.replace(lv,hv)}var cv=new Map;function hv(n,t){let e=Wt[t];if(e===void 0){let i=cv.get(t);if(i!==void 0)e=Wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Kc(e)}var uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(n){return n.replace(uv,dv)}function dv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function fv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Mf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===bh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function pv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case sr:case rr:t="ENVMAP_TYPE_CUBE";break;case Ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case rr:t="ENVMAP_MODE_REFRACTION";break}return t}function gv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bf:t="ENVMAP_BLENDING_MULTIPLY";break;case dg:t="ENVMAP_BLENDING_MIX";break;case fg:t="ENVMAP_BLENDING_ADD";break}return t}function xv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function yv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=fv(e),c=pv(e),h=mv(e),d=gv(e),u=xv(e),f=rv(e),g=ov(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($r).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($r).join(`
`),p.length>0&&(p+=`
`)):(m=[sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),p=[sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Ni?iv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,nv("linearToOutputTexel",e.outputColorSpace),sv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),o=Kc(o),o=tf(o,e),o=ef(o,e),a=Kc(a),a=tf(a,e),a=ef(a,e),o=nf(o),a=nf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,_=v+p+a,E=Kd(s,s.VERTEX_SHADER,y),A=Kd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(I){if(n.debug.checkShaderErrors){let S=s.getProgramInfoLog(x).trim(),C=s.getShaderInfoLog(E).trim(),D=s.getShaderInfoLog(A).trim(),O=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,A);else{let G=Qd(s,E,"vertex"),U=Qd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+S+`
`+G+`
`+U)}else S!==""?console.warn("THREE.WebGLProgram: Program Info Log:",S):(C===""||D==="")&&(F=!1);F&&(I.diagnostics={runnable:O,programLog:S,vertexShader:{log:C,prefix:m},fragmentShader:{log:D,prefix:p}})}s.deleteShader(E),s.deleteShader(A),P=new nr(s,x),M=av(s,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,j_)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var _v=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qc(t),e.set(t,i)),i}},Qc=class{constructor(t){this.id=_v++,this.code=t,this.usedTimes=0}};function vv(n,t,e,i,s,r,o){let a=new eo,l=new jc,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,I,S,C){let D=S.fog,O=C.geometry,F=M.isMeshStandardMaterial?S.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||F),U=G&&G.mapping===Ca?G.image.height:null,Z=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let J=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,it=J!==void 0?J.length:0,st=0;O.morphAttributes.position!==void 0&&(st=1),O.morphAttributes.normal!==void 0&&(st=2),O.morphAttributes.color!==void 0&&(st=3);let yt,q,K,dt;if(Z){let ae=qn[Z];yt=ae.vertexShader,q=ae.fragmentShader}else yt=M.vertexShader,q=M.fragmentShader,l.update(M),K=l.getVertexShaderID(M),dt=l.getFragmentShaderID(M);let ht=n.getRenderTarget(),Rt=n.state.buffers.depth.getReversed(),Nt=C.isInstancedMesh===!0,Ft=C.isBatchedMesh===!0,he=!!M.map,$t=!!M.matcap,_e=!!G,z=!!M.aoMap,nn=!!M.lightMap,Kt=!!M.bumpMap,jt=!!M.normalMap,Pt=!!M.displacementMap,pe=!!M.emissiveMap,It=!!M.metalnessMap,L=!!M.roughnessMap,w=M.anisotropy>0,V=M.clearcoat>0,j=M.dispersion>0,nt=M.iridescence>0,$=M.sheen>0,Tt=M.transmission>0,pt=w&&!!M.anisotropyMap,_t=V&&!!M.clearcoatMap,ee=V&&!!M.clearcoatNormalMap,at=V&&!!M.clearcoatRoughnessMap,vt=nt&&!!M.iridescenceMap,Lt=nt&&!!M.iridescenceThicknessMap,Ot=$&&!!M.sheenColorMap,Mt=$&&!!M.sheenRoughnessMap,Qt=!!M.specularMap,Gt=!!M.specularColorMap,ue=!!M.specularIntensityMap,B=Tt&&!!M.transmissionMap,ft=Tt&&!!M.thicknessMap,Y=!!M.gradientMap,Q=!!M.alphaMap,xt=M.alphaTest>0,mt=!!M.alphaHash,zt=!!M.extensions,we=Ni;M.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(we=n.toneMapping);let ze={shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:yt,fragmentShader:q,defines:M.defines,customVertexShaderID:K,customFragmentShaderID:dt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&C._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&C.instanceColor!==null,instancingMorph:Nt&&C.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:pr,alphaToCoverage:!!M.alphaToCoverage,map:he,matcap:$t,envMap:_e,envMapMode:_e&&G.mapping,envMapCubeUVHeight:U,aoMap:z,lightMap:nn,bumpMap:Kt,normalMap:jt,displacementMap:u&&Pt,emissiveMap:pe,normalMapObjectSpace:jt&&M.normalMapType===Sg,normalMapTangentSpace:jt&&M.normalMapType===Nf,metalnessMap:It,roughnessMap:L,anisotropy:w,anisotropyMap:pt,clearcoat:V,clearcoatMap:_t,clearcoatNormalMap:ee,clearcoatRoughnessMap:at,dispersion:j,iridescence:nt,iridescenceMap:vt,iridescenceThicknessMap:Lt,sheen:$,sheenColorMap:Ot,sheenRoughnessMap:Mt,specularMap:Qt,specularColorMap:Gt,specularIntensityMap:ue,transmission:Tt,transmissionMap:B,thicknessMap:ft,gradientMap:Y,opaque:M.transparent===!1&&M.blending===Qs&&M.alphaToCoverage===!1,alphaMap:Q,alphaTest:xt,alphaHash:mt,combine:M.combine,mapUv:he&&x(M.map.channel),aoMapUv:z&&x(M.aoMap.channel),lightMapUv:nn&&x(M.lightMap.channel),bumpMapUv:Kt&&x(M.bumpMap.channel),normalMapUv:jt&&x(M.normalMap.channel),displacementMapUv:Pt&&x(M.displacementMap.channel),emissiveMapUv:pe&&x(M.emissiveMap.channel),metalnessMapUv:It&&x(M.metalnessMap.channel),roughnessMapUv:L&&x(M.roughnessMap.channel),anisotropyMapUv:pt&&x(M.anisotropyMap.channel),clearcoatMapUv:_t&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&x(M.sheenRoughnessMap.channel),specularMapUv:Qt&&x(M.specularMap.channel),specularColorMapUv:Gt&&x(M.specularColorMap.channel),specularIntensityMapUv:ue&&x(M.specularIntensityMap.channel),transmissionMapUv:B&&x(M.transmissionMap.channel),thicknessMapUv:ft&&x(M.thicknessMap.channel),alphaMapUv:Q&&x(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(jt||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(he||Q),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Rt,skinning:C.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:st,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:we,decodeVideoTexture:he&&M.map.isVideoTexture===!0&&ne.getTransfer(M.map.colorSpace)===ce,decodeVideoTextureEmissive:pe&&M.emissiveMap.isVideoTexture===!0&&ne.getTransfer(M.emissiveMap.colorSpace)===ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ge,flipSided:M.side===We,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:zt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&M.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(v(b,M),y(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=g[M.type],I;if(b){let S=qn[b];I=h0.clone(S.uniforms)}else I=M.uniforms;return I}function E(M,b){let I;for(let S=0,C=h.length;S<C;S++){let D=h[S];if(D.cacheKey===b){I=D,++I.usedTimes;break}}return I===void 0&&(I=new yv(n,b,M,r),h.push(I)),I}function A(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:P}}function Mv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function bv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function rf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function of(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,u,f,g,x,m){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function a(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||bv),i.length>1&&i.sort(u||rf),s.length>1&&s.sort(u||rf)}function h(){for(let d=t,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Sv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new of,n.set(i,[o])):s>=r.length?(o=new of,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function wv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Xt};break;case"SpotLight":e={position:new N,direction:new N,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function Ev(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Tv=0;function Av(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Rv(n){let t=new wv,e=Ev(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new le,o=new le;function a(c){let h=0,d=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,y=0,_=0,E=0,A=0,R=0;c.sort(Av);for(let M=0,b=c.length;M<b;M++){let I=c[M],S=I.color,C=I.intensity,D=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=S.r*C,d+=S.g*C,u+=S.b*C;else if(I.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(I.sh.coefficients[F],C);R++}else if(I.isDirectionalLight){let F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,U=e.get(I);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,i.directionalShadow[f]=U,i.directionalShadowMap[f]=O,i.directionalShadowMatrix[f]=I.shadow.matrix,v++}i.directional[f]=F,f++}else if(I.isSpotLight){let F=t.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(S).multiplyScalar(C),F.distance=D,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,i.spot[x]=F;let G=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,G.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[x]=G.matrix,I.castShadow){let U=e.get(I);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,i.spotShadow[x]=U,i.spotShadowMap[x]=O,_++}x++}else if(I.isRectAreaLight){let F=t.get(I);F.color.copy(S).multiplyScalar(C),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=F,m++}else if(I.isPointLight){let F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){let G=I.shadow,U=e.get(I);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,U.shadowCameraNear=G.camera.near,U.shadowCameraFar=G.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=I.shadow.matrix,y++}i.point[g]=F,g++}else if(I.isHemisphereLight){let F=t.get(I);F.skyColor.copy(I.color).multiplyScalar(C),F.groundColor.copy(I.groundColor).multiplyScalar(C),i.hemi[p]=F,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==v||P.numPointShadows!==y||P.numSpotShadows!==_||P.numSpotMaps!==E||P.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,P.directionalLength=f,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=v,P.numPointShadows=y,P.numSpotShadows=_,P.numSpotMaps=E,P.numLightProbes=R,i.version=Tv++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function af(n){let t=new Rv(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Cv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new af(n),t.set(s,[a])):r>=o.length?(a=new af(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var th=class extends Bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Mg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},eh=class extends Bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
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
}`;function Lv(n,t,e){let i=new ps,s=new qt,r=new qt,o=new oe,a=new th({depthPacking:bg}),l=new eh,c={},h=e.maxTextureSize,d={[Ui]:We,[We]:Ui,[Ge]:Ge},u=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Iv,fragmentShader:Pv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Re;g.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Jt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mf;let p=this.type;this.render=function(A,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),S=n.state;S.setBlending(Di),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let C=p!==ai&&this.type===ai,D=p===ai&&this.type!==ai;for(let O=0,F=A.length;O<F;O++){let G=A[O],U=G.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let Z=U.getFrameExtents();if(s.multiply(Z),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,U.mapSize.y=r.y)),U.map===null||C===!0||D===!0){let it=this.type!==ai?{minFilter:Nn,magFilter:Nn}:{};U.map!==null&&U.map.dispose(),U.map=new di(s.x,s.y,it),U.map.texture.name=G.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let J=U.getViewportCount();for(let it=0;it<J;it++){let st=U.getViewport(it);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),S.viewport(o),U.updateMatrices(G,it),i=U.getFrustum(),_(R,P,U.camera,G,this.type)}U.isPointLightShadow!==!0&&this.type===ai&&v(U,P),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,b,I)};function v(A,R){let P=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new di(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,P,u,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,P,f,x,null)}function y(A,R,P,M){let b=null,I=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)b=I;else if(b=P.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let S=b.uuid,C=R.uuid,D=c[S];D===void 0&&(D={},c[S]=D);let O=D[C];O===void 0&&(O=b.clone(),D[C]=O,R.addEventListener("dispose",E)),b=O}if(b.visible=R.visible,b.wireframe=R.wireframe,M===ai?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:d[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let S=n.properties.get(b);S.light=P}return b}function _(A,R,P,M,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===ai)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let C=t.update(A),D=A.material;if(Array.isArray(D)){let O=C.groups;for(let F=0,G=O.length;F<G;F++){let U=O[F],Z=D[U.materialIndex];if(Z&&Z.visible){let J=y(A,Z,M,b);A.onBeforeShadow(n,A,R,P,C,J,U),n.renderBufferDirect(P,null,C,J,A,U),A.onAfterShadow(n,A,R,P,C,J,U)}}}else if(D.visible){let O=y(A,D,M,b);A.onBeforeShadow(n,A,R,P,C,O,null),n.renderBufferDirect(P,null,C,O,A,null),A.onAfterShadow(n,A,R,P,C,O,null)}}let S=A.children;for(let C=0,D=S.length;C<D;C++)_(S[C],R,P,M,b)}function E(A){A.target.removeEventListener("dispose",E);for(let P in c){let M=c[P],b=A.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var Dv={[rc]:oc,[ac]:hc,[lc]:uc,[ir]:cc,[oc]:rc,[hc]:ac,[uc]:lc,[cc]:ir};function Nv(n,t){function e(){let B=!1,ft=new oe,Y=null,Q=new oe(0,0,0,0);return{setMask:function(xt){Y!==xt&&!B&&(n.colorMask(xt,xt,xt,xt),Y=xt)},setLocked:function(xt){B=xt},setClear:function(xt,mt,zt,we,ze){ze===!0&&(xt*=we,mt*=we,zt*=we),ft.set(xt,mt,zt,we),Q.equals(ft)===!1&&(n.clearColor(xt,mt,zt,we),Q.copy(ft))},reset:function(){B=!1,Y=null,Q.set(-1,0,0,0)}}}function i(){let B=!1,ft=!1,Y=null,Q=null,xt=null;return{setReversed:function(mt){if(ft!==mt){let zt=t.get("EXT_clip_control");ft?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);let we=xt;xt=null,this.setClear(we)}ft=mt},getReversed:function(){return ft},setTest:function(mt){mt?ht(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(mt){Y!==mt&&!B&&(n.depthMask(mt),Y=mt)},setFunc:function(mt){if(ft&&(mt=Dv[mt]),Q!==mt){switch(mt){case rc:n.depthFunc(n.NEVER);break;case oc:n.depthFunc(n.ALWAYS);break;case ac:n.depthFunc(n.LESS);break;case ir:n.depthFunc(n.LEQUAL);break;case lc:n.depthFunc(n.EQUAL);break;case cc:n.depthFunc(n.GEQUAL);break;case hc:n.depthFunc(n.GREATER);break;case uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=mt}},setLocked:function(mt){B=mt},setClear:function(mt){xt!==mt&&(ft&&(mt=1-mt),n.clearDepth(mt),xt=mt)},reset:function(){B=!1,Y=null,Q=null,xt=null,ft=!1}}}function s(){let B=!1,ft=null,Y=null,Q=null,xt=null,mt=null,zt=null,we=null,ze=null;return{setTest:function(ae){B||(ae?ht(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(ae){ft!==ae&&!B&&(n.stencilMask(ae),ft=ae)},setFunc:function(ae,Rn,ti){(Y!==ae||Q!==Rn||xt!==ti)&&(n.stencilFunc(ae,Rn,ti),Y=ae,Q=Rn,xt=ti)},setOp:function(ae,Rn,ti){(mt!==ae||zt!==Rn||we!==ti)&&(n.stencilOp(ae,Rn,ti),mt=ae,zt=Rn,we=ti)},setLocked:function(ae){B=ae},setClear:function(ae){ze!==ae&&(n.clearStencil(ae),ze=ae)},reset:function(){B=!1,ft=null,Y=null,Q=null,xt=null,mt=null,zt=null,we=null,ze=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,E=null,A=null,R=new Xt(0,0,0),P=0,M=!1,b=null,I=null,S=null,C=null,D=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=G>=1):U.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=G>=2);let Z=null,J={},it=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),yt=new oe().fromArray(it),q=new oe().fromArray(st);function K(B,ft,Y,Q){let xt=new Uint8Array(4),mt=n.createTexture();n.bindTexture(B,mt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let zt=0;zt<Y;zt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(ft+zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return mt}let dt={};dt[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(n.DEPTH_TEST),o.setFunc(ir),Kt(!1),jt(ld),ht(n.CULL_FACE),z(Di);function ht(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function Rt(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function Nt(B,ft){return d[B]!==ft?(n.bindFramebuffer(B,ft),d[B]=ft,B===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ft),B===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function Ft(B,ft){let Y=f,Q=!1;if(B){Y=u.get(ft),Y===void 0&&(Y=[],u.set(ft,Y));let xt=B.textures;if(Y.length!==xt.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,zt=xt.length;mt<zt;mt++)Y[mt]=n.COLOR_ATTACHMENT0+mt;Y.length=xt.length,Q=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,Q=!0);Q&&n.drawBuffers(Y)}function he(B){return g!==B?(n.useProgram(B),g=B,!0):!1}let $t={[as]:n.FUNC_ADD,[$m]:n.FUNC_SUBTRACT,[Jm]:n.FUNC_REVERSE_SUBTRACT};$t[Km]=n.MIN,$t[jm]=n.MAX;let _e={[Qm]:n.ZERO,[tg]:n.ONE,[eg]:n.SRC_COLOR,[ic]:n.SRC_ALPHA,[ag]:n.SRC_ALPHA_SATURATE,[rg]:n.DST_COLOR,[ig]:n.DST_ALPHA,[ng]:n.ONE_MINUS_SRC_COLOR,[sc]:n.ONE_MINUS_SRC_ALPHA,[og]:n.ONE_MINUS_DST_COLOR,[sg]:n.ONE_MINUS_DST_ALPHA,[lg]:n.CONSTANT_COLOR,[cg]:n.ONE_MINUS_CONSTANT_COLOR,[hg]:n.CONSTANT_ALPHA,[ug]:n.ONE_MINUS_CONSTANT_ALPHA};function z(B,ft,Y,Q,xt,mt,zt,we,ze,ae){if(B===Di){x===!0&&(Rt(n.BLEND),x=!1);return}if(x===!1&&(ht(n.BLEND),x=!0),B!==Zm){if(B!==m||ae!==M){if((p!==as||_!==as)&&(n.blendEquation(n.FUNC_ADD),p=as,_=as),ae)switch(B){case Qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cd:n.blendFunc(n.ONE,n.ONE);break;case hd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ud:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cd:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case hd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ud:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,y=null,E=null,A=null,R.set(0,0,0),P=0,m=B,M=ae}return}xt=xt||ft,mt=mt||Y,zt=zt||Q,(ft!==p||xt!==_)&&(n.blendEquationSeparate($t[ft],$t[xt]),p=ft,_=xt),(Y!==v||Q!==y||mt!==E||zt!==A)&&(n.blendFuncSeparate(_e[Y],_e[Q],_e[mt],_e[zt]),v=Y,y=Q,E=mt,A=zt),(we.equals(R)===!1||ze!==P)&&(n.blendColor(we.r,we.g,we.b,ze),R.copy(we),P=ze),m=B,M=!1}function nn(B,ft){B.side===Ge?Rt(n.CULL_FACE):ht(n.CULL_FACE);let Y=B.side===We;ft&&(Y=!Y),Kt(Y),B.blending===Qs&&B.transparent===!1?z(Di):z(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Q=B.stencilWrite;a.setTest(Q),Q&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),pe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(B){b!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),b=B)}function jt(B){B!==qm?(ht(n.CULL_FACE),B!==I&&(B===ld?n.cullFace(n.BACK):B===Ym?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),I=B}function Pt(B){B!==S&&(F&&n.lineWidth(B),S=B)}function pe(B,ft,Y){B?(ht(n.POLYGON_OFFSET_FILL),(C!==ft||D!==Y)&&(n.polygonOffset(ft,Y),C=ft,D=Y)):Rt(n.POLYGON_OFFSET_FILL)}function It(B){B?ht(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function L(B){B===void 0&&(B=n.TEXTURE0+O-1),Z!==B&&(n.activeTexture(B),Z=B)}function w(B,ft,Y){Y===void 0&&(Z===null?Y=n.TEXTURE0+O-1:Y=Z);let Q=J[Y];Q===void 0&&(Q={type:void 0,texture:void 0},J[Y]=Q),(Q.type!==B||Q.texture!==ft)&&(Z!==Y&&(n.activeTexture(Y),Z=Y),n.bindTexture(B,ft||dt[B]),Q.type=B,Q.texture=ft)}function V(){let B=J[Z];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function nt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Tt(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _t(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function vt(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Lt(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ot(B){yt.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),yt.copy(B))}function Mt(B){q.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),q.copy(B))}function Qt(B,ft){let Y=c.get(ft);Y===void 0&&(Y=new WeakMap,c.set(ft,Y));let Q=Y.get(B);Q===void 0&&(Q=n.getUniformBlockIndex(ft,B.name),Y.set(B,Q))}function Gt(B,ft){let Q=c.get(ft).get(B);l.get(ft)!==Q&&(n.uniformBlockBinding(ft,Q,B.__bindingPointIndex),l.set(ft,Q))}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Z=null,J={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,E=null,A=null,R=new Xt(0,0,0),P=0,M=!1,b=null,I=null,S=null,C=null,D=null,yt.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Rt,bindFramebuffer:Nt,drawBuffers:Ft,useProgram:he,setBlending:z,setMaterial:nn,setFlipSided:Kt,setCullFace:jt,setLineWidth:Pt,setPolygonOffset:pe,setScissorTest:It,activeTexture:L,bindTexture:w,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:nt,texImage2D:vt,texImage3D:Lt,updateUBOMapping:Qt,uniformBlockBinding:Gt,texStorage2D:ee,texStorage3D:at,texSubImage2D:$,texSubImage3D:Tt,compressedTexSubImage2D:pt,compressedTexSubImage3D:_t,scissor:Ot,viewport:Mt,reset:ue}}function lf(n,t,e,i){let s=Uv(i);switch(e){case Af:return n*t;case Cf:return n*t;case If:return n*t*2;case Pf:return n*t/s.components*s.byteLength;case Ah:return n*t/s.components*s.byteLength;case Lf:return n*t*2/s.components*s.byteLength;case Rh:return n*t*2/s.components*s.byteLength;case Rf:return n*t*3/s.components*s.byteLength;case Dn:return n*t*4/s.components*s.byteLength;case Ch:return n*t*4/s.components*s.byteLength;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oa:case aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xc:case _c:return Math.max(n,16)*Math.max(t,8)/4;case gc:case yc:return Math.max(n,8)*Math.max(t,8)/2;case vc:case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case la:case Oc:case Bc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Df:case kc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case zc:case Hc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Uv(n){switch(n){case ui:case wf:return{byteLength:1,components:1};case Qr:case Ef:case ao:return{byteLength:2,components:1};case Eh:case Th:return{byteLength:2,components:4};case ds:case wh:case li:return{byteLength:4,components:1};case Tf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Fv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return f?new OffscreenCanvas(L,w):da("canvas")}function x(L,w,V){let j=1,nt=It(L);if((nt.width>V||nt.height>V)&&(j=V/Math.max(nt.width,nt.height)),j<1)if(typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&L instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&L instanceof ImageBitmap||typeof VideoFrame!="undefined"&&L instanceof VideoFrame){let $=Math.floor(j*nt.width),Tt=Math.floor(j*nt.height);d===void 0&&(d=g($,Tt));let pt=w?g($,Tt):d;return pt.width=$,pt.height=Tt,pt.getContext("2d").drawImage(L,0,0,$,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+$+"x"+Tt+")."),pt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(L,w,V,j,nt=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let $=w;if(w===n.RED&&(V===n.FLOAT&&($=n.R32F),V===n.HALF_FLOAT&&($=n.R16F),V===n.UNSIGNED_BYTE&&($=n.R8)),w===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.R8UI),V===n.UNSIGNED_SHORT&&($=n.R16UI),V===n.UNSIGNED_INT&&($=n.R32UI),V===n.BYTE&&($=n.R8I),V===n.SHORT&&($=n.R16I),V===n.INT&&($=n.R32I)),w===n.RG&&(V===n.FLOAT&&($=n.RG32F),V===n.HALF_FLOAT&&($=n.RG16F),V===n.UNSIGNED_BYTE&&($=n.RG8)),w===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RG8UI),V===n.UNSIGNED_SHORT&&($=n.RG16UI),V===n.UNSIGNED_INT&&($=n.RG32UI),V===n.BYTE&&($=n.RG8I),V===n.SHORT&&($=n.RG16I),V===n.INT&&($=n.RG32I)),w===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RGB8UI),V===n.UNSIGNED_SHORT&&($=n.RGB16UI),V===n.UNSIGNED_INT&&($=n.RGB32UI),V===n.BYTE&&($=n.RGB8I),V===n.SHORT&&($=n.RGB16I),V===n.INT&&($=n.RGB32I)),w===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RGBA8UI),V===n.UNSIGNED_SHORT&&($=n.RGBA16UI),V===n.UNSIGNED_INT&&($=n.RGBA32UI),V===n.BYTE&&($=n.RGBA8I),V===n.SHORT&&($=n.RGBA16I),V===n.INT&&($=n.RGBA32I)),w===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),w===n.RGBA){let Tt=nt?Ia:ne.getTransfer(j);V===n.FLOAT&&($=n.RGBA32F),V===n.HALF_FLOAT&&($=n.RGBA16F),V===n.UNSIGNED_BYTE&&($=Tt===ce?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(L,w){let V;return L?w===null||w===ds||w===or?V=n.DEPTH24_STENCIL8:w===li?V=n.DEPTH32F_STENCIL8:w===Qr&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ds||w===or?V=n.DEPTH_COMPONENT24:w===li?V=n.DEPTH_COMPONENT32F:w===Qr&&(V=n.DEPTH_COMPONENT16),V}function E(L,w){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Nn&&L.minFilter!==Yn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function A(L){let w=L.target;w.removeEventListener("dispose",A),P(w),w.isVideoTexture&&h.delete(w)}function R(L){let w=L.target;w.removeEventListener("dispose",R),b(w)}function P(L){let w=i.get(L);if(w.__webglInit===void 0)return;let V=L.source,j=u.get(V);if(j){let nt=j[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&M(L),Object.keys(j).length===0&&u.delete(V)}i.remove(L)}function M(L){let w=i.get(L);n.deleteTexture(w.__webglTexture);let V=L.source,j=u.get(V);delete j[w.__cacheKey],o.memory.textures--}function b(L){let w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let nt=0;nt<w.__webglFramebuffer[j].length;nt++)n.deleteFramebuffer(w.__webglFramebuffer[j][nt]);else n.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)n.deleteFramebuffer(w.__webglFramebuffer[j]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=L.textures;for(let j=0,nt=V.length;j<nt;j++){let $=i.get(V[j]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(V[j])}i.remove(L)}let I=0;function S(){I=0}function C(){let L=I;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),I+=1,L}function D(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function O(L,w){let V=i.get(L);if(L.isVideoTexture&&Pt(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){let j=L.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,L,w);return}}e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+w)}function F(L,w){let V=i.get(L);if(L.version>0&&V.__version!==L.version){q(V,L,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+w)}function G(L,w){let V=i.get(L);if(L.version>0&&V.__version!==L.version){q(V,L,w);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+w)}function U(L,w){let V=i.get(L);if(L.version>0&&V.__version!==L.version){K(V,L,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+w)}let Z={[pc]:n.REPEAT,[hs]:n.CLAMP_TO_EDGE,[mc]:n.MIRRORED_REPEAT},J={[Nn]:n.NEAREST,[vg]:n.NEAREST_MIPMAP_NEAREST,[Lo]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[Tl]:n.LINEAR_MIPMAP_NEAREST,[us]:n.LINEAR_MIPMAP_LINEAR},it={[wg]:n.NEVER,[Ig]:n.ALWAYS,[Eg]:n.LESS,[Bf]:n.LEQUAL,[Tg]:n.EQUAL,[Cg]:n.GEQUAL,[Ag]:n.GREATER,[Rg]:n.NOTEQUAL};function st(L,w){if(w.type===li&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Yn||w.magFilter===Tl||w.magFilter===Lo||w.magFilter===us||w.minFilter===Yn||w.minFilter===Tl||w.minFilter===Lo||w.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Z[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Z[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Z[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,J[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,J[w.minFilter]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,it[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Nn||w.minFilter!==Lo&&w.minFilter!==us||w.type===li&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function yt(L,w){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",A));let j=w.source,nt=u.get(j);nt===void 0&&(nt={},u.set(j,nt));let $=D(w);if($!==L.__cacheKey){nt[$]===void 0&&(nt[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),nt[$].usedTimes++;let Tt=nt[L.__cacheKey];Tt!==void 0&&(nt[L.__cacheKey].usedTimes--,Tt.usedTimes===0&&M(w)),L.__cacheKey=$,L.__webglTexture=nt[$].texture}return V}function q(L,w,V){let j=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=n.TEXTURE_3D);let nt=yt(L,w),$=w.source;e.bindTexture(j,L.__webglTexture,n.TEXTURE0+V);let Tt=i.get($);if($.version!==Tt.__version||nt===!0){e.activeTexture(n.TEXTURE0+V);let pt=ne.getPrimaries(ne.workingColorSpace),_t=w.colorSpace===Pi?null:ne.getPrimaries(w.colorSpace),ee=w.colorSpace===Pi||pt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let at=x(w.image,!1,s.maxTextureSize);at=pe(w,at);let vt=r.convert(w.format,w.colorSpace),Lt=r.convert(w.type),Ot=y(w.internalFormat,vt,Lt,w.colorSpace,w.isVideoTexture);st(j,w);let Mt,Qt=w.mipmaps,Gt=w.isVideoTexture!==!0,ue=Tt.__version===void 0||nt===!0,B=$.dataReady,ft=E(w,at);if(w.isDepthTexture)Ot=_(w.format===ar,w.type),ue&&(Gt?e.texStorage2D(n.TEXTURE_2D,1,Ot,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Ot,at.width,at.height,0,vt,Lt,null));else if(w.isDataTexture)if(Qt.length>0){Gt&&ue&&e.texStorage2D(n.TEXTURE_2D,ft,Ot,Qt[0].width,Qt[0].height);for(let Y=0,Q=Qt.length;Y<Q;Y++)Mt=Qt[Y],Gt?B&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,vt,Lt,Mt.data):e.texImage2D(n.TEXTURE_2D,Y,Ot,Mt.width,Mt.height,0,vt,Lt,Mt.data);w.generateMipmaps=!1}else Gt?(ue&&e.texStorage2D(n.TEXTURE_2D,ft,Ot,at.width,at.height),B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at.width,at.height,vt,Lt,at.data)):e.texImage2D(n.TEXTURE_2D,0,Ot,at.width,at.height,0,vt,Lt,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Gt&&ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Ot,Qt[0].width,Qt[0].height,at.depth);for(let Y=0,Q=Qt.length;Y<Q;Y++)if(Mt=Qt[Y],w.format!==Dn)if(vt!==null)if(Gt){if(B)if(w.layerUpdates.size>0){let xt=lf(Mt.width,Mt.height,w.format,w.type);for(let mt of w.layerUpdates){let zt=Mt.data.subarray(mt*xt/Mt.data.BYTES_PER_ELEMENT,(mt+1)*xt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,mt,Mt.width,Mt.height,1,vt,zt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Mt.width,Mt.height,at.depth,vt,Mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Ot,Mt.width,Mt.height,at.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Mt.width,Mt.height,at.depth,vt,Lt,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,Ot,Mt.width,Mt.height,at.depth,0,vt,Lt,Mt.data)}else{Gt&&ue&&e.texStorage2D(n.TEXTURE_2D,ft,Ot,Qt[0].width,Qt[0].height);for(let Y=0,Q=Qt.length;Y<Q;Y++)Mt=Qt[Y],w.format!==Dn?vt!==null?Gt?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,vt,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,Ot,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?B&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,vt,Lt,Mt.data):e.texImage2D(n.TEXTURE_2D,Y,Ot,Mt.width,Mt.height,0,vt,Lt,Mt.data)}else if(w.isDataArrayTexture)if(Gt){if(ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Ot,at.width,at.height,at.depth),B)if(w.layerUpdates.size>0){let Y=lf(at.width,at.height,w.format,w.type);for(let Q of w.layerUpdates){let xt=at.data.subarray(Q*Y/at.data.BYTES_PER_ELEMENT,(Q+1)*Y/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,at.width,at.height,1,vt,Lt,xt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,vt,Lt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ot,at.width,at.height,at.depth,0,vt,Lt,at.data);else if(w.isData3DTexture)Gt?(ue&&e.texStorage3D(n.TEXTURE_3D,ft,Ot,at.width,at.height,at.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,vt,Lt,at.data)):e.texImage3D(n.TEXTURE_3D,0,Ot,at.width,at.height,at.depth,0,vt,Lt,at.data);else if(w.isFramebufferTexture){if(ue)if(Gt)e.texStorage2D(n.TEXTURE_2D,ft,Ot,at.width,at.height);else{let Y=at.width,Q=at.height;for(let xt=0;xt<ft;xt++)e.texImage2D(n.TEXTURE_2D,xt,Ot,Y,Q,0,vt,Lt,null),Y>>=1,Q>>=1}}else if(Qt.length>0){if(Gt&&ue){let Y=It(Qt[0]);e.texStorage2D(n.TEXTURE_2D,ft,Ot,Y.width,Y.height)}for(let Y=0,Q=Qt.length;Y<Q;Y++)Mt=Qt[Y],Gt?B&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,vt,Lt,Mt):e.texImage2D(n.TEXTURE_2D,Y,Ot,vt,Lt,Mt);w.generateMipmaps=!1}else if(Gt){if(ue){let Y=It(at);e.texStorage2D(n.TEXTURE_2D,ft,Ot,Y.width,Y.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,Lt,at)}else e.texImage2D(n.TEXTURE_2D,0,Ot,vt,Lt,at);m(w)&&p(j),Tt.__version=$.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function K(L,w,V){if(w.image.length!==6)return;let j=yt(L,w),nt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+V);let $=i.get(nt);if(nt.version!==$.__version||j===!0){e.activeTexture(n.TEXTURE0+V);let Tt=ne.getPrimaries(ne.workingColorSpace),pt=w.colorSpace===Pi?null:ne.getPrimaries(w.colorSpace),_t=w.colorSpace===Pi||Tt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let ee=w.isCompressedTexture||w.image[0].isCompressedTexture,at=w.image[0]&&w.image[0].isDataTexture,vt=[];for(let Q=0;Q<6;Q++)!ee&&!at?vt[Q]=x(w.image[Q],!0,s.maxCubemapSize):vt[Q]=at?w.image[Q].image:w.image[Q],vt[Q]=pe(w,vt[Q]);let Lt=vt[0],Ot=r.convert(w.format,w.colorSpace),Mt=r.convert(w.type),Qt=y(w.internalFormat,Ot,Mt,w.colorSpace),Gt=w.isVideoTexture!==!0,ue=$.__version===void 0||j===!0,B=nt.dataReady,ft=E(w,Lt);st(n.TEXTURE_CUBE_MAP,w);let Y;if(ee){Gt&&ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,Qt,Lt.width,Lt.height);for(let Q=0;Q<6;Q++){Y=vt[Q].mipmaps;for(let xt=0;xt<Y.length;xt++){let mt=Y[xt];w.format!==Dn?Ot!==null?Gt?B&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,0,0,mt.width,mt.height,Ot,mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,Qt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,0,0,mt.width,mt.height,Ot,Mt,mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,Qt,mt.width,mt.height,0,Ot,Mt,mt.data)}}}else{if(Y=w.mipmaps,Gt&&ue){Y.length>0&&ft++;let Q=It(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,Qt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(at){Gt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,vt[Q].width,vt[Q].height,Ot,Mt,vt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Qt,vt[Q].width,vt[Q].height,0,Ot,Mt,vt[Q].data);for(let xt=0;xt<Y.length;xt++){let zt=Y[xt].image[Q].image;Gt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,0,0,zt.width,zt.height,Ot,Mt,zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,Qt,zt.width,zt.height,0,Ot,Mt,zt.data)}}else{Gt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ot,Mt,vt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Qt,Ot,Mt,vt[Q]);for(let xt=0;xt<Y.length;xt++){let mt=Y[xt];Gt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,0,0,Ot,Mt,mt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,Qt,Ot,Mt,mt.image[Q])}}}m(w)&&p(n.TEXTURE_CUBE_MAP),$.__version=nt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function dt(L,w,V,j,nt,$){let Tt=r.convert(V.format,V.colorSpace),pt=r.convert(V.type),_t=y(V.internalFormat,Tt,pt,V.colorSpace),ee=i.get(w),at=i.get(V);if(at.__renderTarget=w,!ee.__hasExternalTextures){let vt=Math.max(1,w.width>>$),Lt=Math.max(1,w.height>>$);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,$,_t,vt,Lt,w.depth,0,Tt,pt,null):e.texImage2D(nt,$,_t,vt,Lt,0,Tt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),jt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,nt,at.__webglTexture,0,Kt(w)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,nt,at.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(L,w,V){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){let j=w.depthTexture,nt=j&&j.isDepthTexture?j.type:null,$=_(w.stencilBuffer,nt),Tt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=Kt(w);jt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,$,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,$,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,$,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,L)}else{let j=w.textures;for(let nt=0;nt<j.length;nt++){let $=j[nt],Tt=r.convert($.format,$.colorSpace),pt=r.convert($.type),_t=y($.internalFormat,Tt,pt,$.colorSpace),ee=Kt(w);V&&jt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,_t,w.width,w.height):jt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ee,_t,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,_t,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);let nt=j.__webglTexture,$=Kt(w);if(w.depthTexture.format===tr)jt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(w.depthTexture.format===ar)jt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Nt(L){let w=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let j=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){let nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",nt)};j.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=j}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Rt(w.__webglFramebuffer,L)}else if(V){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=n.createRenderbuffer(),ht(w.__webglDepthbuffer[j],L,!1);else{let nt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,$)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),ht(w.__webglDepthbuffer,L,!1);else{let j=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(L,w,V){let j=i.get(L);w!==void 0&&dt(j.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Nt(L)}function he(L){let w=L.texture,V=i.get(L),j=i.get(w);L.addEventListener("dispose",R);let nt=L.textures,$=L.isWebGLCubeRenderTarget===!0,Tt=nt.length>1;if(Tt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=w.version,o.memory.textures++),$){V.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[pt]=[];for(let _t=0;_t<w.mipmaps.length;_t++)V.__webglFramebuffer[pt][_t]=n.createFramebuffer()}else V.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let pt=0;pt<w.mipmaps.length;pt++)V.__webglFramebuffer[pt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let pt=0,_t=nt.length;pt<_t;pt++){let ee=i.get(nt[pt]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&jt(L)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pt=0;pt<nt.length;pt++){let _t=nt[pt];V.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[pt]);let ee=r.convert(_t.format,_t.colorSpace),at=r.convert(_t.type),vt=y(_t.internalFormat,ee,at,_t.colorSpace,L.isXRRenderTarget===!0),Lt=Kt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,vt,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,V.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ht(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),st(n.TEXTURE_CUBE_MAP,w);for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)dt(V.__webglFramebuffer[pt][_t],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,_t);else dt(V.__webglFramebuffer[pt],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(w)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let pt=0,_t=nt.length;pt<_t;pt++){let ee=nt[pt],at=i.get(ee);e.bindTexture(n.TEXTURE_2D,at.__webglTexture),st(n.TEXTURE_2D,ee),dt(V.__webglFramebuffer,L,ee,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,0),m(ee)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,j.__webglTexture),st(pt,w),w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)dt(V.__webglFramebuffer[_t],L,w,n.COLOR_ATTACHMENT0,pt,_t);else dt(V.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,pt,0);m(w)&&p(pt),e.unbindTexture()}L.depthBuffer&&Nt(L)}function $t(L){let w=L.textures;for(let V=0,j=w.length;V<j;V++){let nt=w[V];if(m(nt)){let $=v(L),Tt=i.get(nt).__webglTexture;e.bindTexture($,Tt),p($),e.unbindTexture()}}}let _e=[],z=[];function nn(L){if(L.samples>0){if(jt(L)===!1){let w=L.textures,V=L.width,j=L.height,nt=n.COLOR_BUFFER_BIT,$=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(L),pt=w.length>1;if(pt)for(let _t=0;_t<w.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let _t=0;_t<w.length;_t++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[_t]);let ee=i.get(w[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,V,j,0,0,V,j,nt,n.NEAREST),l===!0&&(_e.length=0,z.length=0,_e.push(n.COLOR_ATTACHMENT0+_t),L.depthBuffer&&L.resolveDepthBuffer===!1&&(_e.push($),z.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let _t=0;_t<w.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[_t]);let ee=i.get(w[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,ee,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Kt(L){return Math.min(s.maxSamples,L.samples)}function jt(L){let w=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Pt(L){let w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function pe(L,w){let V=L.colorSpace,j=L.format,nt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==pr&&V!==Pi&&(ne.getTransfer(V)===ce?(j!==Dn||nt!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function It(L){return typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame!="undefined"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=S,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=G,this.setTextureCube=U,this.rebindTextures=Ft,this.setupRenderTarget=he,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=jt}function Ov(n,t){function e(i,s=Pi){let r,o=ne.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===Eh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Th)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wf)return n.BYTE;if(i===Ef)return n.SHORT;if(i===Qr)return n.UNSIGNED_SHORT;if(i===wh)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===ao)return n.HALF_FLOAT;if(i===Af)return n.ALPHA;if(i===Rf)return n.RGB;if(i===Dn)return n.RGBA;if(i===Cf)return n.LUMINANCE;if(i===If)return n.LUMINANCE_ALPHA;if(i===tr)return n.DEPTH_COMPONENT;if(i===ar)return n.DEPTH_STENCIL;if(i===Pf)return n.RED;if(i===Ah)return n.RED_INTEGER;if(i===Lf)return n.RG;if(i===Rh)return n.RG_INTEGER;if(i===Ch)return n.RGBA_INTEGER;if(i===sa||i===ra||i===oa||i===aa)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gc||i===xc||i===yc||i===_c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vc||i===Mc||i===bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vc||i===Mc)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sc||i===wc||i===Ec||i===Tc||i===Ac||i===Rc||i===Cc||i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ec)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ac)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ic)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===la||i===Oc||i===Bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===la)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Df||i===kc||i===zc||i===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===la)return r.COMPRESSED_RED_RGTC1_EXT;if(i===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var nh=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Li=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bv={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Li;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zv=`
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

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new _n,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new $n({vertexShader:kv,fragmentShader:zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new _a(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends Fi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=new ih,m=e.getContextAttributes(),p=null,v=null,y=[],_=[],E=new qt,A=null,R=new Ue;R.viewport=new oe;let P=new Ue;P.viewport=new oe;let M=[R,P],b=new nh,I=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=y[q];return K===void 0&&(K=new jr,y[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=y[q];return K===void 0&&(K=new jr,y[q]=K),K.getGripSpace()},this.getHand=function(q){let K=y[q];return K===void 0&&(K=new jr,y[q]=K),K.getHandSpace()};function C(q){let K=_.indexOf(q.inputSource);if(K===-1)return;let dt=y[K];dt!==void 0&&(dt.update(q.inputSource,q.frame,c||o),dt.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",O);for(let q=0;q<y.length;q++){let K=_[q];K!==null&&(_[q]=null,y[q].disconnect(K))}I=null,S=null,x.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,v=null,yt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",D),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let K={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new di(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let K=null,dt=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=m.stencil?ar:tr,dt=m.stencil?or:ds);let Rt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new di(u.textureWidth,u.textureHeight,{format:Dn,type:ui,depthTexture:new va(u.textureWidth,u.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),yt.setContext(s),yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(q){for(let K=0;K<q.removed.length;K++){let dt=q.removed[K],ht=_.indexOf(dt);ht>=0&&(_[ht]=null,y[ht].disconnect(dt))}for(let K=0;K<q.added.length;K++){let dt=q.added[K],ht=_.indexOf(dt);if(ht===-1){for(let Nt=0;Nt<y.length;Nt++)if(Nt>=_.length){_.push(dt),ht=Nt;break}else if(_[Nt]===null){_[Nt]=dt,ht=Nt;break}if(ht===-1)break}let Rt=y[ht];Rt&&Rt.connect(dt)}}let F=new N,G=new N;function U(q,K,dt){F.setFromMatrixPosition(K.matrixWorld),G.setFromMatrixPosition(dt.matrixWorld);let ht=F.distanceTo(G),Rt=K.projectionMatrix.elements,Nt=dt.projectionMatrix.elements,Ft=Rt[14]/(Rt[10]-1),he=Rt[14]/(Rt[10]+1),$t=(Rt[9]+1)/Rt[5],_e=(Rt[9]-1)/Rt[5],z=(Rt[8]-1)/Rt[0],nn=(Nt[8]+1)/Nt[0],Kt=Ft*z,jt=Ft*nn,Pt=ht/(-z+nn),pe=Pt*-z;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(pe),q.translateZ(Pt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Rt[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let It=Ft+Pt,L=he+Pt,w=Kt-pe,V=jt+(ht-pe),j=$t*he/L*It,nt=_e*he/L*It;q.projectionMatrix.makePerspective(w,V,j,nt,It,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Z(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let K=q.near,dt=q.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(dt=x.depthFar)),b.near=P.near=R.near=K,b.far=P.far=R.far=dt,(I!==b.near||S!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,S=b.far),R.layers.mask=q.layers.mask|2,P.layers.mask=q.layers.mask|4,b.layers.mask=R.layers.mask|P.layers.mask;let ht=q.parent,Rt=b.cameras;Z(b,ht);for(let Nt=0;Nt<Rt.length;Nt++)Z(Rt[Nt],ht);Rt.length===2?U(b,R,P):b.projectionMatrix.copy(R.projectionMatrix),J(q,b,ht)};function J(q,K,dt){dt===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(dt.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=to*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let it=null;function st(q,K){if(h=K.getViewerPose(c||o),g=K,h!==null){let dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let ht=!1;dt.length!==b.cameras.length&&(b.cameras.length=0,ht=!0);for(let Nt=0;Nt<dt.length;Nt++){let Ft=dt[Nt],he=null;if(f!==null)he=f.getViewport(Ft);else{let _e=d.getViewSubImage(u,Ft);he=_e.viewport,Nt===0&&(t.setRenderTargetTextures(v,_e.colorTexture,u.ignoreDepthValues?void 0:_e.depthStencilTexture),t.setRenderTarget(v))}let $t=M[Nt];$t===void 0&&($t=new Ue,$t.layers.enable(Nt),$t.viewport=new oe,M[Nt]=$t),$t.matrix.fromArray(Ft.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Ft.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(he.x,he.y,he.width,he.height),Nt===0&&(b.matrix.copy($t.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ht===!0&&b.cameras.push($t)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let Nt=d.getDepthInformation(dt[0]);Nt&&Nt.isValid&&Nt.texture&&x.init(t,Nt,s.renderState)}}for(let dt=0;dt<y.length;dt++){let ht=_[dt],Rt=y[dt];ht!==null&&Rt!==void 0&&Rt.update(ht,K,c||o)}it&&it(q,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let yt=new Vf;yt.setAnimationLoop(st),this.setAnimationLoop=function(q){it=q},this.dispose=function(){}}},rs=new Zn,Hv=new le;function Vv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Hf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===We&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===We&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,rs.copy(_),rs.x*=-1,rs.y*=-1,rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),m.envMapRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(rs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gv(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;i.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let E=y.program;i.updateUBOMapping(v,E);let A=t.render.frame;r[v.id]!==A&&(u(v),r[v.id]=A)}function h(v){let y=d();v.__bindingPointIndex=y;let _=n.createBuffer(),E=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,E,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let y=s[v.id],_=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,R=_.length;A<R;A++){let P=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,b=P.length;M<b;M++){let I=P[M];if(f(I,A,M,E)===!0){let S=I.__offset,C=Array.isArray(I.value)?I.value:[I.value],D=0;for(let O=0;O<C.length;O++){let F=C[O],G=x(F);typeof F=="number"||typeof F=="boolean"?(I.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,S+D,I.__data)):F.isMatrix3?(I.__data[0]=F.elements[0],I.__data[1]=F.elements[1],I.__data[2]=F.elements[2],I.__data[3]=0,I.__data[4]=F.elements[3],I.__data[5]=F.elements[4],I.__data[6]=F.elements[5],I.__data[7]=0,I.__data[8]=F.elements[6],I.__data[9]=F.elements[7],I.__data[10]=F.elements[8],I.__data[11]=0):(F.toArray(I.__data,D),D+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,S,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,y,_,E){let A=v.value,R=y+"_"+_;if(E[R]===void 0)return typeof A=="number"||typeof A=="boolean"?E[R]=A:E[R]=A.clone(),!0;{let P=E[R];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return E[R]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(v){let y=v.uniforms,_=0,E=16;for(let R=0,P=y.length;R<P;R++){let M=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,I=M.length;b<I;b++){let S=M[b],C=Array.isArray(S.value)?S.value:[S.value];for(let D=0,O=C.length;D<O;D++){let F=C[D],G=x(F),U=_%E,Z=U%G.boundary,J=U+Z;_+=Z,J!==0&&E-J<G.storage&&(_+=E-J),S.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=_,_+=G.storage}}}let A=_%E;return A>0&&(_+=E-A),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ma=class{constructor(t={}){let{canvas:e=Yg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this.toneMapping=Ni,this.toneMappingExposure=1;let _=this,E=!1,A=0,R=0,P=null,M=-1,b=null,I=new oe,S=new oe,C=null,D=new Xt(0),O=0,F=e.width,G=e.height,U=1,Z=null,J=null,it=new oe(0,0,F,G),st=new oe(0,0,F,G),yt=!1,q=new ps,K=!1,dt=!1,ht=new le,Rt=new le,Nt=new N,Ft=new oe,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function _e(){return P===null?U:1}let z=i;function nn(T,k){return e.getContext(T,k)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mh}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),z===null){let k="webgl2";if(z=nn(k,T),z===null)throw nn(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Kt,jt,Pt,pe,It,L,w,V,j,nt,$,Tt,pt,_t,ee,at,vt,Lt,Ot,Mt,Qt,Gt,ue,B;function ft(){Kt=new r_(z),Kt.init(),Gt=new Ov(z,Kt),jt=new Qy(z,Kt,t,Gt),Pt=new Nv(z,Kt),jt.reverseDepthBuffer&&u&&Pt.buffers.depth.setReversed(!0),pe=new l_(z),It=new Mv,L=new Fv(z,Kt,Pt,It,jt,Gt,pe),w=new e_(_),V=new s_(_),j=new m0(z),ue=new Ky(z,j),nt=new o_(z,j,pe,ue),$=new h_(z,nt,j,pe),Ot=new c_(z,jt,L),at=new t_(It),Tt=new vv(_,w,V,Kt,jt,ue,at),pt=new Vv(_,It),_t=new Sv,ee=new Cv(Kt),Lt=new Jy(_,w,V,Pt,$,f,l),vt=new Lv(_,$,jt),B=new Gv(z,pe,jt,Pt),Mt=new jy(z,Kt,pe),Qt=new a_(z,Kt,pe),pe.programs=Tt.programs,_.capabilities=jt,_.extensions=Kt,_.properties=It,_.renderLists=_t,_.shadowMap=vt,_.state=Pt,_.info=pe}ft();let Y=new sh(_,z);this.xr=Y,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=Kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(T){T!==void 0&&(U=T,this.setSize(F,G,!1))},this.getSize=function(T){return T.set(F,G)},this.setSize=function(T,k,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,G=k,e.width=Math.floor(T*U),e.height=Math.floor(k*U),W===!0&&(e.style.width=T+"px",e.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(F*U,G*U).floor()},this.setDrawingBufferSize=function(T,k,W){F=T,G=k,U=W,e.width=Math.floor(T*W),e.height=Math.floor(k*W),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(it)},this.setViewport=function(T,k,W,X){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,k,W,X),Pt.viewport(I.copy(it).multiplyScalar(U).round())},this.getScissor=function(T){return T.copy(st)},this.setScissor=function(T,k,W,X){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,k,W,X),Pt.scissor(S.copy(st).multiplyScalar(U).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(T){Pt.setScissorTest(yt=T)},this.setOpaqueSort=function(T){Z=T},this.setTransparentSort=function(T){J=T},this.getClearColor=function(T){return T.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(T=!0,k=!0,W=!0){let X=0;if(T){let H=!1;if(P!==null){let ct=P.texture.format;H=ct===Ch||ct===Rh||ct===Ah}if(H){let ct=P.texture.type,gt=ct===ui||ct===ds||ct===Qr||ct===or||ct===Eh||ct===Th,St=Lt.getClearColor(),wt=Lt.getClearAlpha(),Bt=St.r,Ht=St.g,Et=St.b;gt?(g[0]=Bt,g[1]=Ht,g[2]=Et,g[3]=wt,z.clearBufferuiv(z.COLOR,0,g)):(x[0]=Bt,x[1]=Ht,x[2]=Et,x[3]=wt,z.clearBufferiv(z.COLOR,0,x))}else X|=z.COLOR_BUFFER_BIT}k&&(X|=z.DEPTH_BUFFER_BIT),W&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),_t.dispose(),ee.dispose(),It.dispose(),w.dispose(),V.dispose(),$.dispose(),ue.dispose(),B.dispose(),Tt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",td),Y.removeEventListener("sessionend",ed),Qi.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=pe.autoReset,k=vt.enabled,W=vt.autoUpdate,X=vt.needsUpdate,H=vt.type;ft(),pe.autoReset=T,vt.enabled=k,vt.autoUpdate=W,vt.needsUpdate=X,vt.type=H}function mt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function zt(T){let k=T.target;k.removeEventListener("dispose",zt),we(k)}function we(T){ze(T),It.remove(T)}function ze(T){let k=It.get(T).programs;k!==void 0&&(k.forEach(function(W){Tt.releaseProgram(W)}),T.isShaderMaterial&&Tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,W,X,H,ct){k===null&&(k=he);let gt=H.isMesh&&H.matrixWorld.determinant()<0,St=Gm(T,k,W,X,H);Pt.setMaterial(X,gt);let wt=W.index,Bt=1;if(X.wireframe===!0){if(wt=nt.getWireframeAttribute(W),wt===void 0)return;Bt=2}let Ht=W.drawRange,Et=W.attributes.position,ie=Ht.start*Bt,de=(Ht.start+Ht.count)*Bt;ct!==null&&(ie=Math.max(ie,ct.start*Bt),de=Math.min(de,(ct.start+ct.count)*Bt)),wt!==null?(ie=Math.max(ie,0),de=Math.min(de,wt.count)):Et!=null&&(ie=Math.max(ie,0),de=Math.min(de,Et.count));let me=de-ie;if(me<0||me===1/0)return;ue.setup(H,X,St,W,wt);let sn,se=Mt;if(wt!==null&&(sn=j.get(wt),se=Qt,se.setIndex(sn)),H.isMesh)X.wireframe===!0?(Pt.setLineWidth(X.wireframeLinewidth*_e()),se.setMode(z.LINES)):se.setMode(z.TRIANGLES);else if(H.isLine){let At=X.linewidth;At===void 0&&(At=1),Pt.setLineWidth(At*_e()),H.isLineSegments?se.setMode(z.LINES):H.isLineLoop?se.setMode(z.LINE_LOOP):se.setMode(z.LINE_STRIP)}else H.isPoints?se.setMode(z.POINTS):H.isSprite&&se.setMode(z.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)se.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))se.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let At=H._multiDrawStarts,ei=H._multiDrawCounts,re=H._multiDrawCount,Cn=wt?j.get(wt).bytesPerElement:1,Us=It.get(X).currentProgram.getUniforms();for(let un=0;un<re;un++)Us.setValue(z,"_gl_DrawID",un),se.render(At[un]/Cn,ei[un])}else if(H.isInstancedMesh)se.renderInstances(ie,me,H.count);else if(W.isInstancedBufferGeometry){let At=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ei=Math.min(W.instanceCount,At);se.renderInstances(ie,me,ei)}else se.render(ie,me)};function ae(T,k,W){T.transparent===!0&&T.side===Ge&&T.forceSinglePass===!1?(T.side=We,T.needsUpdate=!0,Po(T,k,W),T.side=Ui,T.needsUpdate=!0,Po(T,k,W),T.side=Ge):Po(T,k,W)}this.compile=function(T,k,W=null){W===null&&(W=T),p=ee.get(W),p.init(k),y.push(p),W.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),T!==W&&T.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let X=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ct=H.material;if(ct)if(Array.isArray(ct))for(let gt=0;gt<ct.length;gt++){let St=ct[gt];ae(St,W,H),X.add(St)}else ae(ct,W,H),X.add(ct)}),y.pop(),p=null,X},this.compileAsync=function(T,k,W=null){let X=this.compile(T,k,W);return new Promise(H=>{function ct(){if(X.forEach(function(gt){It.get(gt).currentProgram.isReady()&&X.delete(gt)}),X.size===0){H(T);return}setTimeout(ct,10)}Kt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Rn=null;function ti(T){Rn&&Rn(T)}function td(){Qi.stop()}function ed(){Qi.start()}let Qi=new Vf;Qi.setAnimationLoop(ti),typeof self!="undefined"&&Qi.setContext(self),this.setAnimationLoop=function(T){Rn=T,Y.setAnimationLoop(T),T===null?Qi.stop():Qi.start()},Y.addEventListener("sessionstart",td),Y.addEventListener("sessionend",ed),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,k,P),p=ee.get(T,y.length),p.init(k),y.push(p),Rt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),q.setFromProjectionMatrix(Rt),dt=this.localClippingEnabled,K=at.init(this.clippingPlanes,dt),m=_t.get(T,v.length),m.init(),v.push(m),Y.enabled===!0&&Y.isPresenting===!0){let ct=_.xr.getDepthSensingMesh();ct!==null&&El(ct,k,-1/0,_.sortObjects)}El(T,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Z,J),$t=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,$t&&Lt.addToRenderList(m,T),this.info.render.frame++,K===!0&&at.beginShadows();let W=p.state.shadowsArray;vt.render(W,T,k),K===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,H=m.transmissive;if(p.setupLights(),k.isArrayCamera){let ct=k.cameras;if(H.length>0)for(let gt=0,St=ct.length;gt<St;gt++){let wt=ct[gt];id(X,H,T,wt)}$t&&Lt.render(T);for(let gt=0,St=ct.length;gt<St;gt++){let wt=ct[gt];nd(m,T,wt,wt.viewport)}}else H.length>0&&id(X,H,T,k),$t&&Lt.render(T),nd(m,T,k);P!==null&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(_,T,k),ue.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],K===!0&&at.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function El(T,k,W,X){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){X&&Ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Rt);let gt=$.update(T),St=T.material;St.visible&&m.push(T,gt,St,W,Ft.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){let gt=$.update(T),St=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ft.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ft.copy(gt.boundingSphere.center)),Ft.applyMatrix4(T.matrixWorld).applyMatrix4(Rt)),Array.isArray(St)){let wt=gt.groups;for(let Bt=0,Ht=wt.length;Bt<Ht;Bt++){let Et=wt[Bt],ie=St[Et.materialIndex];ie&&ie.visible&&m.push(T,gt,ie,W,Ft.z,Et)}}else St.visible&&m.push(T,gt,St,W,Ft.z,null)}}let ct=T.children;for(let gt=0,St=ct.length;gt<St;gt++)El(ct[gt],k,W,X)}function nd(T,k,W,X){let H=T.opaque,ct=T.transmissive,gt=T.transparent;p.setupLightsView(W),K===!0&&at.setGlobalState(_.clippingPlanes,W),X&&Pt.viewport(I.copy(X)),H.length>0&&Io(H,k,W),ct.length>0&&Io(ct,k,W),gt.length>0&&Io(gt,k,W),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function id(T,k,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new di(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?ao:ui,minFilter:us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let ct=p.state.transmissionRenderTarget[X.id],gt=X.viewport||I;ct.setSize(gt.z,gt.w);let St=_.getRenderTarget();_.setRenderTarget(ct),_.getClearColor(D),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),$t&&Lt.render(W);let wt=_.toneMapping;_.toneMapping=Ni;let Bt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),K===!0&&at.setGlobalState(_.clippingPlanes,X),Io(T,W,X),L.updateMultisampleRenderTarget(ct),L.updateRenderTargetMipmap(ct),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Et=0,ie=k.length;Et<ie;Et++){let de=k[Et],me=de.object,sn=de.geometry,se=de.material,At=de.group;if(se.side===Ge&&me.layers.test(X.layers)){let ei=se.side;se.side=We,se.needsUpdate=!0,sd(me,W,X,sn,se,At),se.side=ei,se.needsUpdate=!0,Ht=!0}}Ht===!0&&(L.updateMultisampleRenderTarget(ct),L.updateRenderTargetMipmap(ct))}_.setRenderTarget(St),_.setClearColor(D,O),Bt!==void 0&&(X.viewport=Bt),_.toneMapping=wt}function Io(T,k,W){let X=k.isScene===!0?k.overrideMaterial:null;for(let H=0,ct=T.length;H<ct;H++){let gt=T[H],St=gt.object,wt=gt.geometry,Bt=X===null?gt.material:X,Ht=gt.group;St.layers.test(W.layers)&&sd(St,k,W,wt,Bt,Ht)}}function sd(T,k,W,X,H,ct){T.onBeforeRender(_,k,W,X,H,ct),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(_,k,W,X,T,ct),H.transparent===!0&&H.side===Ge&&H.forceSinglePass===!1?(H.side=We,H.needsUpdate=!0,_.renderBufferDirect(W,k,X,H,T,ct),H.side=Ui,H.needsUpdate=!0,_.renderBufferDirect(W,k,X,H,T,ct),H.side=Ge):_.renderBufferDirect(W,k,X,H,T,ct),T.onAfterRender(_,k,W,X,H,ct)}function Po(T,k,W){k.isScene!==!0&&(k=he);let X=It.get(T),H=p.state.lights,ct=p.state.shadowsArray,gt=H.state.version,St=Tt.getParameters(T,H.state,ct,k,W),wt=Tt.getProgramCacheKey(St),Bt=X.programs;X.environment=T.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(T.isMeshStandardMaterial?V:w).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",zt),Bt=new Map,X.programs=Bt);let Ht=Bt.get(wt);if(Ht!==void 0){if(X.currentProgram===Ht&&X.lightsStateVersion===gt)return od(T,St),Ht}else St.uniforms=Tt.getUniforms(T),T.onBeforeCompile(St,_),Ht=Tt.acquireProgram(St,wt),Bt.set(wt,Ht),X.uniforms=St.uniforms;let Et=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Et.clippingPlanes=at.uniform),od(T,St),X.needsLights=Xm(T),X.lightsStateVersion=gt,X.needsLights&&(Et.ambientLightColor.value=H.state.ambient,Et.lightProbe.value=H.state.probe,Et.directionalLights.value=H.state.directional,Et.directionalLightShadows.value=H.state.directionalShadow,Et.spotLights.value=H.state.spot,Et.spotLightShadows.value=H.state.spotShadow,Et.rectAreaLights.value=H.state.rectArea,Et.ltc_1.value=H.state.rectAreaLTC1,Et.ltc_2.value=H.state.rectAreaLTC2,Et.pointLights.value=H.state.point,Et.pointLightShadows.value=H.state.pointShadow,Et.hemisphereLights.value=H.state.hemi,Et.directionalShadowMap.value=H.state.directionalShadowMap,Et.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Et.spotShadowMap.value=H.state.spotShadowMap,Et.spotLightMatrix.value=H.state.spotLightMatrix,Et.spotLightMap.value=H.state.spotLightMap,Et.pointShadowMap.value=H.state.pointShadowMap,Et.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=Ht,X.uniformsList=null,Ht}function rd(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=nr.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function od(T,k){let W=It.get(T);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function Gm(T,k,W,X,H){k.isScene!==!0&&(k=he),L.resetTextureUnits();let ct=k.fog,gt=X.isMeshStandardMaterial?k.environment:null,St=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:pr,wt=(X.isMeshStandardMaterial?V:w).get(X.envMap||gt),Bt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ht=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Et=!!W.morphAttributes.position,ie=!!W.morphAttributes.normal,de=!!W.morphAttributes.color,me=Ni;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(me=_.toneMapping);let sn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,se=sn!==void 0?sn.length:0,At=It.get(X),ei=p.state.lights;if(K===!0&&(dt===!0||T!==b)){let xn=T===b&&X.id===M;at.setState(X,T,xn)}let re=!1;X.version===At.__version?(At.needsLights&&At.lightsStateVersion!==ei.state.version||At.outputColorSpace!==St||H.isBatchedMesh&&At.batching===!1||!H.isBatchedMesh&&At.batching===!0||H.isBatchedMesh&&At.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&At.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&At.instancing===!1||!H.isInstancedMesh&&At.instancing===!0||H.isSkinnedMesh&&At.skinning===!1||!H.isSkinnedMesh&&At.skinning===!0||H.isInstancedMesh&&At.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&At.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&At.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&At.instancingMorph===!1&&H.morphTexture!==null||At.envMap!==wt||X.fog===!0&&At.fog!==ct||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==at.numPlanes||At.numIntersection!==at.numIntersection)||At.vertexAlphas!==Bt||At.vertexTangents!==Ht||At.morphTargets!==Et||At.morphNormals!==ie||At.morphColors!==de||At.toneMapping!==me||At.morphTargetsCount!==se)&&(re=!0):(re=!0,At.__version=X.version);let Cn=At.currentProgram;re===!0&&(Cn=Po(X,k,H));let Us=!1,un=!1,zr=!1,ge=Cn.getUniforms(),Xn=At.uniforms;if(Pt.useProgram(Cn.program)&&(Us=!0,un=!0,zr=!0),X.id!==M&&(M=X.id,un=!0),Us||b!==T){Pt.buffers.depth.getReversed()?(ht.copy(T.projectionMatrix),$g(ht),Jg(ht),ge.setValue(z,"projectionMatrix",ht)):ge.setValue(z,"projectionMatrix",T.projectionMatrix),ge.setValue(z,"viewMatrix",T.matrixWorldInverse);let Si=ge.map.cameraPosition;Si!==void 0&&Si.setValue(z,Nt.setFromMatrixPosition(T.matrixWorld)),jt.logarithmicDepthBuffer&&ge.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ge.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,un=!0,zr=!0)}if(H.isSkinnedMesh){ge.setOptional(z,H,"bindMatrix"),ge.setOptional(z,H,"bindMatrixInverse");let xn=H.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),ge.setValue(z,"boneTexture",xn.boneTexture,L))}H.isBatchedMesh&&(ge.setOptional(z,H,"batchingTexture"),ge.setValue(z,"batchingTexture",H._matricesTexture,L),ge.setOptional(z,H,"batchingIdTexture"),ge.setValue(z,"batchingIdTexture",H._indirectTexture,L),ge.setOptional(z,H,"batchingColorTexture"),H._colorsTexture!==null&&ge.setValue(z,"batchingColorTexture",H._colorsTexture,L));let Hr=W.morphAttributes;if((Hr.position!==void 0||Hr.normal!==void 0||Hr.color!==void 0)&&Ot.update(H,W,Cn),(un||At.receiveShadow!==H.receiveShadow)&&(At.receiveShadow=H.receiveShadow,ge.setValue(z,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Xn.envMap.value=wt,Xn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(Xn.envMapIntensity.value=k.environmentIntensity),un&&(ge.setValue(z,"toneMappingExposure",_.toneMappingExposure),At.needsLights&&Wm(Xn,zr),ct&&X.fog===!0&&pt.refreshFogUniforms(Xn,ct),pt.refreshMaterialUniforms(Xn,X,U,G,p.state.transmissionRenderTarget[T.id]),nr.upload(z,rd(At),Xn,L)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(nr.upload(z,rd(At),Xn,L),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ge.setValue(z,"center",H.center),ge.setValue(z,"modelViewMatrix",H.modelViewMatrix),ge.setValue(z,"normalMatrix",H.normalMatrix),ge.setValue(z,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let xn=X.uniformsGroups;for(let Si=0,wi=xn.length;Si<wi;Si++){let ad=xn[Si];B.update(ad,Cn),B.bind(ad,Cn)}}return Cn}function Wm(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Xm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,k,W){It.get(T.texture).__webglTexture=k,It.get(T.depthTexture).__webglTexture=W;let X=It.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,k){let W=It.get(T);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,W=0){P=T,A=k,R=W;let X=!0,H=null,ct=!1,gt=!1;if(T){let wt=It.get(T);if(wt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(z.FRAMEBUFFER,null),X=!1;else if(wt.__webglFramebuffer===void 0)L.setupRenderTarget(T);else if(wt.__hasExternalTextures)L.rebindTextures(T,It.get(T.texture).__webglTexture,It.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Et=T.depthTexture;if(wt.__boundDepthTexture!==Et){if(Et!==null&&It.has(Et)&&(T.width!==Et.image.width||T.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(T)}}let Bt=T.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(gt=!0);let Ht=It.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ht[k])?H=Ht[k][W]:H=Ht[k],ct=!0):T.samples>0&&L.useMultisampledRTT(T)===!1?H=It.get(T).__webglMultisampledFramebuffer:Array.isArray(Ht)?H=Ht[W]:H=Ht,I.copy(T.viewport),S.copy(T.scissor),C=T.scissorTest}else I.copy(it).multiplyScalar(U).floor(),S.copy(st).multiplyScalar(U).floor(),C=yt;if(Pt.bindFramebuffer(z.FRAMEBUFFER,H)&&X&&Pt.drawBuffers(T,H),Pt.viewport(I),Pt.scissor(S),Pt.setScissorTest(C),ct){let wt=It.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,wt.__webglTexture,W)}else if(gt){let wt=It.get(T.texture),Bt=k||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,wt.__webglTexture,W||0,Bt)}M=-1},this.readRenderTargetPixels=function(T,k,W,X,H,ct,gt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){Pt.bindFramebuffer(z.FRAMEBUFFER,St);try{let wt=T.texture,Bt=wt.format,Ht=wt.type;if(!jt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-X&&W>=0&&W<=T.height-H&&z.readPixels(k,W,X,H,Gt.convert(Bt),Gt.convert(Ht),ct)}finally{let wt=P!==null?It.get(P).__webglFramebuffer:null;Pt.bindFramebuffer(z.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(T,k,W,X,H,ct,gt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){let wt=T.texture,Bt=wt.format,Ht=wt.type;if(!jt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=T.width-X&&W>=0&&W<=T.height-H){Pt.bindFramebuffer(z.FRAMEBUFFER,St);let Et=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Et),z.bufferData(z.PIXEL_PACK_BUFFER,ct.byteLength,z.STREAM_READ),z.readPixels(k,W,X,H,Gt.convert(Bt),Gt.convert(Ht),0);let ie=P!==null?It.get(P).__webglFramebuffer:null;Pt.bindFramebuffer(z.FRAMEBUFFER,ie);let de=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Zg(z,de,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Et),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ct),z.deleteBuffer(Et),z.deleteSync(de),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,k=null,W=0){T.isTexture!==!0&&(Zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,T=arguments[1]);let X=Math.pow(2,-W),H=Math.floor(T.image.width*X),ct=Math.floor(T.image.height*X),gt=k!==null?k.x:0,St=k!==null?k.y:0;L.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,W,0,0,gt,St,H,ct),Pt.unbindTexture()},this.copyTextureToTexture=function(T,k,W=null,X=null,H=0){T.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],k=arguments[2],H=arguments[3]||0,W=null);let ct,gt,St,wt,Bt,Ht,Et,ie,de,me=T.isCompressedTexture?T.mipmaps[H]:T.image;W!==null?(ct=W.max.x-W.min.x,gt=W.max.y-W.min.y,St=W.isBox3?W.max.z-W.min.z:1,wt=W.min.x,Bt=W.min.y,Ht=W.isBox3?W.min.z:0):(ct=me.width,gt=me.height,St=me.depth||1,wt=0,Bt=0,Ht=0),X!==null?(Et=X.x,ie=X.y,de=X.z):(Et=0,ie=0,de=0);let sn=Gt.convert(k.format),se=Gt.convert(k.type),At;k.isData3DTexture?(L.setTexture3D(k,0),At=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(L.setTexture2DArray(k,0),At=z.TEXTURE_2D_ARRAY):(L.setTexture2D(k,0),At=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let ei=z.getParameter(z.UNPACK_ROW_LENGTH),re=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Cn=z.getParameter(z.UNPACK_SKIP_PIXELS),Us=z.getParameter(z.UNPACK_SKIP_ROWS),un=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,me.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,me.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,wt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Bt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ht);let zr=T.isDataArrayTexture||T.isData3DTexture,ge=k.isDataArrayTexture||k.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Xn=It.get(T),Hr=It.get(k),xn=It.get(Xn.__renderTarget),Si=It.get(Hr.__renderTarget);Pt.bindFramebuffer(z.READ_FRAMEBUFFER,xn.__webglFramebuffer),Pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Si.__webglFramebuffer);for(let wi=0;wi<St;wi++)zr&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,It.get(T).__webglTexture,H,Ht+wi),T.isDepthTexture?(ge&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,It.get(k).__webglTexture,H,de+wi),z.blitFramebuffer(wt,Bt,ct,gt,Et,ie,ct,gt,z.DEPTH_BUFFER_BIT,z.NEAREST)):ge?z.copyTexSubImage3D(At,H,Et,ie,de+wi,wt,Bt,ct,gt):z.copyTexSubImage2D(At,H,Et,ie,de+wi,wt,Bt,ct,gt);Pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ge?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(At,H,Et,ie,de,ct,gt,St,sn,se,me.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(At,H,Et,ie,de,ct,gt,St,sn,me.data):z.texSubImage3D(At,H,Et,ie,de,ct,gt,St,sn,se,me):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,H,Et,ie,ct,gt,sn,se,me.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,H,Et,ie,me.width,me.height,sn,me.data):z.texSubImage2D(z.TEXTURE_2D,H,Et,ie,ct,gt,sn,se,me);z.pixelStorei(z.UNPACK_ROW_LENGTH,ei),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,re),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Cn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Us),z.pixelStorei(z.UNPACK_SKIP_IMAGES,un),H===0&&k.generateMipmaps&&z.generateMipmap(At),Pt.unbindTexture()},this.copyTextureToTexture3D=function(T,k,W=null,X=null,H=0){return T.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,T=arguments[2],k=arguments[3],H=arguments[4]||0),Zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,k,W,X,H)},this.initRenderTarget=function(T){It.get(T).__webglFramebuffer===void 0&&L.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?L.setTextureCube(T,0):T.isData3DTexture?L.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?L.setTexture2DArray(T,0):L.setTexture2D(T,0),Pt.unbindTexture()},this.resetState=function(){A=0,R=0,P=null,Pt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var dr=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ki=class extends Bi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ba=new N,Sa=new N,cf=new le,qr=new Oi,Qo=new lr,tc=new N,hf=new N,rh=class extends qe{constructor(t=new Re,e=new ki){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ba.fromBufferAttribute(e,s-1),Sa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ba.distanceTo(Sa);t.setAttribute("lineDistance",new Xe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qo.copy(i.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,t.ray.intersectsSphere(Qo)===!1)return;cf.copy(s).invert(),qr.copy(t.ray).applyMatrix4(cf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),v=h.getX(x+1),y=ta(this,t,qr,l,p,v);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=ta(this,t,qr,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=ta(this,t,qr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=ta(this,t,qr,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ta(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(ba.fromBufferAttribute(o,s),Sa.fromBufferAttribute(o,r),e.distanceSqToSegment(ba,Sa,tc,hf)>i)return;tc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(tc);if(!(l<t.near||l>t.far))return{distance:l,point:hf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var uf=new N,df=new N,no=class extends rh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)uf.fromBufferAttribute(e,s),df.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+uf.distanceTo(df);t.setAttribute("lineDistance",new Xe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Wv={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Yf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(i&&(r=$v(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)d=n[g],u=n[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return io(r,o,e,a,l,f,0),o}};function Yf(n,t,e,i,s){let r,o;if(s===oM(n,t,e,i)>0)for(r=t;r<e;r+=i)o=ff(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=ff(r,n[r],n[r+1],o);return o&&La(o,o.next)&&(ro(o),o=o.next),o}function ms(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(La(e,e.next)||ve(e.prev,e,e.next)===0)){if(ro(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function io(n,t,e,i,s,r,o){if(!n)return;!o&&r&&tM(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?qv(n,i,s,r):Xv(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),ro(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Yv(ms(n),t,e),io(n,t,e,i,s,r,2)):o===2&&Zv(n,t,e,i,s,r):io(ms(n),t,e,i,s,r,1);break}}}function Xv(n){let t=n.prev,e=n,i=n.next;if(ve(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&js(s,a,r,l,o,c,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qv(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ve(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,x=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=oh(f,g,t,e,i),v=oh(x,m,t,e,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&js(a,h,l,d,c,u,y.x,y.y)&&ve(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&js(a,h,l,d,c,u,_.x,_.y)&&ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&js(a,h,l,d,c,u,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&js(a,h,l,d,c,u,_.x,_.y)&&ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Yv(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!La(s,r)&&Zf(s,i,i.next,r)&&so(s,r)&&so(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),ro(i),ro(i.next),i=n=r),i=i.next}while(i!==n);return ms(i)}function Zv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&iM(o,a)){let l=$f(o,a);o=ms(o,o.next),l=ms(l,l.next),io(o,t,e,i,s,r,0),io(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function $v(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Yf(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(nM(c));for(s.sort(Jv),r=0;r<s.length;r++)e=Kv(s[r],e);return e}function Jv(n,t){return n.x-t.x}function Kv(n,t){let e=jv(n,t);if(!e)return t;let i=$f(e,n);return ms(i,i.next),ms(e,e.next)}function jv(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&js(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),so(e,n)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Qv(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function Qv(n,t){return ve(n.prev,n,t.prev)<0&&ve(t.next,n,n.next)<0}function tM(n,t,e,i){let s=n;do s.z===0&&(s.z=oh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,eM(s)}function eM(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function oh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function nM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function js(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function iM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!sM(n,t)&&(so(n,t)&&so(t,n)&&rM(n,t)&&(ve(n.prev,n,t.prev)||ve(n,t.prev,t))||La(n,t)&&ve(n.prev,n,n.next)>0&&ve(t.prev,t,t.next)>0)}function ve(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function La(n,t){return n.x===t.x&&n.y===t.y}function Zf(n,t,e,i){let s=na(ve(n,t,e)),r=na(ve(n,t,i)),o=na(ve(e,i,n)),a=na(ve(e,i,t));return!!(s!==r&&o!==a||s===0&&ea(n,e,t)||r===0&&ea(n,i,t)||o===0&&ea(e,n,i)||a===0&&ea(e,t,i))}function ea(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function na(n){return n>0?1:n<0?-1:0}function sM(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Zf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function so(n,t){return ve(n.prev,n,n.next)<0?ve(n,t,n.next)>=0&&ve(n,n.prev,t)>=0:ve(n,t,n.prev)<0||ve(n,n.next,t)<0}function rM(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function $f(n,t){let e=new ah(n.i,n.x,n.y),i=new ah(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ff(n,t,e,i){let s=new ah(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ro(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ah(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function oM(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Jn=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];pf(t),mf(i,t);let o=t.length;e.forEach(pf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,mf(i,e[l]);let a=Wv.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function mf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Fe=class extends Bi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nf,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ia(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function aM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var fr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lh=class extends fr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dd,endingEnd:dd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fd:r=t,a=2*e-i;break;case pd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fd:o=t,l=2*i-e;break;case pd:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+v*o[c+E]+y*o[l+E]+_*o[d+E];return r}},ch=class extends fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},hh=class extends fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ia(e,this.TimeBufferType),this.values=ia(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ia(t.times,Array),values:ia(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ca:e=this.InterpolantFactoryMethodDiscrete;break;case Vc:e=this.InterpolantFactoryMethodLinear;break;case Al:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ca;case this.InterpolantFactoryMethodLinear:return Vc;case this.InterpolantFactoryMethodSmooth:return Al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&aM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Al,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Vc;var gs=class extends Fn{constructor(t,e,i){super(t,e,i)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ca;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends Fn{};uh.prototype.ValueTypeName="color";var dh=class extends Fn{};dh.prototype.ValueTypeName="number";var fh=class extends fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Un.slerpFlat(r,0,o,c-a,o,c,l);return r}},wa=class extends Fn{InterpolantFactoryMethodLinear(t){return new fh(this.times,this.values,this.getValueSize(),t)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Fn{constructor(t,e,i){super(t,e,i)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ca;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ph=class extends Fn{};ph.prototype.ValueTypeName="vector";var mh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},lM=new mh,gh=class{constructor(t){this.manager=t!==void 0?t:lM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gh.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ea=class extends oo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ec=new le,gf=new N,xf=new N,Ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(gf),xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xf),e.updateMatrixWorld(),ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var yf=new le,Yr=new N,nc=new N,xh=class extends Ta{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qt(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Yr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Yr),nc.copy(i.position),nc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(nc),i.updateMatrixWorld(),s.makeTranslation(-Yr.x,-Yr.y,-Yr.z),yf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yf)}},Aa=class extends oo{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new xh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},yh=class extends Ta{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ra=class extends oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new yh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Lh="\\[\\]\\.:\\/",cM=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",hM="[^"+Lh.replace("\\.","")+"]",uM=/((?:WC+[\/:])*)/.source.replace("WC",Dh),dM=/(WCOD+)?/.source.replace("WCOD",hM),fM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),pM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),mM=new RegExp("^"+uM+dM+fM+pM+"$"),gM=["material","materials","bones","map"],_h=class{constructor(t,e,i){let s=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cM,"")}static parseTrackName(t){let e=mM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);gM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=_h;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hS=new Float32Array(1);var _f=new le,ys=class{constructor(t,e,i=0,s=1/0){this.ray=new Oi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _f.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_f),this}intersectObject(t,e=!0,i=[]){return vh(t,this,i,e),i.sort(vf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)vh(t[s],this,i,e);return i.sort(vf),i}};function vf(n,t){return n.distance-t.distance}function vh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)vh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mh}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mh);var Na=class extends dr{constructor(){super();let t=new fs;t.deleteAttribute("uv");let e=new Fe({side:We}),i=new Fe,s=new Aa(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Jt(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Jt(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Jt(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Jt(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Jt(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new Jt(t,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let u=new Jt(t,xr(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let f=new Jt(t,xr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new Jt(t,xr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Jt(t,xr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new Jt(t,xr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Jt(t,xr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function xr(n){let t=new fi;return t.color.setScalar(n),t}var Nh=.001,zi=(n,t)=>{let e=n.length||64;for(;e<t;)e*=2;let i=new n.constructor(e);return i.set(n),i},Hi=class{constructor(t=256){this.P=new Float32Array(t*3),this.N=new Float32Array(t*3),this.I=new Uint32Array(t*2),this.E=new Float32Array(t*3),this.nv=0,this.ni=0,this.ne=0,this.ranges=[],this.eranges=[]}reset(){return this.nv=this.ni=this.ne=0,this.ranges=[],this.eranges=[],this}get vcount(){return this.nv}begin(){return[this.ni,this.ne]}end(t,e){this.ni>t[0]&&this.ranges.push([t[0],this.ni,e]),this.ne>t[1]&&this.eranges.push([t[1]/3,this.ne/3,e])}vert(t,e){let i=this.nv*3;return i+3>this.P.length&&(this.P=zi(this.P,i+3),this.N=zi(this.N,i+3)),this.P[i]=t[0],this.P[i+1]=t[1],this.P[i+2]=t[2],this.N[i]=e[0],this.N[i+1]=e[1],this.N[i+2]=e[2],this.nv++}index(t,e,i){this.ni+3>this.I.length&&(this.I=zi(this.I,this.ni+3)),this.I[this.ni++]=t,this.I[this.ni++]=e,this.I[this.ni++]=i}quad(t,e,i,s,r){let o=this.vert(t,r);this.vert(e,r),this.vert(i,r),this.vert(s,r),this.index(o,o+1,o+2),this.index(o,o+2,o+3)}tri(t,e,i,s){let r=this.vert(t,s);this.vert(e,s),this.vert(i,s),this.index(r,r+1,r+2)}line(t,e){let i=this.ne;i+6>this.E.length&&(this.E=zi(this.E,i+6)),this.E[i]=t[0],this.E[i+1]=t[1],this.E[i+2]=t[2],this.E[i+3]=e[0],this.E[i+4]=e[1],this.E[i+5]=e[2],this.ne+=6}append(t,e,i,s,r){var p;let o=this.nv,a=this.ni,l=this.ne,c=t.nv*3;(o+t.nv)*3>this.P.length&&(this.P=zi(this.P,(o+t.nv)*3),this.N=zi(this.N,(o+t.nv)*3)),a+t.ni>this.I.length&&(this.I=zi(this.I,a+t.ni)),l+t.ne>this.E.length&&(this.E=zi(this.E,l+t.ne));let h=this.P,d=t.P,u=o*3;for(let v=0;v<c;v+=3)h[u++]=d[v]+e,h[u++]=d[v+1]+i,h[u++]=d[v+2]+s;this.N.set(t.N.subarray(0,c),o*3);let f=this.I,g=t.I;for(let v=0,y=a;v<t.ni;v++)f[y++]=g[v]+o;let x=this.E,m=t.E;u=l;for(let v=0;v<t.ne;v+=3)x[u++]=m[v]+e,x[u++]=m[v+1]+i,x[u++]=m[v+2]+s;this.nv+=t.nv,this.ni+=t.ni,this.ne+=t.ne;for(let v of t.ranges)this.ranges.push([v[0]+a,v[1]+a,r,((p=v[2])==null?void 0:p.op)||null]);for(let v of t.eranges)this.eranges.push([v[0]+l/3,v[1]+l/3,r])}refine(t,e){e.reset();let i=this.P,s=this.N,r=this.I,o=t*t,a=(d,u)=>(d[0]-u[0])**2+(d[2]-u[2])**2,l=(d,u)=>[(d[0]+u[0])/2,(d[1]+u[1])/2,(d[2]+u[2])/2],c=(d,u,f,g,x)=>{let m=a(d,u)>o,p=a(u,f)>o,v=a(f,d)>o;if(x>9||!(m||p||v)){e.tri(d,u,f,g);return}if(x++,m&&p&&v){let y=l(d,u),_=l(u,f),E=l(f,d);c(d,y,E,g,x),c(y,u,_,g,x),c(E,_,f,g,x),c(y,_,E,g,x);return}if(m&&p){let y=l(d,u),_=l(u,f);c(y,u,_,g,x),c(d,y,_,g,x),c(d,_,f,g,x);return}if(p&&v){c(u,f,d,g,x-1);return}if(v&&m){c(f,d,u,g,x-1);return}if(m){let y=l(d,u);c(d,y,f,g,x),c(y,u,f,g,x);return}p?c(u,f,d,g,x-1):c(f,d,u,g,x-1)},h=d=>[i[d*3],i[d*3+1],i[d*3+2]];for(let d of this.ranges){let u=e.begin();for(let f=d[0];f<d[1];f+=3){let g=r[f];c(h(g),h(r[f+1]),h(r[f+2]),[s[g*3],s[g*3+1],s[g*3+2]],0)}e.end(u,d[2])}for(let d of this.eranges){let u=e.begin(),f=this.E;for(let g=d[0]*3;g<d[1]*3;g+=6){let x=[f[g],f[g+1],f[g+2]],m=[f[g+3],f[g+4],f[g+5]],p=Math.max(1,Math.ceil(Math.hypot(m[0]-x[0],m[2]-x[2])/t)),v=x;for(let y=1;y<=p;y++){let _=y/p,E=y===p?m:[x[0]+(m[0]-x[0])*_,x[1]+(m[1]-x[1])*_,x[2]+(m[2]-x[2])*_];e.line(v,E),v=E}}e.end(u,d[2])}return e}lift(t){let e=this.P,i=this.E;for(let s=0;s<this.nv*3;s+=3)e[s+1]+=t(e[s],e[s+2]);for(let s=0;s<this.ne;s+=3)i[s+1]+=t(i[s],i[s+2])}expandBox(t){let e=this.P;for(let i=0;i<this.nv*3;i+=3){let s=e[i],r=e[i+1],o=e[i+2];s<t.min.x&&(t.min.x=s),s>t.max.x&&(t.max.x=s),r<t.min.y&&(t.min.y=r),r>t.max.y&&(t.max.y=r),o<t.min.z&&(t.min.z=o),o>t.max.z&&(t.max.z=o)}return t}toGeometry(){if(!this.ni)return null;let t=new Re;t.setAttribute("position",new Me(this.P.slice(0,this.nv*3),3)),t.setAttribute("normal",new Me(this.N.slice(0,this.nv*3),3));let e=this.I.subarray(0,this.ni);return t.setIndex(new Me(this.nv>65535?e.slice():new Uint16Array(e),1)),t.computeBoundingSphere(),t.computeBoundingBox(),this.P=this.N=this.I=null,t}},Yt=(n,t,e)=>[n*Nh,e*Nh,-t*Nh];function Jf(n,t,e,i,s=!0){let r=t.map(([a,l])=>Yt(a,l,e)),o=t.map(([a,l])=>Yt(a,l,i));for(let a=0;a<4;a++){let l=(a+1)%4,[c,h]=t[a],[d,u]=t[l],f=Math.hypot(d-c,u-h)||1,g=[(u-h)/f,0,(d-c)/f];n.quad(r[a],r[l],o[l],o[a],g)}if(n.quad(o[0],o[1],o[2],o[3],[0,1,0]),n.quad(r[3],r[2],r[1],r[0],[0,-1,0]),s)for(let a=0;a<4;a++){let l=(a+1)%4;n.line(r[a],r[l]),n.line(o[a],o[l]),n.line(r[a],o[a])}}function Kf(n,t,e,i,s,r,o,a=!0){e-t<1e-6||s-i<1e-6||o-r<1e-6||Jf(n,[[t,i],[e,i],[e,s],[t,s]],r,o,a)}function vn(n,t,e,i,s,r,o=0,a=null,l=0,c=!0){let h=e[0]-t[0],d=e[1]-t[1],u=Math.hypot(h,d);if(u<1e-6||(a===null&&(a=u),a-o<1e-6||r-s<1e-6))return;let f=h/u,g=d/u,x=-g,m=f,p=(_,E)=>[t[0]+f*_+x*E,t[1]+g*_+m*E],v=l-i/2,y=l+i/2;Jf(n,[p(o,v),p(a,v),p(a,y),p(o,y)],s,r,c)}function jf(n,t,e,i,s,r,o=!0,a=!0){let l=e[0]-t[0],c=e[1]-t[1],h=Math.hypot(l,c);if(h<1e-6||i.length<3||Math.abs(r)<1e-6)return;let d=l/h,u=c/h,f=-u,g=d,x=(R,P,M)=>Yt(t[0]+d*R+f*P,t[1]+u*R+g*P,M),m=i.map(R=>new qt(R[0],R[1]));Jn.isClockWise(m)&&(m=m.reverse());let p=s,v=s+r,y=Math.sign(r),_=[f*y,0,-g*y],E=[-_[0],0,-_[2]],A=Jn.triangulateShape(m,[]);for(let[R,P,M]of A){let b=m[R],I=m[P],S=m[M];y>0?(n.tri(x(S.x,v,S.y),x(I.x,v,I.y),x(b.x,v,b.y),_),a&&n.tri(x(b.x,p,b.y),x(I.x,p,I.y),x(S.x,p,S.y),E)):(n.tri(x(b.x,v,b.y),x(I.x,v,I.y),x(S.x,v,S.y),_),a&&n.tri(x(S.x,p,S.y),x(I.x,p,I.y),x(b.x,p,b.y),E))}for(let R=0;R<m.length;R++){let P=m[R],M=m[(R+1)%m.length],b=M.x-P.x,I=M.y-P.y,S=Math.hypot(b,I)||1,C=I/S,D=-b/S,O=[d*C,D,-u*C];y>0?n.quad(x(P.x,v,P.y),x(M.x,v,M.y),x(M.x,p,M.y),x(P.x,p,P.y),O):n.quad(x(P.x,p,P.y),x(M.x,p,M.y),x(M.x,v,M.y),x(P.x,v,P.y),O),o&&n.line(x(P.x,v,P.y),x(M.x,v,M.y))}}function Qf(n,t,e,i){let s=12345,r=()=>(s=(s*1103515245+12345)%2147483648,s/2147483648),o=[t,...e||[]],a=(m,p)=>{let v=!1;for(let y of o)for(let _=0,E=y.length-1;_<y.length;E=_++){let[A,R]=y[_],[P,M]=y[E];R>p!=M>p&&m<(P-A)*(p-R)/(M-R)+A&&(v=!v)}return v},l=(m,p)=>{let v=16+r()*14,y=v*(.7+r()*.5),_=.7+r()*.3,E=r()*6.283,A=Math.cos(E),R=Math.sin(E),P=(S,C,D)=>{let O=Math.cos(S*1.0472)*v*C,F=Math.sin(S*1.0472)*v*C*_;return[Yt(m+O*A-F*R,p+O*R+F*A,i+D),[(O*A-F*R)/v,.35+D/y,-(O*R+F*A)/v]]},M=[Yt(m,p,i+y),[0,1,0]],b=S=>{let C=Math.hypot(...S);return S.map(D=>D/C)},I=(...S)=>{let C=S.map(([D,O])=>n.vert(D,b(O)));n.index(C[0],C[1],C[2])};for(let S=0;S<6;S++){let C=P(S,1,0),D=P(S+1,1,0),O=P(S,.75,y*.66),F=P(S+1,.75,y*.66);I(C,D,F),I(C,F,O),I(O,F,M)}},c=t.map(m=>m[0]),h=t.map(m=>m[1]),d=Math.min(...c),u=Math.max(...c),f=Math.min(...h),g=Math.max(...h),x=Math.min(900,Math.round((u-d)*(g-f)/1e6*3));for(let m=0;m<x;m++){let p=d+r()*(u-d),v=f+r()*(g-f);a(p,v)&&l(p,v)}for(let m of o)for(let p=0;p<m.length;p++){let v=m[p],y=m[(p+1)%m.length],_=Math.hypot(y[0]-v[0],y[1]-v[1]);for(let E=r()*400;E<_;E+=200+r()*400){let A=40+r()*160,R=-(y[1]-v[1])/_*A,P=(y[0]-v[0])/_*A,M=v[0]+(y[0]-v[0])*E/_,b=v[1]+(y[1]-v[1])*E/_;a(M+R,b+P)?l(M+R,b+P):a(M-R,b-P)&&l(M-R,b-P)}}}function tp(n,t,e,i,s,r=!0){if(t.length<3||s-i<1e-6)return;let o=t.map(d=>new qt(d[0],d[1]));Jn.isClockWise(o)&&(o=o.reverse());let a=(e||[]).filter(d=>d.length>=3).map(d=>{let u=d.map(f=>new qt(f[0],f[1]));return Jn.isClockWise(u)||(u=u.reverse()),u}),l=Jn.triangulateShape(o,a),c=o.concat(...a);for(let[d,u,f]of l){let g=c[d],x=c[u],m=c[f];n.tri(Yt(g.x,g.y,s),Yt(x.x,x.y,s),Yt(m.x,m.y,s),[0,1,0]),n.tri(Yt(m.x,m.y,i),Yt(x.x,x.y,i),Yt(g.x,g.y,i),[0,-1,0])}let h=d=>{for(let u=0;u<d.length;u++){let f=d[u],g=d[(u+1)%d.length],x=Math.hypot(g.x-f.x,g.y-f.y)||1,m=[(g.y-f.y)/x,0,(g.x-f.x)/x];if(n.quad(Yt(f.x,f.y,i),Yt(g.x,g.y,i),Yt(g.x,g.y,s),Yt(f.x,f.y,s),m),r){n.line(Yt(f.x,f.y,i),Yt(g.x,g.y,i)),n.line(Yt(f.x,f.y,s),Yt(g.x,g.y,s));let p=d[(u-1+d.length)%d.length],v=Math.atan2(f.y-p.y,f.x-p.x),y=Math.atan2(g.y-f.y,g.x-f.x),_=Math.abs(y-v);_>Math.PI&&(_=2*Math.PI-_),_>.35&&n.line(Yt(f.x,f.y,i),Yt(f.x,f.y,s))}}};h(o);for(let d of a)h(d)}function ep(n,t,e,i,s,r,o=20,a=!0,l=i){let c=[],h=[],d=Math.hypot(r-s,i-l)||1,u=(r-s)/d,f=(i-l)/d;for(let g=0;g<o;g++){let x=g/o*Math.PI*2,m=Math.cos(x),p=Math.sin(x);c.push([t+i*m,e+i*p]),h.push([t+l*m,e+l*p])}for(let g=0;g<o;g++){let x=c[g],m=c[(g+1)%o],p=h[g],v=h[(g+1)%o],y=(g+.5)/o*Math.PI*2,_=[Math.cos(y)*u,f,-Math.sin(y)*u];n.quad(Yt(x[0],x[1],s),Yt(m[0],m[1],s),Yt(v[0],v[1],r),Yt(p[0],p[1],r),_),n.tri(Yt(t,e,r),Yt(p[0],p[1],r),Yt(v[0],v[1],r),[0,1,0]),n.tri(Yt(t,e,s),Yt(m[0],m[1],s),Yt(x[0],x[1],s),[0,-1,0]),a&&(n.line(Yt(p[0],p[1],r),Yt(v[0],v[1],r)),n.line(Yt(x[0],x[1],s),Yt(m[0],m[1],s)))}}function xM(n,t,e,i,s,r,o,a){let l=a.map(M=>[Math.max(0,M.o),Math.min(o,M.o+M.w),s+Math.max(0,M.s||0),Math.min(r,s+(M.s||0)+M.h)]).filter(M=>M[1]-M[0]>1e-6&&M[3]-M[2]>1e-6),c=M=>M.sort((b,I)=>b-I).filter((b,I,S)=>!I||b-S[I-1]>1e-6),h=c([0,o,...l.flatMap(M=>[M[0],M[1]])]),d=c([s,r,...l.flatMap(M=>[M[2],M[3]])]),u=h.length-1,f=d.length-1,g=(M,b)=>{if(M<0||b<0||M>=u||b>=f)return!1;let I=(h[M]+h[M+1])/2,S=(d[b]+d[b+1])/2;return!l.some(C=>I>C[0]&&I<C[1]&&S>C[2]&&S<C[3])},x=(e[0]-t[0])/o,m=(e[1]-t[1])/o,p=i/2,v=(M,b,I)=>Yt(t[0]+x*M-m*b,t[1]+m*M+x*b,I),y=[m,0,x],_=[-m,0,-x],E=[x,0,-m],A=[-x,0,m];for(let M=0;M<u;M++)for(let b=0;b<f;b++){if(!g(M,b))continue;let I=b;for(;g(M,b+1);)b++;let S=h[M],C=h[M+1],D=d[I],O=d[b+1];n.quad(v(S,-p,D),v(C,-p,D),v(C,-p,O),v(S,-p,O),y),n.quad(v(C,p,D),v(S,p,D),v(S,p,O),v(C,p,O),_)}let R=new Set,P=(M,b,I,S)=>{for(let C of[-p,p])n.line(v(M,C,b),v(I,C,S));R.add(M+"|"+b),R.add(I+"|"+S)};for(let M=0;M<=u;M++)for(let b=0;b<f;b++){let I=g(M-1,b)-g(M,b);if(!I)continue;let S=b;for(;b+1<f&&g(M-1,b+1)-g(M,b+1)===I;)b++;let C=h[M],D=d[S],O=d[b+1];I>0?n.quad(v(C,-p,D),v(C,p,D),v(C,p,O),v(C,-p,O),E):n.quad(v(C,p,D),v(C,-p,D),v(C,-p,O),v(C,p,O),A),P(C,D,C,O)}for(let M=0;M<=f;M++)for(let b=0;b<u;b++){let I=g(b,M-1)-g(b,M);if(!I)continue;let S=b;for(;b+1<u&&g(b+1,M-1)-g(b+1,M)===I;)b++;let C=d[M],D=h[S],O=h[b+1];I>0?n.quad(v(D,-p,C),v(O,-p,C),v(O,p,C),v(D,p,C),[0,1,0]):n.quad(v(D,p,C),v(O,p,C),v(O,-p,C),v(D,-p,C),[0,-1,0]),P(D,C,O,C)}for(let M of R){let[b,I]=M.split("|").map(Number);n.line(v(b,-p,I),v(b,p,I))}}function np(n,t,e,i){let[s,r]=t.p,o=t.t||t.w||200,[a,l]=t.z,c=Math.hypot(r[0]-s[0],r[1]-s[1]),h=n.wall,d=(t.open||[]).slice().sort((f,g)=>f.o-g.o),u=h.begin();xM(h,s,r,o,a,l,c,d),h.end(u,i);for(let f of d){let g=e[f.type]||{kind:"window"},x=g.kind||"window",m=g.style||"",p=Math.max(0,f.o),v=Math.min(c,f.o+f.w),y=a+(f.s||0),_=Math.min(l,y+f.h),E={...i,op:{type:f.type||"",note:g.note||"",kind:x,w:Math.round(f.w),h:Math.round(f.h)}},A=60,R=0,P=n.frame,M=P.begin();vn(P,s,r,90,_-A,_,p,v,R,!0),vn(P,s,r,90,y,_,p,p+A,R,!0),vn(P,s,r,90,y,_,v-A,v,R,!0),x!=="door"&&vn(P,s,r,90,y,y+A,p,v,R,!0),P.end(M,E);let b=p+A,I=v-A,S=x==="door"?y:y+A,C=_-A;if(!(I<=b||C<=S))if(x==="window"){let D=n.glass,O=D.begin();if(vn(D,s,r,24,S,C,b,I,R,!1),D.end(O,E),f.w>1500){let F=(p+v)/2,G=P.begin();vn(P,s,r,70,S,C,F-30,F+30,R,!0),P.end(G,E)}}else if(x==="louver"){let D=n.louver,O=D.begin(),F=Math.max(2,Math.round((C-S)/120));for(let G=0;G<F;G++){let U=S+(G+.5)*(C-S)/F;vn(D,s,r,70,U-25,U+25,b,I,R,!1)}vn(D,s,r,20,S,C,b,I,R-40,!1),D.end(O,E)}else{let D=m.includes("roll")||m.includes("shutter")||f.w>=2800,O=m.includes("glass"),F=D?n.rollup:O?n.glass:n.door,G=F.begin();if(vn(F,s,r,50,S,C,b,I,R,!0),D){let U=Math.max(4,Math.round((C-S)/300));for(let Z=1;Z<U;Z++){let J=S+Z*(C-S)/U;F.line(...yr(s,r,b,I,R-26,J)),F.line(...yr(s,r,b,I,R+26,J))}}else if(f.w>1300){let U=(b+I)/2,Z=yr(s,r,U,U,R-26,S),J=yr(s,r,U,U,R-26,C);F.line(Z[0],J[0]);let it=yr(s,r,U,U,R+26,S),st=yr(s,r,U,U,R+26,C);F.line(it[0],st[0])}F.end(G,E)}}}function yr(n,t,e,i,s,r){let o=t[0]-n[0],a=t[1]-n[1],l=Math.hypot(o,a)||1,c=o/l,h=a/l,d=-h,u=c;return[Yt(n[0]+c*e+d*s,n[1]+h*e+u*s,r),Yt(n[0]+c*i+d*s,n[1]+h*i+u*s,r)]}var ip=new Set(["tcover","col","stair","ramp","rail","blind","light","lamp","post","fence","gate","rod","cam","hyd","sign","tsign","frame","glass","door","louver","rollup","cont","tank","equip","roof","canopy","cladding","kerb"]),sp=new Set(["tcover","blind","gbeam","beam","col","ramp","stair","kerb","rwall","wall","roof","cladding"]),lo=new Set(["trench","drain","pit","ffc"]),Ba=new Set(["road","yard","gravel","green","paving","parking","marking"]),yM=new Set([...Ba,"light","lamp","post","fence","gate","rod","cam","hyd","sign","tsign","frame","glass","door","louver","rollup","cont","rail"]),Fa=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length];t+=i[0]*s[1]-s[0]*i[1]}return t},Uh=n=>Fa(n)<0?n.slice().reverse():n;function Bh(n,t,e){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let o=n[s],a=n[r];o[1]>e!=a[1]>e&&t<(a[0]-o[0])*(e-o[1])/(a[1]-o[1])+o[0]&&(i=!i)}return i}var Vi=(n,t,e)=>t>=n.bb[0]&&t<=n.bb[2]&&e>=n.bb[1]&&e<=n.bb[3]&&Bh(n.pts,t,e)&&!(n.holes&&n.holes.some(i=>Bh(i,t,e)));function Fh(n,t,e,i,s=0,r=null){let o=t[0]-n[0],a=t[1]-n[1],l=Math.hypot(o,a)||1,c=o/l,h=a/l;r===null&&(r=l);let d=(u,f)=>[n[0]+c*u-h*f,n[1]+h*u+c*f];return[d(s,e),d(r,e),d(r,i),d(s,i)]}function _M(n){var t;if(n.k==="box")return[{pts:[[n.x[0],n.y[0]],[n.x[1],n.y[0]],[n.x[1],n.y[1]],[n.x[0],n.y[1]]],z:n.z}];if(n.k==="bar"||n.k==="wall"){let e=(n.w||n.t||200)/2;return[{pts:Fh(n.p[0],n.p[1],-e,e),z:n.z}]}if(n.k==="pline"){let e=[];for(let i=0;i+1<n.p.length;i++)e.push({pts:Fh(n.p[i],n.p[i+1],-n.w/2,n.w/2),z:n.z});return e}if(n.k==="poly")return[{pts:n.pts,holes:(t=n.holes)==null?void 0:t.filter(e=>e.length>2),z:n.z}];if(n.k==="cyl"){let e=[];for(let i=0;i<16;i++){let s=i/8*Math.PI;e.push([n.x+n.r*Math.cos(s),n.y+n.r*Math.sin(s)])}return[{pts:e,z:n.z}]}if(n.k==="vpanel"){let e=n.prof.map(s=>s[0]),i=n.prof.map(s=>s[1]);return[{pts:Fh(n.p[0],n.p[1],Math.min(n.off||0,(n.off||0)+n.t),Math.max(n.off||0,(n.off||0)+n.t),Math.min(...e),Math.max(...e)),z:[Math.min(...i),Math.max(...i)],th:kh(n.prof,e),prof:n.prof}]}return[]}function kh(n,t){let e=(Math.min(...t)+Math.max(...t))/2+.5,i=[];for(let s=0;s<n.length;s++){let r=n[s],o=n[(s+1)%n.length];r[0]>e!=o[0]>e&&i.push(r[1]+(o[1]-r[1])*(e-r[0])/(o[0]-r[0]))}return i.length>1?Math.max(...i)-Math.min(...i):1/0}function Oh(n,t){let e=-1/0;for(let i=0;i<n.length;i++){let s=n[i],r=n[(i+1)%n.length];s[0]>t!=r[0]>t&&(e=Math.max(e,s[1]+(r[1]-s[1])*(t-s[0])/(r[0]-s[0])))}return e}function vM(n,t){let e=n.map(l=>l[0]),i=Math.min(...e)+1,s=Math.max(...e)-1,r=Oh(n,i),o=Oh(n,s);if(!(s>i)||r<t==o<t)return null;let a=o<t;for(let l=0;l<24;l++){let c=(i+s)/2;Oh(n,c)<t===a?s=c:i=c}return{f:((i+s)/2-Math.min(...e))/(Math.max(...e)-Math.min(...e)),down:a,low:Math.min(r,o)}}var Oa=class{constructor(){this.list=[]}add(t,e,i,s,r,o){var a,l;if(!(yM.has(e)||!t.z&&t.k!=="vpanel"))for(let c of _M(t)){let h=bM(Uh(c.pts.map(M=>[M[0]+s,M[1]+r])));if(h.length<3)continue;let d=[1/0,1/0,-1/0,-1/0];for(let M of h)d[0]=Math.min(d[0],M[0]),d[1]=Math.min(d[1],M[1]),d[2]=Math.max(d[2],M[0]),d[3]=Math.max(d[3],M[1]);let u=o?o((d[0]+d[2])/2,(d[1]+d[3])/2):0,f=c.z[0]+u,g=c.z[1]+u,x=f>-60;if(x&&!(t.hole===!1&&lo.has(e)))continue;let m={id:i,cat:e,pts:h,holes:(a=c.holes)!=null&&a.length?c.holes.map(M=>M.map(b=>[b[0]+s,b[1]+r])):null,za:f,zb:g,th:(l=c.th)!=null?l:g-f,bb:d,force:t.hole,top:x,n:t.n||""},p=c.prof&&lo.has(e)&&!sp.has(e)&&g>=-120&&m.th<=1e3&&t.prof[0].length===2&&h.length===4?vM(c.prof,-60-u):null;if(!p||p.low+u>=-120){this.list.push(m);continue}let v=c.pts.map(M=>[M[0]+s,M[1]+r]),y=(M,b)=>[v[M][0]+(v[b][0]-v[M][0])*p.f,v[M][1]+(v[b][1]-v[M][1])*p.f],_=y(0,1),E=y(3,2),A=(M,b)=>{let I=Uh(M),S=[1/0,1/0,-1/0,-1/0];for(let C of I)S[0]=Math.min(S[0],C[0]),S[1]=Math.min(S[1],C[1]),S[2]=Math.max(S[2],C[0]),S[3]=Math.max(S[3],C[1]);this.list.push({...m,pts:I,bb:S,...b})},R=[v[0],_,E,v[3]],P=[_,v[1],v[2],E];A(p.down?P:R,{zb:p.low+u}),A(p.down?R:P,{})}}near(t,e){return this.grid.get(Math.floor(t/4e3)*1e5+Math.floor(e/4e3))||[]}cand(t,e,i){let s=t[0]-e,r=t[1]-e,o=t[2]+e,a=t[3]+e,l=[],c=Math.floor(s/4e3),h=Math.floor(o/4e3),d=Math.floor(r/4e3),u=Math.floor(a/4e3),f=c===h&&d===u;this.tick=(this.tick||0)+1;for(let g=c;g<=h;g++)for(let x=d;x<=u;x++){let m=this.grid.get(g*1e5+x);if(m)for(let p of m){if(!f){if(p.tick===this.tick)continue;p.tick=this.tick}p.bb[0]<=o&&p.bb[2]>=s&&p.bb[1]<=a&&p.bb[3]>=r&&i(p)&&l.push(p)}}return l}hit(t,e,i){for(let s of this.near(t,e))if(i(s)&&Vi(s,t,e))return s;return null}run(){let t=this.list,e=[];if(this.grid=new Map,!t.length)return e;for(let o of t)for(let a=Math.floor(o.bb[0]/4e3);a<=Math.floor(o.bb[2]/4e3);a++)for(let l=Math.floor(o.bb[1]/4e3);l<=Math.floor(o.bb[3]/4e3);l++){let c=a*1e5+l,h=this.grid.get(c);h||this.grid.set(c,h=[]),h.push(o)}let i=o=>!o.top&&o.zb>=-350&&!ip.has(o.cat)&&o.zb-o.za>=100,s=t.filter(o=>o.zb<-120&&o.th<=1e3&&!sp.has(o.cat)&&Math.min(o.bb[2]-o.bb[0],o.bb[3]-o.bb[1])>=200&&o.force!==!1);s=s.flatMap(o=>o.force===!0||!lo.has(o.cat)?[o]:this.split(o));let r=new Set;for(let o of s)this.edges(o,i);for(let o of s)(o.force===!0||o.cover>=.45&&!this.buried(o))&&r.add(o);for(let o=0;o<12;o++){let a=s.filter(l=>!r.has(l)&&lo.has(l.cat)&&!this.buried(l)&&this.follows(l,r));if(!a.length)break;for(let l of a)r.add(l)}for(let o of r){let a=o.edge.map(c=>c.cov?c.off:this.neighbor(o,c,r)?-200:0),l=op(o.pts,a);l&&(o.force===!0||!this.filled(o,l,i))&&e.push({id:o.id,pts:l})}for(let o of t)if(!(!o.holes||o.force===!1||o.zb<-350||o.cat==="tcover"))for(let a of o.holes){let l=Uh(a),c=[l.reduce((h,d)=>h+d[0],0)/l.length,l.reduce((h,d)=>h+d[1],0)/l.length];if(o.force===!0||lo.has(o.cat)&&o.za<=-500||this.hit(...c,h=>h!==o&&h.zb<o.za+200&&h.zb<-120)){let h=op(l,l.map(()=>-50));h&&e.push({id:o.id,pts:h})}}for(let o of s)!r.has(o)&&!this.buried(o)&&this.shafts(o,i,e);return e}follows(t,e){let i=0,s=0,r=!1;for(let o of t.edge)s+=o.len,o.cov?i+=o.len:this.neighbor(t,o,e)&&(i+=o.len,r=!0);return r&&i>=s*.5}neighbor(t,e,i){return e.outer.some(([s,r])=>this.hit(s,r,o=>o!==t&&i.has(o)&&Math.abs(o.zb-t.zb)<700))}rises(t,e,i,s){return t.za<=e.zb+400||!!this.hit(i,s,r=>r!==e&&r!==t&&r.za<=e.zb+400&&r.zb>=t.za-50&&!ip.has(r.cat))}filled(t,e,i){let s=[1/0,1/0,-1/0,-1/0];for(let l of e)s[0]=Math.min(s[0],l[0]),s[1]=Math.min(s[1],l[1]),s[2]=Math.max(s[2],l[0]),s[3]=Math.max(s[3],l[1]);let r=this.cand(s,0,l=>l!==t&&i(l)&&l.zb>t.zb+150),o=0,a=0;for(let l of[6,24]){o=a=0;for(let c=0;c<l;c++)for(let h=0;h<l;h++){let d=s[0]+(s[2]-s[0])*(c+.5)/l,u=s[1]+(s[3]-s[1])*(h+.5)/l;Bh(e,d,u)&&(o++,r.some(f=>Vi(f,d,u))&&a++)}if(o>=12)break}return!o||a/o>.6}split(t,e=!1){var v;let i=this.cand(t.bb,0,y=>y!==t&&y.id!==t.id&&y.za>t.zb+100&&(y.zb<-60||y.force===!1)&&y.th<700);if(!i.length)return t.bur=!1,[t];let[s,r,o,a]=t.bb,l=o-s>=a-r!==e?0:1,c=t.bb[l],h=t.bb[l+2],d=t.bb[1-l],u=t.bb[3-l],f=Math.min(60,Math.max(8,Math.ceil((h-c)/250))),g=y=>{let _=0,E=0;for(let A of[.2,.35,.5,.65,.8]){let R=d+(u-d)*A,P=l?R:y,M=l?y:R;Vi(t,P,M)&&(_++,i.some(b=>Vi(b,P,M))&&E++)}return _?E/_>.6:null},x=[],m=[];for(let y=0;y<f;y++){let _=c+(h-c)*(y+.5)/f,E=g(_);E!==null&&x.push([_,E])}if(!x.some(y=>y[1])||x.every(y=>y[1]))return!e&&i.some(y=>y.top)?this.split(t,!0):(t.bur=x.length>0&&x[0][1],[t]);let p=c;for(let y=1;y<=x.length;y++){if(y<x.length&&x[y][1]===x[y-1][1])continue;let _=h;if(y<x.length){let R=x[y-1][0],P=x[y][0];for(;P-R>5;){let M=(R+P)/2;((v=g(M))!=null?v:x[y][1])===x[y][1]?P=M:R=M}_=(R+P)/2}let E=rp(rp(t.pts,l,p,1),l,_,-1),A=t.bb.slice();A[l]=p,A[l+2]=_,_-p>60&&E.length>2&&m.push({...t,pts:E,bb:A,bur:x[y-1][1]}),p=_}for(let y of m)for(let _=Math.floor(y.bb[0]/4e3);_<=Math.floor(y.bb[2]/4e3);_++)for(let E=Math.floor(y.bb[1]/4e3);E<=Math.floor(y.bb[3]/4e3);E++){let A=this.grid.get(_*1e5+E);if(A){let R=A.indexOf(t);R>=0&&A.splice(R,1),A.push(y)}}return m}buried(t){if(t.bur!==void 0)return t.bur;let e=this.cand(t.bb,0,c=>c!==t&&c.za>t.zb+100&&(c.zb<-60||c.force===!1)&&c.zb-c.za<700);if(!e.length)return t.bur=!1;let i=0,s=0,[r,o,a,l]=t.bb;for(let c=0;c<7;c++)for(let h=0;h<7;h++){let d=r+(a-r)*(c+.5)/7,u=o+(l-o)*(h+.5)/7;Vi(t,d,u)&&(i++,e.some(f=>Vi(f,d,u))&&s++)}return t.bur=i>0&&s/i>.6}edges(t,e){let i=t.pts,s=i.length,r=0,o=0;t.edge=[];let a=this.cand(t.bb,100,l=>l!==t&&e(l)&&l.zb>t.zb+150);for(let l=0;l<s;l++){let c=i[l],h=i[(l+1)%s],d=h[0]-c[0],u=h[1]-c[1],f=Math.hypot(d,u);if(f<1){t.edge.push({len:0,cov:!1,off:0,outer:[]});continue}let g=-u/f,x=d/f,m=Math.min(24,Math.max(1,Math.round(f/700))),p=[],v=[],y=Math.min(700,.35*MM(i,l,(c[0]+h[0])/2,(c[1]+h[1])/2,g,x)),_=Math.min(c[0],h[0])-60+Math.min(0,g*y),E=Math.max(c[0],h[0])+60+Math.max(0,g*y),A=Math.min(c[1],h[1])-60+Math.min(0,x*y),R=Math.max(c[1],h[1])+60+Math.max(0,x*y),P=a.filter(M=>M.bb[0]<=E&&M.bb[2]>=_&&M.bb[1]<=R&&M.bb[3]>=A);for(let M=0;M<m;M++){let b=(M+.5)/m,I=c[0]+d*b,S=c[1]+u*b,C=null,D=null;if(P.length)for(let O=-60;O<=y;O+=40){let F=I+g*O,G=S+x*O,U=P.find(Z=>Vi(Z,F,G));if(U&&this.rises(U,t,F,G))C===null&&(C=O),D=O;else if(C!==null)break}C!==null?p.push(C+Math.max(10,Math.min((D-C)/2,80))):v.push([I-g*100,S-x*100],[I-g*250,S-x*250])}o+=f,r+=f*p.length/m,p.sort((M,b)=>M-b),t.edge.push({len:f,cov:p.length>=m*.5,off:p.length?p[p.length>>1]:0,outer:v})}t.cover=o?r/o:0}shafts(t,e,i){let[s,r,o,a]=t.bb,l=o-s,c=a-r;if(l>4e4||c>4e4)return;let h=new Set;for(let y=s;y<=o+3999;y+=4e3)for(let _=r;_<=a+3999;_+=4e3)for(let E of this.near(Math.min(y,o),Math.min(_,a)))E!==t&&e(E)&&E.zb>t.zb+150&&this.rises(E,t,(E.bb[0]+E.bb[2])/2,(E.bb[1]+E.bb[3])/2)&&h.add(E);if(h.size<3&&![...h].some(y=>y.holes))return;let d=Math.max(50,Math.max(l,c)/300),u=Math.ceil(l/d)+2,f=Math.ceil(c/d)+2,g=new Uint8Array(u*f);for(let y of h)for(let _=Math.max(0,Math.floor((y.bb[1]-r)/d));_<=Math.min(f-1,Math.ceil((y.bb[3]-r)/d)+1);_++)for(let E=Math.max(0,Math.floor((y.bb[0]-s)/d));E<=Math.min(u-1,Math.ceil((y.bb[2]-s)/d)+1);E++)Vi(y,s+(E-.5)*d,r+(_-.5)*d)&&(g[_*u+E]=1);let x=[],m=(y,_)=>{y>=0&&_>=0&&y<u&&_<f&&!g[_*u+y]&&(g[_*u+y]=2,x.push(y,_))};for(let y=0;y<u;y++)m(y,0),m(y,f-1);for(let y=0;y<f;y++)m(0,y),m(u-1,y);for(;x.length;){let y=x.pop(),_=x.pop();m(_+1,y),m(_-1,y),m(_,y+1),m(_,y-1)}let p=new Map,v=y=>{y.i1-y.i0>=3&&i.push({id:t.id,pts:[[y.i0-1.6,y.j0-1.6],[y.i1+.6,y.j0-1.6],[y.i1+.6,y.j1+.6],[y.i0-1.6,y.j1+.6]].map(([_,E])=>[s+_*d,r+E*d])})};for(let y=0;y<=f;y++){let _=new Set;if(y<f)for(let E=0;E<u;E++){if(g[y*u+E])continue;let A=E;for(;A<u&&!g[y*u+A];)A++;let R=E+","+A;_.add(R);let P=p.get(R);P?P.j1=y+1:p.set(R,{i0:E,i1:A,j0:y,j1:y+1}),E=A}for(let[E,A]of p)_.has(E)||(v(A),p.delete(E))}}};function MM(n,t,e,i,s,r){let o=1/0;for(let a=0;a<n.length;a++){if(a===t)continue;let l=n[a],c=n[(a+1)%n.length],h=c[0]-l[0],d=c[1]-l[1],u=s*d-r*h;if(Math.abs(u)<1e-9)continue;let f=((l[0]-e)*d-(l[1]-i)*h)/u,g=((l[0]-e)*r-(l[1]-i)*s)/u;f>1&&g>=0&&g<=1&&(o=Math.min(o,f))}return o}function rp(n,t,e,i){let s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],l=(o[t]-e)*i,c=(a[t]-e)*i;if(l>=0&&s.push(o),l>=0!=c>=0){let h=l/(l-c);s.push([o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h])}}return s}function bM(n){let t=[];for(let e of n){let i=t[t.length-1];i&&Math.hypot(e[0]-i[0],e[1]-i[1])<30||t.push(e)}for(;t.length>3&&Math.hypot(t[0][0]-t[t.length-1][0],t[0][1]-t[t.length-1][1])<30;)t.pop();return t.length>2?t:n}var Ua=(n,t,e)=>(t[0]-n[0])*(e[1]-n[1])-(t[1]-n[1])*(e[0]-n[0]);function SM(n){let t=n.length;for(let e=0;e<t;e++)for(let i=e+2;i<t;i++){if(e===0&&i===t-1)continue;let s=n[e],r=n[e+1],o=n[i],a=n[(i+1)%t];if(Ua(s,r,o)*Ua(s,r,a)<-1&&Ua(o,a,s)*Ua(o,a,r)<-1)return!0}return!1}function op(n,t){let e=n.length,i=[];for(let o=0;o<e;o++){let a=n[o],l=n[(o+1)%e],c=Math.hypot(l[0]-a[0],l[1]-a[1]);if(c<1)continue;let h=[(l[0]-a[0])/c,(l[1]-a[1])/c],d=t[o];i.push({u:h,o:d,a:[a[0]-h[1]*d,a[1]+h[0]*d],b:[l[0]-h[1]*d,l[1]+h[0]*d]})}let s=i.length;if(s<3)return null;let r=[];for(let o=0;o<s;o++){let a=i[(o+s-1)%s],l=i[o],c=a.u[0]*l.u[1]-a.u[1]*l.u[0],h=()=>{r.push(a.b),Math.hypot(a.b[0]-l.a[0],a.b[1]-l.a[1])>1&&r.push(l.a)};if(Math.abs(c)<.05){Math.abs(a.o-l.o)<45?r.push([(a.b[0]+l.a[0])/2,(a.b[1]+l.a[1])/2]):h();continue}let d=((l.a[0]-a.a[0])*l.u[1]-(l.a[1]-a.a[1])*l.u[0])/c,u=[a.a[0]+a.u[0]*d,a.a[1]+a.u[1]*d],f=3*Math.max(Math.abs(a.o),Math.abs(l.o))+50;Math.hypot(u[0]-a.b[0],u[1]-a.b[1])>f?h():r.push(u)}return Fa(r)>2e4&&!SM(r)?r:Fa(n)>2e4&&Fa(r)>0?n:null}var wM={tcover:["tcover","\u6C9F\u76D6\u677F","#9E9A92","Trench cover"]},EM={tcover:["tcover","Trench covers","\u7535\u7F06\u6C9F\u76D6\u677F","#9e9a92"],light:["light","Street lights","\u8DEF\u706F","#f2dc8a"],yard:["yard","Yard surfacing","\u573A\u5730\u5730\u576A","#c9bfae"]},TM={title:["Masdar 400kV Substation \xB7 Site Layout 3D Model","\u9A6C\u65AF\u8FBE\u5C14 400kV \u5347\u538B\u7AD9\u603B\u5E73\u4E09\u7EF4\u6A21\u578B"],docTitle:["Masdar 400kV Substation \xB7 Site Layout 3D Model","\u9A6C\u65AF\u8FBE\u5C14 400kV \u5347\u538B\u7AD9 \xB7 \u603B\u5E73\u4E09\u7EF4\u6A21\u578B"],wholeSite:["Substation site layout","\u5347\u538B\u7AD9\u603B\u5E73"],cutNamePh:["Example: GIS building E\u2013W","\u4F8B\u5982\uFF1AGIS \u697C\u4E1C\u897F\u5256"],cutInfo:["Normal {0}, position {1} mm; {2}. X and Y are measured from the site origin, Z from \xB10.000. Saved sections are kept only while this page is open.","\u6CD5\u5411 {0}\uFF0C\u4F4D\u7F6E {1} mm\uFF1B{2}\u3002X\u3001Y \u4ECE\u573A\u5730\u539F\u70B9\u8D77\u7B97\uFF0CZ \u4ECE \xB10.000 \u8D77\u7B97\u3002\u5256\u5207\u56FE\u4EC5\u5728\u672C\u6B21\u6253\u5F00\u671F\u95F4\u4FDD\u7559\u3002"],o_labels:["Building names","\u5355\u4F53\u540D\u79F0"],scope1:["X runs east and Y north along the site grid, which is rotated \u22120.86\xB0 from true east. Origin E 251150 / N 2675640 (UTM WGS84 zone 40N). Z is elevation; \xB10.000 = road top = +29.50 m.","X \u6CBF\u573A\u5730\u8F74\u7F51\u5411\u4E1C\uFF0CY \u5411\u5317\uFF08\u8F74\u7F51\u76F8\u5BF9\u6B63\u4E1C\u8F6C \u22120.86\xB0\uFF09\u3002\u539F\u70B9 E 251150 / N 2675640\uFF08UTM WGS84 40N\uFF09\u3002Z \u4E3A\u6807\u9AD8\uFF0C\xB10.000 = \u9053\u8DEF\u9876 = \u6B63\u9AD8 +29.50 m\u3002"],scope2:["Buildings show concrete outlines and simplified fa\xE7ades from the latest structural and architectural drawings of each building. Site works follow GAD-0001 Rev04, roads DET-0006 Rev.04, cable trenches DET-0018 Rev.06 and lighting DET-0026 Rev.02. Equipment is indicative.","\u5355\u4F53\u4E3A\u6DF7\u51DD\u571F\u8F6E\u5ED3\u52A0\u7B80\u5316\u5916\u7ACB\u9762\uFF0C\u6309\u5404\u5355\u4F53\u6700\u65B0\u7ED3\u6784\u56FE\u548C\u5EFA\u7B51\u56FE\u3002\u603B\u5E73\u6309 GAD-0001 Rev04\u3001\u9053\u8DEF DET-0006 Rev.04\u3001\u7535\u7F06\u6C9F DET-0018 Rev.06\u3001\u8DEF\u706F DET-0026 Rev.02\u3002\u8BBE\u5907\u5916\u5F62\u4E3A\u793A\u610F\u3002"]},AM={mv33:"33kV Switchgear Building",gis400:"400kV GIS Building",control:"Control Building",om:"O&M Building",mtr:"Main Transformers T310\u2013T350",auxtr:"Auxiliary Transformer Foundation",earthtr:"Earthing Transformers (10 nos.)",dg:"Diesel Generator Building",pump:"Fire Pump House",workshop:"Workshop",firetank:"Fire Water Tanks",warehouse:"Warehouse",storage:"Outdoor Storage & Hazardous Store",svg:"SVG Area (future)"},RM={fence:"Fence & gates",lights:"Street lights & lightning rods",fire:"Fire-fighting pipes",roads:"Roads & kerbs",marking:"Road markings, parking & signs",trench:"Cable trenches",yard:"Yard surfacing"},CM={x0:-290,x1:270,y0:-290,y1:140,top:-.06,depth:4};function IM(n){let{x0:t,x1:e,y0:i,y1:s,top:r,depth:o}=CM,a=10,l=[],c=[],h=Math.round((e-t)/a),d=Math.round((s-i)/a);for(let v=0;v<=d;v++)for(let y=0;y<=h;y++)l.push(t+y*a,0,-(i+v*a));for(let v=0;v<d;v++)for(let y=0;y<h;y++){let _=v*(h+1)+y;c.push(_,_+1,_+h+2,_,_+h+2,_+h+1)}let u=new Re;u.setAttribute("position",new Xe(l,3)),u.setIndex(c),u.computeVertexNormals();let f=new Jt(u,n);f.position.y=r,f.receiveShadow=!0;let g=[[t,i],[e,i],[e,s],[t,s]],x=[];for(let v=0;v<4;v++){let[y,_]=g[v],[E,A]=g[(v+1)%4];x.push(y,-o,-_,E,-o,-A,E,0,-A,y,-o,-_,E,0,-A,y,0,-_)}let m=new Re;m.setAttribute("position",new Xe(x,3)),m.computeVertexNormals();let p=new Jt(m,n);return p.name="ground-side",f.add(p),f.userData.skirt=p,f}var rt={categories:wM,layers:EM,words:TM,makeFlatGround:IM,origin:{E0:251150,N0:2675640,rotDeg:-.86},datum:29.5,terrainGrid:!1,adaptiveShadows:!1,equipmentRows:!1,elevationDetails:!1,compass:!1,indexedPick:!1,resizeLabels:!1,hideEmptyDrainage:!0,imageTitleHeight:42,nearDivisor:80,groundColors:["#dcc79a","#5a4f3c"],outlined:["trench","tcover","kerb","bwall","ffc","hyd"],surfaceLift:{},buildingNames:AM,partNames:RM,treeGroups:(n,t)=>[["grpBld",n],["grpSite",t]],measureHint:()=>""};var PM={...rt.words,summary:["{0} buildings \xB7 {1} site parts \xB7 {2} elements","{0} \u4E2A\u5355\u4F53 \xB7 {1} \u4E2A\u603B\u5E73\u90E8\u4EF6 \xB7 {2} \u4E2A\u6784\u4EF6"],language:["Language","\u8BED\u8A00\u5207\u6362"],languageAria:["Interface language / \u754C\u9762\u8BED\u8A00","\u754C\u9762\u8BED\u8A00 / Interface language"],areaAria:["Area","\u533A\u57DF"],variantAria:["Building","\u5355\u4F53"],light:["Light","\u4EAE\u8272"],dark:["Dark","\u6DF1\u8272"],saveImage:["Save image","\u4FDD\u5B58\u56FE\u7247"],sceneAria:["Interactive 3D model","\u53EF\u65CB\u8F6C\u4E09\u7EF4\u6A21\u578B"],canvasAria:["Site model. Use arrow keys to rotate, + and \u2212 to zoom, and Home to fit the current view.","\u603B\u5E73\u6A21\u578B\u3002\u65B9\u5411\u952E\u65CB\u8F6C\uFF0C\u52A0\u51CF\u952E\u7F29\u653E\uFF0CHome \u5F53\u524D\u89C6\u56FE\u590D\u4F4D\u3002"],iso:["Isometric","\u8F74\u6D4B"],plan:["Plan","\u4FEF\u89C6"],direction:["View direction","\u65B9\u5411\u89C6\u56FE"],v_front:["Front (south) \xB7 Along +Y","\u524D\u89C6\uFF08\u5357\uFF09\xB7 \u6CBF +Y"],v_back:["Rear (north) \xB7 Along \u2212Y","\u540E\u89C6\uFF08\u5317\uFF09\xB7 \u6CBF \u2212Y"],v_left:["Left (west) \xB7 Along +X","\u5DE6\u89C6\uFF08\u897F\uFF09\xB7 \u6CBF +X"],v_right:["Right (east) \xB7 Along \u2212X","\u53F3\u89C6\uFF08\u4E1C\uFF09\xB7 \u6CBF \u2212X"],v_top:["Plan \xB7 Along \u2212Z","\u4FEF\u89C6 \xB7 \u6CBF \u2212Z"],v_bottom:["Underside \xB7 Along +Z","\u4EF0\u89C6 \xB7 \u6CBF +Z"],st_iso:["Isometric \xB7 X east / Y north / Z elevation","\u8F74\u6D4B \xB7 X \u4E1C / Y \u5317 / Z \u6807\u9AD8"],st_top:["Plan \xB7 X east / Y north","\u4FEF\u89C6 \xB7 X \u4E1C / Y \u5317"],st_cut:[" \xB7 Section {0}={1} mm"," \xB7 \u5256\u5207 {0}={1} mm"],zoomOut:["Zoom out","\u7F29\u5C0F"],zoomIn:["Zoom in","\u653E\u5927"],reset:["Reset","\u590D\u4F4D"],bestAngle:["Best angle","\u6700\u4F73\u89D2\u5EA6"],bestAngleTitle:["Best angle \xB7 Rotate to the best view of the selection","\u6700\u4F73\u89D2\u5EA6 \xB7 \u628A\u9009\u4E2D\u7684\u90E8\u5206\u8F6C\u5230\u6700\u4F73\u89C2\u5BDF\u89D2\u5EA6"],measureAria:["Planar measurement","\u5E73\u9762\u6D4B\u91CF"],m_off:["Measure \xB7 Off","\u6D4B\u91CF \xB7 \u5173\u95ED"],m_linear:["Linear distance","\u7EBF\u6027\u8DDD\u79BB"],m_aligned:["Aligned distance","\u5BF9\u9F50\u8DDD\u79BB"],m_angle:["Angle","\u89D2\u5EA6"],m_disabled:["Measurement unavailable in the isometric view. Switch to Plan, a direction view or a faced section.","\u4E09\u7EF4\u8F74\u6D4B\u89C6\u56FE\u4E0D\u53EF\u6D4B\u91CF\uFF0C\u8BF7\u5207\u6362\u5230\u4FEF\u89C6\u3001\u65B9\u5411\u89C6\u56FE\u6216\u6B63\u5BF9\u5256\u9762"],m_enabled:["Pick points in the current plane; snaps to visible ends, then edges","\u5728\u5F53\u524D\u753B\u9762\u5E73\u9762\u53D6\u70B9\u6D4B\u91CF\uFF0C\u4F18\u5148\u5438\u9644\u7AEF\u70B9\uFF0C\u5176\u6B21\u8FB9\u7EBF"],m_hint2:["Pick two points in the view. A square marks a snap.","\u5728\u5F53\u524D\u753B\u9762\u53D6\u4E24\u4E2A\u70B9\uFF0C\u65B9\u6846\u8868\u793A\u5DF2\u5438\u9644\u3002"],m_hintLinear:["Pick two points. The horizontal or vertical component is measured.","\u53D6\u4E24\u4E2A\u70B9\uFF0C\u91CF\u53D6\u6C34\u5E73\u6216\u7AD6\u76F4\u6295\u5F71\u5206\u91CF\u3002"],m_hintAngle:["Pick the first leg, the vertex, then the second leg.","\u4F9D\u6B21\u70B9\u7B2C\u4E00\u6761\u8FB9\u3001\u89D2\u9876\u70B9\u3001\u7B2C\u4E8C\u6761\u8FB9\u3002"],m_picked:["{0} point(s) picked. Pick the next point.","\u5DF2\u53D6 {0} \u70B9\uFF0C\u8BF7\u53D6\u4E0B\u4E00\u70B9\u3002"],m_bad:["These points cannot be measured. Pick again.","\u53D6\u70B9\u65E0\u6CD5\u786E\u5B9A\u5C3A\u5BF8\uFF0C\u8BF7\u91CD\u65B0\u53D6\u70B9\u3002"],m_switch:["Switch to an orthographic view.","\u8BF7\u5207\u6362\u5230\u6B63\u6295\u5F71\u89C6\u56FE\u3002"],measureClear:["Clear measurement","\u6E05\u9664\u6D4B\u91CF"],done:["Done","\u5B8C\u6210"],instructions:["Click to select a whole building \xB7 Left-drag to box select buildings \xB7 Middle-drag to pan \xB7 Shift + middle-drag to orbit in 3D \xB7 Scroll to zoom at the pointer","\u70B9\u4E00\u4E0B\u9009\u4E2D\u6574\u4E2A\u5355\u4F53 \xB7 \u5DE6\u952E\u62D6\u52A8\u6846\u9009\u5355\u4F53 \xB7 \u4E2D\u952E\u62D6\u52A8\u5E73\u79FB \xB7 Shift + \u4E2D\u952E\u5728\u4E09\u7EF4\u4E2D\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u4EE5\u6307\u9488\u4E3A\u4E2D\u5FC3\u7F29\u653E"],instructionsOne:["Click to select an element \xB7 Left-drag to box select \xB7 Middle-drag to pan \xB7 Shift + middle-drag to orbit in 3D \xB7 Scroll to zoom at the pointer","\u70B9\u4E00\u4E0B\u9009\u4E2D\u6784\u4EF6 \xB7 \u5DE6\u952E\u62D6\u52A8\u6846\u9009 \xB7 \u4E2D\u952E\u62D6\u52A8\u5E73\u79FB \xB7 Shift + \u4E2D\u952E\u5728\u4E09\u7EF4\u4E2D\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u4EE5\u6307\u9488\u4E3A\u4E2D\u5FC3\u7F29\u653E"],frameAria:["Box selection mode","\u6846\u9009\u65B9\u5F0F"],f_replace:["Replace","\u65B0\u9009"],f_add:["Add","\u52A0\u9009"],f_remove:["Remove","\u51CF\u9009"],frameNote:["Drag with one finger to select every building the box touches.","\u5355\u6307\u62D6\u6846\uFF0C\u78B0\u5230\u7684\u5355\u4F53\u90FD\u9009\u4E2D\u3002"],frameNoteOne:["Drag with one finger. Rightward selects enclosed elements, leftward includes crossing elements.","\u5355\u6307\u62D6\u6846\u3002\u5411\u53F3\u53EA\u9009\u6846\u5185\uFF0C\u5411\u5DE6\u5305\u542B\u76F8\u4EA4\u3002"],toolsAria:["Model tools","\u6A21\u578B\u5DE5\u5177"],d_views:["Views","\u89C6\u56FE"],d_layers:["Layers","\u56FE\u5C42"],d_frame:["Box select","\u6846\u9009"],d_measure:["Measure","\u6D4B\u91CF"],d_measureOff:["Switch to Plan or a direction view.","\u8BF7\u5148\u5207\u6362\u5230\u4FEF\u89C6\u6216\u65B9\u5411\u89C6\u56FE"],back:["Back to previous view","\u8FD4\u56DE\u4E0A\u4E00\u89C6\u56FE"],collapse:["Collapse","\u6536\u8D77"],sidebarAria:["Layers","\u663E\u793A\u56FE\u5C42"],layersHead:["Layers & buildings","\u56FE\u5C42\u4E0E\u5355\u4F53"],search:["Search","\u641C\u7D22"],clear:["Clear","\u6E05\u9664"],concrete:["Concrete outline","\u6DF7\u51DD\u571F\u8F6E\u5ED3"],selectAll:["Select all","\u5168\u9009"],selectNone:["Select none","\u5168\u4E0D\u9009"],invert:["Invert","\u53CD\u9009"],byType:["Show / hide by type","\u6309\u7C7B\u578B\u663E\u793A / \u9690\u85CF"],solo:["Solo","\u5355\u770B"],showLayer:["Show {0}","\u663E\u793A {0}"],showBuilding:["Show {0}","\u663E\u793A {0}"],expand:["Expand and select","\u5C55\u5F00\u5E76\u9009\u4E2D"],expandOnly:["Expand","\u5C55\u5F00"],pickWhole:["Selects the whole building. To select single elements, view the building alone.","\u9009\u4E2D\u6574\u4E2A\u5355\u4F53\uFF1B\u8981\u9009\u5355\u4E2A\u6784\u4EF6\uFF0C\u5148\u5355\u72EC\u67E5\u770B\u8FD9\u4E2A\u5355\u4F53"],selectOnly:["Select and locate (stays collapsed)","\u53EA\u9009\u4E2D\u5E76\u5B9A\u4F4D\uFF08\u4E0D\u5C55\u5F00\uFF09"],partCount:["{0} categories \xB7 {1} elements","{0} \u7C7B \xB7 {1} \u4E2A\u6784\u4EF6"],catCount:["{0} elements","{0} \u4E2A\u6784\u4EF6"],more:["+{0} more \u2014 use search to narrow","\u53E6\u6709 {0} \u4E2A\uFF0C\u53EF\u7528\u641C\u7D22\u7F29\u5C0F\u8303\u56F4"],noMatch:["No match","\u6CA1\u6709\u5339\u914D\u9879"],noMatchAll:["Nothing found. Try another name, number or size.","\u6CA1\u6709\u627E\u5230\u3002\u6362\u4E2A\u540D\u79F0\u3001\u7F16\u53F7\u6216\u5C3A\u5BF8\u518D\u8BD5\u3002"],selHead:["Selection","\u9009\u62E9"],clearSel:["Clear selection \xB7 Esc","\u53D6\u6D88\u9009\u62E9 \xB7 Esc"],restoreHidden:["Restore hidden items","\u6062\u590D\u9690\u85CF\u7684\u5185\u5BB9"],restoreHiddenN:["Restore hidden items ({0})","\u6062\u590D\u9690\u85CF\u7684\u5185\u5BB9\uFF08{0} \u5904\uFF09"],selNote:['With the whole site shown, a click selects a whole building, or a whole site part such as the roads or the cable trenches. Dragging a box selects every building it touches. Ctrl adds, Shift removes, and Esc or right-clicking empty space clears. To select single elements, choose one building in the list at the top or press "View this building alone". Right-click a building to hide it.',"\u663E\u793A\u6574\u573A\u65F6\uFF0C\u70B9\u4E00\u4E0B\u9009\u4E2D\u6574\u4E2A\u5355\u4F53\uFF1B\u70B9\u5230\u9053\u8DEF\u3001\u7535\u7F06\u6C9F\u3001\u56F4\u680F\uFF0C\u5C31\u9009\u4E2D\u8FD9\u4E00\u6574\u4E2A\u90E8\u4EF6\u3002\u62D6\u6846\u9009\u4E2D\u78B0\u5230\u7684\u6240\u6709\u5355\u4F53\u3002Ctrl \u52A0\u9009\uFF0CShift \u51CF\u9009\uFF0CEsc \u6216\u53F3\u952E\u70B9\u7A7A\u767D\u53D6\u6D88\u3002\u8981\u9009\u5355\u4E2A\u6784\u4EF6\uFF0C\u5148\u5728\u4E0A\u9762\u7684\u4E0B\u62C9\u6846\u91CC\u9009\u4E00\u4E2A\u5355\u4F53\uFF0C\u6216\u8005\u6309\u201C\u5355\u72EC\u67E5\u770B\u8FD9\u4E2A\u5355\u4F53\u201D\u3002\u53F3\u952E\u70B9\u5355\u4F53\u53EF\u4EE5\u9690\u85CF\u3002"],selNoteOne:["Click an element to select it. Drag left to right to select enclosed elements or right to left to include crossing elements. Ctrl adds, Shift removes, and Esc or right-clicking empty space clears. Right-click an element to hide it or change its colour.","\u70B9\u51FB\u6784\u4EF6\u9009\u4E2D\u3002\u5DE6\u952E\u4ECE\u5DE6\u5F80\u53F3\u5168\u5305\u56F4\u6846\u9009\uFF0C\u4ECE\u53F3\u5F80\u5DE6\u4EA4\u53C9\u6846\u9009\u3002Ctrl \u52A0\u9009\uFF0CShift \u51CF\u9009\uFF0CEsc \u6216\u7A7A\u767D\u5904\u53F3\u952E\u53D6\u6D88\u3002\u53F3\u952E\u70B9\u6784\u4EF6\u53EF\u9690\u85CF\u6216\u6539\u8272\u3002"],displayMode:["Display mode","\u663E\u793A\u65B9\u5F0F"],fm_dim:["Show all, dim what is not selected","\u5168\u90E8\u663E\u793A\uFF0C\u6CA1\u9009\u4E2D\u7684\u53D8\u6DE1"],fm_only:["Selection only","\u53EA\u663E\u793A\u9009\u4E2D"],cutHead:["Custom section \xB7 mm","\u81EA\u5B9A\u4E49\u5256\u5207 \xB7 mm"],cutEnable:["Enable section","\u542F\u7528\u5256\u5207"],cutAxis:["Normal axis","\u6CD5\u5411\u8F74"],ax_x:["X \xB7 North\u2013south section","X \xB7 \u5357\u5317\u5411\u5256"],ax_y:["Y \xB7 East\u2013west section","Y \xB7 \u4E1C\u897F\u5411\u5256"],ax_z:["Z \xB7 Horizontal section","Z \xB7 \u6C34\u5E73\u5256"],cutSide:["Section extent","\u663E\u793A\u8303\u56F4"],cs_slice:["Slice","\u8584\u5C42\u5256\u5207"],cs_less:["Keep \u2264 position","\u4FDD\u7559 \u2264 \u4F4D\u7F6E"],cs_more:["Keep \u2265 position","\u4FDD\u7559 \u2265 \u4F4D\u7F6E"],cutPos:["Position","\u4F4D\u7F6E"],cutThick:["Slice thickness","\u8584\u5C42\u539A\u5EA6"],cutPosAria:["Section position","\u5256\u5207\u4F4D\u7F6E"],cutFace:["Face section","\u6B63\u5BF9\u5256\u9762"],cutClear:["Clear section","\u53D6\u6D88\u5256\u5207"],cutName:["Section name","\u5256\u5207\u56FE\u540D\u79F0"],cutSave:["Save section","\u65B0\u589E\u5256\u5207\u56FE"],savedAria:["Saved sections","\u5DF2\u4FDD\u5B58\u5256\u5207\u56FE"],savedPick:["Select a saved section","\u9009\u62E9\u5DF2\u4FDD\u5B58\u5256\u5207\u56FE"],del:["Delete","\u5220\u9664"],cutSlice:["slice thickness {0} mm","\u8584\u5C42\u539A {0} mm"],cutHalf:["half-space kept","\u4FDD\u7559\u534A\u7A7A\u95F4"],dispHead:["Display","\u663E\u793A"],o_edges:["Element edges","\u6784\u4EF6\u8FB9\u7EBF"],o_shadow:["Shadows","\u9634\u5F71"],la_auto:["Auto (by distance)","\u81EA\u52A8\uFF08\u6309\u8FDC\u8FD1\uFF09"],la_all:["Show all","\u5168\u90E8\u663E\u793A"],la_off:["Off","\u5173\u95ED"],whereNear:["Near {0}","\u5F53\u524D\u4F4D\u7F6E\uFF1A{0}\u9644\u8FD1"],whereAt:["At {0}","\u5F53\u524D\u4F4D\u7F6E\uFF1A{0}"],thisUnit:["You clicked: {0}","\u70B9\u7684\u8FD9\u53F0\uFF1A{0}"],goUnit:["Go to this unit","\u8F6C\u5230\u8FD9\u4E00\u53F0"],o_under:["Translucent ground (see below grade)","\u5730\u9762\u534A\u900F\u660E\uFF08\u770B\u5730\u4E0B\uFF09"],stats:["Draw calls {0} \xB7 Triangles {1}k \xB7 Built in {2} ms","\u7ED8\u5236\u6279\u6B21 {0} \xB7 \u4E09\u89D2\u9762 {1}k \xB7 \u751F\u6210 {2} ms"],scopeHead:["Scope and datum","\u6A21\u578B\u8303\u56F4\u4E0E\u57FA\u51C6"],pickedNone:["Nothing selected. Click in the model or in the list.","\u8FD8\u6CA1\u6709\u9009\u4E2D\u3002\u5728\u6A21\u578B\u6216\u5217\u8868\u91CC\u70B9\u9009\u3002"],menuAria:["Element actions","\u6784\u4EF6\u64CD\u4F5C"],hideEl:["Hide element","\u9690\u85CF\u8BE5\u6784\u4EF6"],hideRec:["Hide this whole item","\u9690\u85CF\u6574\u4E2A\u5355\u4F53"],soloThis:["View this building alone","\u5355\u72EC\u67E5\u770B\u8FD9\u4E2A\u5355\u4F53"],soloPart:["View this part alone","\u5355\u72EC\u67E5\u770B\u8FD9\u4E2A\u90E8\u4EF6"],changeColor:["Change color","\u4FEE\u6539\u989C\u8272"],colorAria:["Element color","\u6784\u4EF6\u989C\u8272"],resetColor:["Restore default color","\u6062\u590D\u9ED8\u8BA4\u989C\u8272"],dims:["Dimensions","\u5C3A\u5BF8"],details:["Details","\u8BE6\u60C5"],selClear:["Clear","\u53D6\u6D88\u9009\u62E9"],nSel:["{0} elements selected","\u5DF2\u9009 {0} \u4E2A\u6784\u4EF6"],nSelB:["{0} elements selected \xB7 {1} buildings","\u5DF2\u9009 {0} \u4E2A\u6784\u4EF6 \xB7 {1} \u4E2A\u5355\u4F53"],wholeBld:["{0} \xB7 {1} elements","{0} \xB7 {1} \u4E2A\u6784\u4EF6"],nBld:["{0} items selected \xB7 {1} elements","\u5DF2\u9009 {0} \u4E2A\u5355\u4F53 \xB7 {1} \u4E2A\u6784\u4EF6"],andMore:["and {0} more","\u53E6\u6709 {0} \u4E2A"],extent:["Plan extent {0} m (E\u2013W) \xD7 {1} m (N\u2013S)","\u5E73\u9762\u8303\u56F4 \u4E1C\u897F {0} m \xD7 \u5357\u5317 {1} m"],zeroAt:["\xB10.000 = EL. {0} m","\xB10.000 = \u7EDD\u5BF9\u6807\u9AD8 {0} m"],drawings:["Drawings: {0}","\u56FE\u7EB8\uFF1A{0}"],drawingsN:["Drawings: {0} and others ({1} in total)","\u56FE\u7EB8\uFF1A{0} \u7B49 {1} \u5F20"],grpBld:["Buildings & equipment","\u5355\u4F53"],grpSite:["Site parts","\u603B\u5E73\u90E8\u4EF6"],size:["Size {0} mm","\u5C3A\u5BF8 {0} mm"],elev:["Elevation {0} ~ {1} m","\u6807\u9AD8 {0} ~ {1} m"],elevAbs:["EL. {0} ~ {1} m","\u7EDD\u5BF9\u6807\u9AD8 EL. {0} ~ {1} m"],elevRel:["Above ground here {0} ~ {1} m (ground EL. {2})","\u76F8\u5BF9\u8BE5\u5904\u5730\u9762 {0} ~ {1} m\uFF08\u5730\u9762 EL. {2}\uFF09"],elevOwn:["Drawing level {0} ~ {1} m (\xB10.000 = EL. {2})","\u56FE\u7EB8\u6807\u9AD8 {0} ~ {1} m\uFF08\xB10.000 = EL. {2}\uFF09"],assumed:[", assumed","\uFF0C\u6682\u5B9A"],aboveG:[" (above ground {0})","\uFF08\u8DDD\u5730\u9762 {0}\uFF09"],gndAt:["ground EL. {0} m","\u8BE5\u5904\u5730\u9762 EL. {0} m"],nEl:["{0} elements","{0} \u4E2A\u6784\u4EF6"],rowName:["Row {0}","{0} \u6392"],openings:["Openings: {0}","\u6D1E\u53E3\uFF1A{0}"],clicked:["Clicked opening: {0}","\u70B9\u5230\u7684\u6D1E\u53E3\uFF1A{0}"],layerOf:["Layer: {0}","\u56FE\u5C42\uFF1A{0}"],sources:["Sources","\u4F9D\u636E\u56FE\u7EB8"],d_len:["L","\u957F"],d_wid:["W","\u5BBD"],d_hgt:["H","\u9AD8"],d_thk:["T","\u539A"],d_dia:["\xD8","\u76F4\u5F84"],d_polyT:["thickness {0}","\u539A {0}"],d_polyH:["height {0}","\u9AD8 {0}"],d_plineL:["run {0} \xD7 W {1} \xD7 H {2}","\u603B\u957F {0} \xD7 \u5BBD {1} \xD7 \u9AD8 {2}"],noteCopied:["Image saved","\u56FE\u7247\u5DF2\u4FDD\u5B58"],noteSaveFail:["Image could not be saved","\u65E0\u6CD5\u4FDD\u5B58\u56FE\u7247"],axisX:["X","X"],axisY:["Y","Y"],axisZ:["Z","Z"]},co="en",_r=()=>co,mn=()=>co==="zh";function Hh(n){co=n==="zh"?"zh":"en",document.documentElement.lang=co==="zh"?"zh-CN":"en"}function tt(n,...t){let e=PM[n],i=e?e[co==="zh"?1:0]:n;return t.forEach((s,r)=>{i=i.split("{"+r+"}").join(s)}),i}function ap(n=document){for(let t of n.querySelectorAll("[data-i18n]")){let e=tt(t.dataset.i18n);t.textContent!==e&&(t.textContent=e)}for(let t of n.querySelectorAll("[data-i18n-title]"))t.title=tt(t.dataset.i18nTitle);for(let t of n.querySelectorAll("[data-i18n-aria]"))t.setAttribute("aria-label",tt(t.dataset.i18nAria));for(let t of n.querySelectorAll("[data-i18n-ph]"))t.placeholder=tt(t.dataset.i18nPh)}var zh=new Map;function Dt(n,t=0){let e=t;return zh.has(e)||zh.set(e,new Intl.NumberFormat("en-US",{maximumFractionDigits:t,minimumFractionDigits:t})),zh.get(e).format(n)}function pi(n){let t=n/1e3;return Math.abs(t)<5e-4?"\xB10.000":(t>0?"+":"\u2212")+Math.abs(t).toFixed(3)}var LM=[{id:"all",site:"masdar-site-overall",name:["All areas","\u5168\u573A\uFF08\u50A8\u80FD\uFF0B\u5347\u538B\u7AD9\uFF09"]},{id:"bess",site:"bess-site-layout",name:["BESS only","\u53EA\u770B\u50A8\u80FD"]},{id:"pss",site:"pss-site-layout",name:["Substation only","\u53EA\u770B\u5347\u538B\u7AD9"]}],lp="../{site}/",DM=[[/^(localhost|127\.0\.0\.1)$|(^|\.)github\.io$/,lp],[/\.chatgpt\.site$/,"https://{site}.yangjh2019.chatgpt.site/"]];function NM(){let n=window.AREA_LINKS;if(n&&typeof n=="object")return e=>typeof n[e.id]=="string"?n[e.id]:"";let t=location.protocol==="file:"?lp+"index.html":(DM.find(([e])=>e.test(location.hostname))||[])[1];return e=>t?t.replace("{site}",e.site):""}function cp(n,t,e){let i=n.dataset.area,s=NM(),r=LM.filter(l=>l.id===i||s(l)),o=r.length>1;n.hidden=!o,n.closest(".chrome-header-controls").classList.toggle("has-area",o);let a=()=>{n.replaceChildren(...r.map(l=>{let c=document.createElement("option");return c.value=l.id,c.textContent=l.name[t()==="zh"?1:0],c})),n.value=i};return n.onchange=()=>{let l=r.find(d=>d.id===n.value);if(!l||l.id===i)return;let c=s(l),h=c+(c.includes("?")?"&":"?")+`lang=${t()}&theme=${e()?"light":"dark"}`;if(window.self===window.top){location.href=h;return}window.open(h,"_blank"),n.value=i},addEventListener("pageshow",()=>{n.value=i}),a}var ka=(n,t,e=0)=>n[0]<t[2]+e&&t[0]<n[2]+e&&n[1]<t[3]+e&&t[1]<n[3]+e,hp=(n,t,e,i=0)=>t>n[0]-i&&t<n[2]+i&&e>n[1]-i&&e<n[3]+i,za=(n,t,e)=>Math.min(Math.max(n,t),e);function Vh([n,t,e,i],s){let r=0,o=1;for(let[a,l,c,h]of[[n,e-n,s[0],s[2]],[t,i-t,s[1],s[3]]]){if(Math.abs(l)<1e-9){if(a<c||a>h)return!1;continue}let d=(c-a)/l,u=(h-a)/l;if(r=Math.max(r,Math.min(d,u)),o=Math.min(o,Math.max(d,u)),r>o)return!1}return!0}function UM([n,t,e,i],[s,r,o,a]){let l=(e-n)*(a-r)-(o-s)*(i-t);if(Math.abs(l)<1e-9)return!1;let c=((a-r)*(o-n)+(s-o)*(a-t))/l,h=((t-i)*(o-n)+(e-n)*(a-t))/l;return c>0&&c<1&&h>0&&h<1}var up=new Map;function FM(n,t,e){let i=n+"|"+t+"|"+e,s=up.get(i);if(s)return s;s=[];let r=(t+3)/2,o=Math.ceil((e+t/2)/r),a=n/2,l=[0,-a/2,a/2];for(let c of[8,24,44,68,96,128,164])c<=e&&l.push(-a-c,a+c);for(let c=-o;c<=o;c++)for(let h of l){let d=c*r,u=Math.hypot(Math.max(0,Math.abs(h)-a),Math.max(0,Math.abs(d)-t/2));u>e||s.push([h,d,u+Math.hypot(h,d)*.15+(d>0?2:0),u])}return s.sort((c,h)=>c[2]-h[2]),up.set(i,s),s}function dp(n,{W:t,H:e,h:i,ui:s,reach:r,dots:o=[],stay:a=18}){let l=t<700?r:Math.min(r,60),c=[],h=n.filter(_=>_.kind===2),d=n.filter(_=>_.kind!==2);d.sort((_,E)=>(E.sel?1:0)-(_.sel?1:0)||_.rank-E.rank||E.size-_.size);let u=(_,E,A)=>[_-A/2,E-i/2,_+A/2,E+i/2],f=_=>_[0]>=0&&_[2]<=t&&_[1]>=0&&_[3]<=e&&s.every(E=>!ka(_,E,1)),g=(_,E=3)=>c.every(A=>!ka(_,A.r,E)),x=d.filter(_=>_.kind===0).map(_=>[_,_.anchors[0]]),m=h.map(_=>u(_.anchors[0][0],_.anchors[0][1],_.w));for(let _ of d){let E=null;_.anchors.forEach(([A,R,P],M)=>{let b=FM(_.w,i,_.kind===3?40:_.kind?l:r),I=_.prev&&_.prev[2]===P?b.find(S=>Math.abs(_.prev[0]-S[0])<1&&Math.abs(_.prev[1]-S[1])<1):null;for(let S of I?[I,...b]:b){let[C,D,O,F]=S,G=S===I,U=O+M*6-(G?a:0);if(E&&U>=E.c){if(G)continue;break}let Z=A+C,J=R+D,it=u(Z,J,_.w);if(!f(it)||!g(it))continue;let st=F>5?[A,R,za(A,it[0],it[2]),za(R,it[1],it[3])]:null;st&&s.some(yt=>Vh(st,yt))&&(U+=60);for(let[yt,q]of x)yt!==_&&hp(it,q[0],q[1],9)&&(U+=16);for(let yt of m)ka(it,yt)&&(U+=12);for(let yt of o)hp(it,yt[0],yt[1],6)&&(U+=14);for(let yt of c)yt.lead&&Vh(yt.lead,it)&&(U+=70),st&&Vh(st,yt.r)&&(U+=70),st&&yt.lead&&UM(st,yt.lead)&&(U+=45);(!E||U<E.c)&&(E={it:_,c:U,x:Z,y:J,w:_.w,r:it,lead:st,short:!1,stay:[C,D,P]})}}),E&&c.push(E)}h.sort((_,E)=>(E.sel?1:0)-(_.sel?1:0)||E.near-_.near);let p=_=>{let E=[];for(let A of h){let R=_&&!A.sel&&A.sw?A.sw:A.w,[P,M]=A.anchors[0];for(let[b,I]of[[P,M],[za(P,R/2,t-R/2),za(M,i/2,e-i/2)],[P,M+8],[P,M-8]]){if(Math.abs(b-P)>R/2||Math.abs(I-M)>8)continue;let S=u(b,I,R);if(!(!f(S)||!g(S,1)||E.some(C=>ka(S,C.r,1)))){E.push({it:A,x:b,y:I,w:R,r:S,lead:null,short:R!==A.w,stay:null});break}}}return E},v=p(!1);if(v.length===h.length)return[...c,...v];let y=p(!0);return[...c,...y.length>v.length?y:v]}var OM={earthtr:[/^ET(\d{3}TRN\d{3})/,"\u63A5\u5730\u53D8","Earthing Tr.","#1c7ed6"],mtr:[/^(T3\d0)(?!\d)/,"\u4E3B\u53D8","Main Tr.","#e03131"],auxtr:[/^辅助变(\d\d)/,"\u8F85\u52A9\u53D8","Aux. Tr.","#2f9e44"]},BM=[[/^AUX/,"\u8F85\u52A9\u53D8","Aux. Tr.","#2f9e44"],[/^DG-/,"\u67F4\u53D1","Genset","#9c36b5"],[/^TANK-/,"\u6CB9\u7F50","Fuel tank","#8d5524"],[/^PB-/,"\u914D\u7535\u7BB1","LV panel","#0c8599"],[/^OLDB-/,"\u7167\u660E\u7BB1","Lighting panel","#e64980"]],kM=40;function fp(n,t){let e=new Map,i=OM[n.id.replace(/^pss-/,"")],s=n.units.filter(r=>r.uid&&r.els.length);if(s.length){if(!t)return[];for(let r of s)if(t.some(([o])=>o.test(r.uid))){let[,o="",a="",l="#1c7ed6"]=BM.find(([c])=>c.test(r.uid))||[];e.set(r.uid,{key:r.uid,code:r.uid,zh:o,en:a,color:l,els:r.els})}}else if(i)for(let r of n.elements){let o=i[0].exec(r.n);o&&(e.has(o[1])||e.set(o[1],{key:o[1],code:o[1],zh:i[1],en:i[2],color:i[3],els:[]}),e.get(o[1]).els.push(r))}return e.size>1&&e.size<=kM?[...e.values()].sort((r,o)=>r.key.localeCompare(o.key,"en",{numeric:!0})):[]}function pp(n){let t=n.ground;if(t&&t.nx>1&&t.ny>1&&Array.isArray(t.z)&&t.z.length>=t.ny){let e=new Float64Array(t.nx*t.ny);for(let i=0;i<t.ny;i++)for(let s=0;s<t.nx;s++)e[i*t.nx+s]=+t.z[i][s];if(e.every(Number.isFinite))return{...t,f:e}}return console.warn("\u573A\u5730\u6570\u636E\u91CC\u6CA1\u6709\u53EF\u7528\u7684\u5730\u9762\u6807\u9AD8\u7F51\u683C\uFF0C\u6682\u7528 +29.60\uFF08\u5357\uFF09\u2192 +27.50\uFF08\u5317\uFF09\u7684\u659C\u9762"),{x0:0,y0:0,dx:396500,dy:707500,nx:2,ny:2,f:new Float64Array([29.6,29.6,27.5,27.5]),fallback:!0}}function mp(n,t,e){let i=n,s=Math.min(Math.max((t-i.x0)/i.dx,0),i.nx-1),r=Math.min(Math.max((e-i.y0)/i.dy,0),i.ny-1),o=Math.min(Math.floor(s),i.nx-2),a=Math.min(Math.floor(r),i.ny-2),l=s-o,c=r-a,h=a*i.nx+o;return(i.f[h]*(1-l)+i.f[h+1]*l)*(1-c)+(i.f[h+i.nx]*(1-l)+i.f[h+i.nx+1]*l)*c}function gp({FENCE:n,GRID:t,GROUND_OUT:e,DATUM:i,groundMat:s,terrain:r}){let o=r.land||r.corners,a=Math.min(n.x0,...o.map(A=>A[0]))-e,l=Math.max(n.x1,...o.map(A=>A[0]))+e,c=Math.min(n.y0,...o.map(A=>A[1]))-e,h=Math.max(n.y1,...o.map(A=>A[1]))+e,d=t.x0+(t.nx-1)*t.dx,u=t.y0+(t.ny-1)*t.dy,f=(A,R,P,M,b)=>{let I=[A,R];for(let C=0;C<b;C++){let D=P+C*M;D>A+1&&D<R-1&&I.push(D)}I.sort((C,D)=>C-D);let S=[I[0]];for(let C=1;C<I.length;C++){let D=Math.max(1,Math.ceil((I[C]-I[C-1])/1e4));for(let O=1;O<=D;O++)S.push(I[C-1]+(I[C]-I[C-1])*O/D)}return S},g=f(Math.min(a,t.x0),Math.max(l,d),t.x0,t.dx,t.nx),x=f(Math.min(c,t.y0),Math.max(h,u),t.y0,t.dy,t.ny),m=g.length,p=x.length,v=new Float32Array(m*p*3),y=new Uint32Array((m-1)*(p-1)*6),_=0;for(let A of x)for(let R of g)v[_++]=R/1e3,v[_++]=r.baseGround(R,A)-i,v[_++]=-A/1e3;_=0;for(let A=0;A+1<p;A++)for(let R=0;R+1<m;R++){if(r.omitCell(g,x,R,A))continue;let P=A*m+R;y[_++]=P,y[_++]=P+1,y[_++]=P+m+1,y[_++]=P,y[_++]=P+m+1,y[_++]=P+m}let E=new Re;return E.setAttribute("position",new Me(v,3)),E.setIndex(new Me(y,1)),E.computeVertexNormals(),new Jt(E,s)}var Zi=n=>document.querySelector(n),et=n=>document.getElementById(n),Ar=document.documentElement,VM={found:["struct","\u57FA\u7840","#A8A49B","Foundation"],gbeam:["struct","\u5730\u6881","#B3AFA6","Ground beam"],col:["struct","\u67F1","#C9C6BF","Column"],beam:["struct","\u6881","#C4C1BA","Beam"],slab:["struct","\u677F","#CFCCC5","Slab"],rwall:["struct","\u6DF7\u51DD\u571F\u5899","#BDB9B1","Concrete wall"],pit:["struct","\u5939\u5C42/\u5751","#A5A196","Pit / basement"],stair:["struct","\u697C\u68AF","#C8C4BC","Stair"],ped:["struct","\u8BBE\u5907\u57FA\u7840","#B9B5AC","Plinth / base"],blind:["struct","\u57AB\u5C42","#9F9A90","Blinding"],wall:["arch","\u5916\u5899","#E6D9BF","External wall"],iwall:["arch","\u5185\u5899","#EDE6D8","Internal wall"],parapet:["arch","\u5973\u513F\u5899","#E6D9BF","Parapet"],coping:["arch","\u538B\u9876","#DCD6CB","Coping"],canopy:["arch","\u96E8\u7BF7","#D7D3CB","Canopy"],roof:["arch","\u5C4B\u9762","#CFC9BE","Roof"],ramp:["arch","\u5761\u9053\u53F0\u9636","#BDB6A9","Ramp / steps"],rail:["arch","\u680F\u6746","#8E959C","Railing"],cladding:["arch","\u91D1\u5C5E\u677F","#DADDDF","Metal cladding"],frame:["arch","\u95E8\u7A97\u6846","#7E858C","Frame"],glass:["arch","\u73BB\u7483","#4F6F86","Glazing"],door:["arch","\u95E8","#6C747C","Door"],louver:["arch","\u767E\u53F6","#8B9298","Louvre"],rollup:["arch","\u5377\u5E18\u95E8","#A9AFB4","Roller shutter"],equip:["equip","\u8BBE\u5907","#8F9AA3","Equipment"],trench:["trench","\u7535\u7F06\u6C9F","#B8B4AB","Cable trench"],road:["road","\u9053\u8DEF","#3D4044","Road"],kerb:["road","\u8DEF\u7F18\u77F3","#D3D1CC","Kerb"],marking:["road","\u6807\u7EBF","#F2F2F2","Road marking"],paving:["road","\u94FA\u88C5","#B9A68C","Paving"],parking:["road","\u505C\u8F66\u4F4D","#5A5E63","Parking bay"],yard:["yard","\u573A\u5730","#C9BFAE","Yard"],gravel:["yard","\u788E\u77F3","#AFA79A","Gravel"],pebble:["yard","\u9E45\u5375\u77F3","#B4AA9A","Pebbles (washed gravel)"],green:["yard","\u7EFF\u5316","#7E9A62","Landscaping"],fence:["fence","\u56F4\u680F\u7F51","#9AA3A9","Fence mesh"],post:["fence","\u56F4\u680F\u67F1","#7D858C","Fence post"],gate:["fence","\u5927\u95E8","#6F7A84","Gate"],bwall:["fence","\u56F4\u5899","#D8CDB6","Boundary wall"],light:["light","\u8DEF\u706F","#B7BEC4","Street light"],lamp:["light","\u706F\u5177","#FFF4C8","Luminaire"],rod:["rod","\u907F\u96F7\u9488","#9EA6AD","Lightning rod"],drain:["drain","\u6392\u6C34\u6DF7\u51DD\u571F","#A8ABA4","Drainage"],ffc:["fire","\u6D88\u9632\u571F\u5EFA","#B7A298","Fire-fighting civil"],hyd:["fire","\u6D88\u9632\u7BA1/\u6D88\u706B\u6813/\u6C34\u70AE","#C23B2E","Fire pipe / hydrant / monitor"],sign:["fire","\u6807\u5FD7/\u8F66\u6321","#E2B23C","Sign / wheel stop"],tsign:["road","\u4EA4\u901A\u6807\u5FD7\u3001\u8F66\u6321","#C9CED2","Traffic sign / wheel stop"]},ln={...VM,...rt.categories},GM=["found","gbeam","col","beam","slab","rwall","pit","stair","ped","blind","wall","iwall","parapet","coping","canopy","roof","ramp","rail","cladding","frame","glass","door","louver","rollup","equip","trench","tcover","road","kerb","marking","parking","tsign","paving","yard","fill","gravel","pebble","green","fence","post","gate","bwall","light","lamp","cam","rod","cont","tank","drain","ffc","hyd","sign"],WM=["found","gbeam","col","beam","slab","rwall","pit","stair","ped","blind","wall","iwall","parapet","coping","canopy","roof","ramp","rail","cladding","frame","glass","door","louver","rollup","equip","trench","tcover","drain","ffc","hyd","sign","road","kerb","marking","parking","tsign","paving","yard","gravel","pebble","green","fence","post","gate","bwall","light","lamp","rod"],xp=(rt.terrainGrid?GM:WM).filter(n=>ln[n]),Er=n=>mn()?ln[n][1]:ln[n][3],XM={arch:["arch","Architecture (walls, openings)","\u5EFA\u7B51\u5916\u89C2\uFF08\u5899\u3001\u95E8\u7A97\uFF09","#e6d9bf"],equip:["equip","Equipment (indicative)","\u8BBE\u5907\uFF08\u793A\u610F\uFF09","#8f9aa3"],trench:["trench","Cable trenches","\u7535\u7F06\u6C9F","#b8b4ab"],road:["road","Roads & kerbs","\u9053\u8DEF","#6b7179"],drain:["drain","Drainage","\u6392\u6C34","#8fa79c"],fire:["fire","Fire-fighting","\u6D88\u9632\u8BBE\u65BD","#c23b2e"],fence:["fence","Fence & gates","\u56F4\u5899/\u5927\u95E8","#9aa3a9"],rod:["rod","Lightning rods","\u907F\u96F7\u9488","#c0c8cf"]},qM=["arch","equip","trench","tcover","road","drain","fire","light","fence","rod","yard"],wo=qM.map(n=>rt.layers[n]||XM[n]).filter(([n])=>{var t;return!rt.hideEmptyDrainage||n!=="drain"||(((t=window.SITE)==null?void 0:t.parts)||[]).concat(window.BUILDINGS||[]).some(e=>(e.items||[]).some(i=>{var s;return((s=ln[i.c])==null?void 0:s[0])===n}))}),ou=n=>n==="struct"?tt("concrete"):(wo.find(t=>t[0]===n)||[n,n,n])[mn()?2:1],YM=["frame","glass","door","louver","rollup"],Su=n=>/[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/.test(n||"");function Ce(n){if(mn())return n.name||n.id;let t=(n.isSite?rt.partNames[n.id]:rt.buildingNames[n.id])||n.nameEn;return t&&!Su(t)?t:n.id}function $p(n){if(!n)return"";let t=n.search(/[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/),e=(t<0?n:n.slice(0,t)).trim();return e=e.replace(/[\s(·,:;\-–~=]+$/,"").trim(),(e.match(/\(/g)||[]).length>(e.match(/\)/g)||[]).length&&(e=e.replace(/\s*\([^)]*$/,"").trim()),e}var Rr=n=>mn()?n.uid:n.uidEn||(Su(n.uid)?"":n.uid);function go(n){let t=rt.equipmentRows&&Rr(n)?Rr(n)+" \xB7 ":"";if(mn())return t+(n.n||Er(n.cat));if(n.nEn)return t+n.nEn;let e=$p(n.n);return t+(e?Er(n.cat)+" \xB7 "+e:Er(n.cat))}function au(n){let t=n.dims;if(!t)return"";let e=tt("d_len"),i=tt("d_wid"),s=tt("d_hgt");return t.k==="box"?`${Dt(t.a)} \xD7 ${Dt(t.b)} \xD7 ${Dt(t.h)}`:t.k==="bar"?`${e} ${Dt(t.L)} \xD7 ${i} ${Dt(t.w)} \xD7 ${s} ${Dt(t.h)}`:t.k==="wall"?`${e} ${Dt(t.L)} \xD7 ${tt("d_thk")} ${Dt(t.t)} \xD7 ${s} ${Dt(t.h)}`:rt.elevationDetails&&t.k==="slab"?`${e} ${Dt(t.L)} \xD7 ${i} ${Dt(t.w)} \xD7 ${tt("d_thk")} ${Dt(t.h)}`:t.k==="poly"?tt(rt.elevationDetails&&t.tall?"d_polyH":"d_polyT",Dt(t.h)):t.k==="cyl"?`${tt("d_dia")} ${Dt(t.d)}${rt.elevationDetails&&t.dt?" \u2192 "+Dt(t.dt):""} \xD7 ${s} ${Dt(t.h)}`:t.k==="pline"?tt("d_plineL",Dt(t.L),Dt(t.w),Dt(t.h)):""}function ZM(n,t,e){let i=l=>{let c=0,h=0,d=0,u=0;return l.forEach((f,g)=>{let x=l[(g+1)%l.length],m=Math.hypot(x[0]-f[0],x[1]-f[1]);c+=f[0]*x[1]-x[0]*f[1],h+=m,m>d&&(d=m,u=g)}),{a:Math.abs(c)/2,l:h,m:d,k:u}},s=i(n),r=(t||[]).map(i);if(!r.length&&s.m>0){let l=n[s.k],c=n[(s.k+1)%n.length],h=(c[0]-l[0])/s.m,d=(c[1]-l[1])/s.m,u=1/0,f=-1/0,g=1/0,x=-1/0;for(let y of n){let _=y[0]*h+y[1]*d,E=y[1]*h-y[0]*d;u=Math.min(u,_),f=Math.max(f,_),g=Math.min(g,E),x=Math.max(x,E)}let m=f-u,p=x-g,v=s.a/(m*p||1);if(v>.97||m>p*4&&v>.9)return e>p?{k:"wall",L:m,t:p,h:e}:{k:"slab",L:Math.max(m,p),w:Math.min(m,p),h:e}}let o=r.reduce((l,c)=>l-c.a,s.a),a=r.reduce((l,c)=>l+c.l,s.l);return{k:"poly",h:e,tall:e>2*o/(a||1)}}function $M(n,t){let e=n.map(a=>a[0]),i=n.map(a=>a[1]),s=Math.max(...e)-Math.min(...e),r=Math.max(...i)-Math.min(...i),o=kh(n,e);return n.length===4&&o>0&&r-o<s?o>t?{k:"wall",L:s,t,h:o}:{k:"slab",L:Math.max(s,t),w:Math.min(s,t),h:o}:{k:"box",a:s,b:t,h:r}}var on=n=>(n<0?"\u2212":"+")+Math.abs(n).toFixed(2);function JM(n){if(!n.z)return[];let t=n.base+n.z[0]/1e3,e=n.base+n.z[1]/1e3,i=r=>pi(Math.round((r-n.gnd)*1e3)),s=[tt("elevAbs",on(t),on(e)),tt("elevRel",i(t),i(e),on(n.gnd))];return n.rec.drape||s.push(tt("elevOwn",pi(n.z[0]),pi(n.z[1]),on(n.rec.z0Abs)+(n.rec.levelAssumed?tt("assumed"):""))),s}var yp={door:["Door","\u95E8"],window:["Window","\u7A97"],louver:["Louvre","\u767E\u53F6"]};function KM(n){let t=yp[n.kind]||yp.window,e=mn()?n.note||t[1]:t[0];return`${n.type?n.type+" ":""}${e} ${Dt(n.w)} \xD7 ${Dt(n.h)} mm`}var Ja=new URLSearchParams(location.search);Hh(Ja.get("lang")==="zh"?"zh":"en");var Jp;try{Jp=localStorage.getItem("rebar-viewer-theme")}catch{}Ar.dataset.theme=Ja.get("theme")==="light"||!Ja.has("theme")&&Jp==="light"?"light":"dark";var Ye=()=>Ar.dataset.theme==="light",Kp=matchMedia("(pointer: coarse)").matches,te=et("view"),Ka=et("overlay"),Mr=Ka.getContext("2d"),_p=Zi(".model-viewport"),ws=Zi(".scene"),ye=new Ma({canvas:te,antialias:!0,alpha:!0,stencil:rt.terrainGrid});ye.setPixelRatio(Math.min(devicePixelRatio||1,Kp?1.5:2));ye.outputColorSpace=je;ye.toneMapping=Sh;ye.toneMappingExposure=1;ye.shadowMap.enabled=!Kp;ye.shadowMap.type=bh;ye.localClippingEnabled=!0;ye.setClearColor(0,0);var ll=document.createElement("div");ll.className="labels";Ka.after(ll);var Gn=new dr,jM=new ur(ye);Gn.environment=jM.fromScene(new Na,.04).texture;Gn.environmentIntensity=.45;var Zt=new Ue(38,1,.3,8e3),Mn=new hr(-1,1,1,-1,.1,8e3),be=Zt;Gn.add(new Ea(14937590,12033914,1.1));var Oe=new Ra(16774112,2.6),Ha=new N(-160,260,140).normalize();Oe.castShadow=!0;Oe.shadow.mapSize.set(4096,4096);Oe.shadow.bias=-4e-4;rt.adaptiveShadows?(Oe.shadow.normalBias=.05,ye.shadowMap.autoUpdate=!1):(Oe.position.set(-160,260,140),Oe.shadow.normalBias=.03,Object.assign(Oe.shadow.camera,{left:-230,right:230,top:160,bottom:-160,near:10,far:900}));var cl=()=>{rt.adaptiveShadows&&(ye.shadowMap.needsUpdate=!0)};Gn.add(Oe,Oe.target);function QM(n){let t=n.getCenter(new N),e=[];for(let c of[n.min.x,n.max.x])for(let h of[n.min.y,n.max.y])for(let d of[n.min.z,n.max.z])e.push(new N(c,h,d).sub(t));let i=new N().crossVectors(new N(0,1,0),Ha).normalize(),s=new N().crossVectors(Ha,i).normalize(),r=1,o=1,a=1;for(let c of e)r=Math.max(r,Math.abs(c.dot(i))),o=Math.max(o,Math.abs(c.dot(s))),a=Math.max(a,Math.abs(c.dot(Ha)));Oe.target.position.copy(t),Oe.position.copy(t).addScaledVector(Ha,a+60),Object.assign(Oe.shadow.camera,{left:-r-2,right:r+2,top:o+2,bottom:-o-2,near:10,far:2*a+120}),Oe.shadow.camera.updateProjectionMatrix(),Oe.target.updateMatrixWorld(),Oe.updateMatrixWorld();let l=2*Math.max(r,o)/4096;Oe.shadow.normalBias=l*1.3,Oe.shadow.bias=-l*.9/(2*a+110),cl()}var mi=[new N(1,0,0),new N(0,0,-1),new N(0,1,0)],hl=["X","Y","Z"],br=1e7,vs=[new pn(new N(1,0,0),br),new pn(new N(-1,0,0),br)],bt={enabled:!1,axis:2,position:1500,thickness:300,side:"less"},wu=0;function Nr(){if(!bt.enabled)return null;let n=bt.position,t=bt.thickness/2;return{lo:bt.side==="less"?-1/0:bt.side==="more"?n:n-t,hi:bt.side==="more"?1/0:bt.side==="less"?n:n+t}}function Eu(){let n=Nr(),t=bt.axis;n?(n.lo===-1/0?vs[0].set(mi[t],br):vs[0].set(mi[t],-n.lo/1e3),n.hi===1/0?vs[1].set(mi[t],br):vs[1].set(mi[t].clone().negate(),n.hi/1e3)):(vs[0].set(mi[0],br),vs[1].set(mi[0],br)),wu++,cl()}var ja=(n,t)=>mi[t].dot(n)*1e3;function Tr(n){let t=Nr();if(!t)return!0;let e=ja(n,bt.axis);return e>=t.lo-1&&e<=t.hi+1}function Cr(n){let t=Nr();if(!t)return!0;let e=mi[bt.axis],i=e.x+e.y+e.z,s=["x","y","z"][bt.axis===0?0:bt.axis===1?2:1],r=n.min[s]*i*1e3,o=n.max[s]*i*1e3;return r>o&&([r,o]=[o,r]),o>=t.lo-1&&r<=t.hi+1}var jp=new Set,Tn=n=>(n.clippingPlanes=vs,n.clipShadows=!0,jp.add(n),n),vp=n=>Tn(Object.assign(new fi({colorWrite:!1,depthWrite:!1,depthTest:!1,side:Ge}),{stencilWrite:!0,stencilRef:n,stencilWriteMask:n,stencilFunc:ha,stencilZPass:Uf})),Qp=[vp(1),vp(2)],Tu=(n,t)=>Object.assign(n,{stencilWrite:!0,stencilRef:t,stencilFuncMask:t,stencilWriteMask:0,stencilFunc:Of}),ul=Tu(Tn(new fi({color:9074774,side:Ge,depthWrite:!1})),1);ul.stencilFunc=Ff;ul.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 gl_Position.z = gl_Position.w * 0.9999999;`)};var Eo=[],tm=[],Mp=rt.surfaceLift,uo=new Map,Gh={ramp:-2,stair:-1,rwall:1,beam:2,gbeam:3,ped:4,slab:5,roof:6,blind:7},bp={pebble:{size:"0.03",bulge:"2.3",heap:"0.34",round:"0.40, 0.62"},gravel:{size:"0.042",bulge:"1.2",heap:"0.16",round:"0.55, 0.85"}};function tb(n,{size:t,bulge:e,heap:i,round:s}){n.customProgramCacheKey=()=>"stone"+t,n.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
 normal = normalize(normal + (viewMatrix * vec4(pebT, 0.0)).xyz);`)}}function eb(n,t){var r;let e=n+"|"+(t||"");if(uo.has(e))return uo.get(e);let i=new Xt(t||((r=ln[n])==null?void 0:r[2])||"#cccccc"),s;if(n==="glass"?s=new Fe({color:i,roughness:.08,metalness:.65,envMapIntensity:1.6}):n==="fence"?s=new Fe({color:i,roughness:.6,metalness:.4,transparent:!0,opacity:.35,depthWrite:!1,side:Ge}):n==="lamp"?s=new Fe({color:i,emissive:i,emissiveIntensity:.6}):["frame","door","louver","rollup","rail","post","gate","light","rod","cladding"].includes(n)||n==="cam"&&rt.terrainGrid?s=new Fe({color:i,roughness:.45,metalness:.55}):n==="road"?s=new Fe({color:i,roughness:.95,metalness:0}):rt.terrainGrid&&["cont","tank","hyd","sign"].includes(n)?s=new Fe({color:i,roughness:.62,metalness:.12}):n==="equip"?s=new Fe({color:i,roughness:.55,metalness:.3}):s=new Fe({color:i,roughness:.88,metalness:0}),bp[n]&&tb(s,bp[n]),Gh[n]&&(s.polygonOffset=!0,s.polygonOffsetFactor=Gh[n]*.02,s.polygonOffsetUnits=Gh[n]),["road","yard","fill","gravel","green","paving","parking","marking"].includes(n)){s.userData.groundLike=!0;let o=n==="marking"?i.r>.8&&i.b>.7?3:2:n==="parking"?1:0;(!rt.terrainGrid||o)&&(s.polygonOffset=!0,s.polygonOffsetFactor=rt.terrainGrid||o>1?0:o?.5:1,s.polygonOffsetUnits=o?-3*o:1)}return rt.terrainGrid&&Ba.has(n)&&Tu(s,2),n==="fill"&&(s.userData.fill0=i.getHex(),em(s)),s.userData.baseOpacity=s.opacity,s.userData.baseTransparent=s.transparent,s.userData.baseDepthWrite=s.depthWrite,Tn(s),uo.set(e,s),s}function em(n){n.color.set(n.userData.fill0),Ye()||n.color.multiplyScalar(.2)}function nm(){for(let n of uo.values())n.userData.fill0!==void 0&&em(n);for(let[n,t]of lu)n.userData.fill0!==void 0&&im(t)}function im(n){n.color.copy(En.color),n.transparent=ot.under,n.opacity=ot.under?.02:1,n.depthWrite=!ot.under,n.needsUpdate=!0}var lu=new Map,Sp=new Map,wp=new Map;function Ep(n){var e;let t=lu.get(n);return t||(t=n.clone(),t.transparent=!0,t.opacity=Math.min((e=n.userData.baseOpacity)!=null?e:n.opacity,.13),t.depthWrite=!1,n.userData.fill0!==void 0&&im(t),Tn(t),lu.set(n,t)),t}var nb=new Xt("#ffc94d");function ib(n){let t=Sp.get(n);return t||(t=n.clone(),t.color=n.color.clone().lerp(nb,.6),t.emissive=new Xt("#4a3300"),t.emissiveIntensity=1,t.transparent=!1,t.opacity=1,t.depthWrite=!0,t.side=Ge,t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-4,Tn(t),Sp.set(n,t)),t}function Qa(n){let t=wp.get(n);return t||(t=Tn(new Fe({color:new Xt(n),roughness:.7,metalness:.1})),t.userData.baseOpacity=1,wp.set(n,t)),t}var Au=Tn(new ki({color:2830131,transparent:!0,opacity:.38})),sb=Tn(new ki({color:2830131,transparent:!0,opacity:.06,depthWrite:!1})),rb=Tn(new ki({color:2830131,transparent:!0,opacity:.015,depthWrite:!1})),ob=Tn(new ki({color:9063168,transparent:!0,opacity:.95})),Es=window.SITE||(rt.terrainGrid?{}:{origin:rt.origin}),Kn=rt.terrainGrid?{...rt.origin,...Es.origin||{}}:Es.origin,Va=_s.degToRad(rt.terrainGrid?Kn.rotDeg||0:Kn.rotDeg),cn=rt.datum,qp,Bn=(qp=Es.fence)!=null&&qp.x1?Es.fence:rt.fence;function sm(n,t){let e=n-Kn.E0,i=t-Kn.N0,s=e*Math.cos(Va)+i*Math.sin(Va),r=-e*Math.sin(Va)+i*Math.cos(Va);return[s,-r]}var Ru=rt.terrainGrid?pp(Es):null,Yp,Zp,en=(Zp=(Yp=rt).terrainFor)==null?void 0:Zp.call(Yp,{SITE:Es,O:Kn,siteXZ:sm,baseGround:(n,t)=>mp(Ru,n,t)}),_i=en==null?void 0:en.groundAbs,ab=rt.terrainGrid?(()=>{let n=1/0,t=-1/0;for(let e=0;e<=80;e++)for(let i=0;i<=140;i++){let s=_i(Bn.x0+(Bn.x1-Bn.x0)*e/80,Bn.y0+(Bn.y1-Bn.y0)*i/140);n=Math.min(n,s),t=Math.max(t,s)}return[n,t]})():null,hn=[],Vt=[],dl=[],fl=[],cu=[],lb=/井盖(?!板企口)|井.{0,6}盖板(?!企口|台阶)/,cb=/企口|搁盖板|封头盖|井壁|顶板|底板/,hb=n=>ln[n.c]?rt.terrainGrid&&n.c==="yard"&&/土堤/.test(n.n||"")?"fill":rt.terrainGrid&&["drain","trench","pit","ffc","slab"].includes(n.c)&&n.n&&lb.test(n.n)&&!cb.test(n.n)?"tcover":n.c:"slab",ub=new Set(rt.outlined),db=15e3,rm=.06,hu=10,uu=new Map;function du(n){let t=1/0,e=1/0,i=-1/0,s=-1/0,r=(o,a,l=0)=>{t=Math.min(t,o-l),e=Math.min(e,a-l),i=Math.max(i,o+l),s=Math.max(s,a+l)};if(n.k==="box")r(n.x[0],n.y[0]),r(n.x[1],n.y[1]);else if(n.k==="cyl")r(n.x,n.y,n.r);else if(n.k==="poly")for(let o of n.pts)r(o[0],o[1]);else for(let o of n.p||[])r(o[0],o[1],(n.w||n.t||0)/2);return[t,e,i,s]}function fb(n){let t=n.filter(o=>{var a;return o.k==="inst"&&o.of&&((a=o.at)==null?void 0:a.length)}),e=new Map,i=[],s=[],r=o=>{let a=[1/0,1/0,-1/0,-1/0];for(let l of o)a[0]=Math.min(a[0],l[0]),a[1]=Math.min(a[1],l[1]),a[2]=Math.max(a[2],l[2]),a[3]=Math.max(a[3],l[3]);return a};for(let o of t){let a=Array.isArray(o.of)?o.of:[o.of],l=r(a.map(du)),c=o.ids||null,h=null;if(!c){let u=o.at.map(g=>Math.round(g[0])+","+Math.round(g[1])).join(";"),f=s.find(g=>g.sig===u&&l[0]<=g.bb[2]+3e3&&l[2]>=g.bb[0]-3e3&&l[1]<=g.bb[3]+3e3&&l[3]>=g.bb[1]-3e3);f?f.bb=r([f.bb,l]):(f={sig:u,bb:l.slice(),key:"f"+s.length},s.push(f)),h=f.key}let d=o.at.map((u,f)=>{var y;let g=c&&c[f]!=null?String(c[f]):"",x=((y=o.idsEn)==null?void 0:y[f])||"",m=g?"u|"+g:h+"|"+f,p=e.get(m),v=[l[0]+u[0],l[1]+u[1],l[2]+u[0],l[3]+u[1]];if(!p)p={uid:g,uidEn:x,bb:v,row:Tp(g),els:[]},e.set(m,p),i.push(p);else{let _=r([p.bb,v]);_[2]-_[0]>45e3||_[3]-_[1]>45e3?(p={uid:g,uidEn:x,bb:v,row:Tp(g),els:[]},i.push(p)):p.bb=_}return p});o.units=d}return i}function Tp(n){let t=/(?:^|[^A-Za-z0-9])([A-K])(?=[-_ .]?\d|[^A-Za-z0-9]|$)/.exec(n||"");return t?t[1]:""}var om={bess:[[/^BAT-/,"{0} \u53F0\u7535\u6C60\u8231","battery container"],[/^BF-/,"{0} \u5757\u7B4F\u677F","raft"]],pcs:[[/^MVS-/,"{0} \u53F0","unit"]],auxtr:[[/^AUX/,"{0} \u53F0","unit"]],dg:[[/^DG-/,"{0} \u53F0\u67F4\u53D1","genset"],[/^TANK-/,"{0} \u5EA7\u6CB9\u7F50","fuel tank"]],ctrlbox:[[/^PB-/,"{0} \u53F0 0.4 kV \u914D\u7535\u7BB1","0.4 kV panel"],[/^OLDB-/,"{0} \u53F0\u7167\u660E\u63A7\u5236\u7BB1","lighting panel"]],lights:[[/^LP-/,"{0} \u6839\u706F\u6746","lighting pole"]],rods:[[/-LR\d/,"{0} \u6839\u907F\u96F7\u9488","lightning rod"]],cams:[[/^TV/,"{0} \u4E2A\u6444\u50CF\u673A\u4F4D","CCTV position"],[/-TC\d/,"{0} \u5EA7\u70ED\u6210\u50CF\u5854","thermal tower"]],ffcivil:[[/^HYD-/,"{0} \u4E2A\u6D88\u706B\u6813","hydrant"],[/^FM\d/,"{0} \u95E8\u6C34\u70AE","monitor"],[/^(S|PS)\d/,"{0} \u4E2A\u652F\u58A9","plinth"]],drainwell:[[/^(RW|SW|CW|OIL|PRV|SK)-?\d/,"{0} \u5EA7\u4E95","well / manhole"]]};function tl(n,t){return(om[n.id]||[]).map(([e,i,s])=>{let r=t.filter(o=>o.els.length&&e.test(o.uid)).length;return r?mn()?i.replace("{0}",Dt(r)):`${Dt(r)} ${s}${r>1?"s":""}`:""}).filter(Boolean).join(" \xB7 ")}function am(n,t=!1){var I;let e={id:n.id,name:n.name||n.id,nameEn:n.nameEn||"",isSite:t,data:n,group:new Li,elements:[],bbox:new Ee,label:null,cats:new Map,groups:new Map,units:[],order:(I=n.order)!=null?I:99},i=e.group;i.name=n.id;let s={E:Kn.E0,N:Kn.N0,rotDeg:Kn.rotDeg},r=rt.terrainGrid?{...s,...n.anchor||{}}:n.anchor||s,o=rt.terrainGrid&&(n.drape===!0||t&&n.drape!==!1);e.drape=o;let[a,l]=sm(r.E,r.N),c=_s.degToRad(rt.terrainGrid?(r.rotDeg||0)-(Kn.rotDeg||0):r.rotDeg-Kn.rotDeg),h=Math.cos(c),d=Math.sin(c),u=en==null?void 0:en.groundForRecord(n),f=(S,C)=>u(a*1e3+S*h-C*d,-l*1e3+S*d+C*h),g=null;if(rt.terrainGrid&&!o&&(g=typeof r.z0Abs=="number"&&Number.isFinite(r.z0Abs)?r.z0Abs:null,g===null)){let S=[1/0,1/0,-1/0,-1/0];for(let C of n.items||[]){let D=C.k==="inst"?null:du(C);D&&Number.isFinite(D[0])&&(S[0]=Math.min(S[0],D[0]),S[1]=Math.min(S[1],D[1]),S[2]=Math.max(S[2],D[2]),S[3]=Math.max(S[3],D[3]))}g=Math.round((f(Number.isFinite(S[0])?(S[0]+S[2])/2:0,Number.isFinite(S[1])?(S[1]+S[3])/2:0)+.15)*1e3)/1e3,e.levelAssumed=!0,cu.push(n.id+" \u2192 EL. +"+g.toFixed(3))}e.z0Abs=g,i.position.set(a,!rt.terrainGrid||o?0:g-cn,l),i.rotation.y=c;let x=n.types||{},m=n.finish||{},p=new Map,v=(S,C)=>{let D=S+"|"+(C||""),O=p.get(D);return O||(O={cat:S,color:C,b:new Hi(4096)},p.set(D,O)),O.b},y=[],_=(S,C)=>{if(!rt.terrainGrid)return v(S,C);let D=S+"|"+(C||""),O=uu.get(D);return O||(O={cat:S,color:C,b:new Hi},uu.set(D,O)),y.includes(O)||(O.b.reset(),y.push(O)),O.b},E=S=>S&&typeof m[S]=="string"&&m[S][0]==="#"?m[S]:null,A=S=>(S.color?S.color[0]==="#"?S.color:E(S.color):null)||E(S.c)||(["wall","parapet"].includes(S.c)?E("wall"):null)||null,R=(S,C={})=>{var J;y=[];let D=hb(S),O=S.z?S.z[1]-S.z[0]:0,F={cat:D,dims:null,opens:null};if(S.k==="wall"){let it={wall:_(D,A(S))};for(let st of YM)it[st]=!rt.terrainGrid||(J=S.open)!=null&&J.length?_(st,st==="frame"?m.frame:st==="door"?m.door:null):null;return F.dims={k:"wall",L:Math.round(S.L0||Math.hypot(S.p[1][0]-S.p[0][0],S.p[1][1]-S.p[0][1])),t:S.t0||S.t||S.w,h:O},F.opens=(S.open||[]).map(st=>st.type||"?"),np(it,S,x,C),F}let G=_(D,A(S)),U=G.begin(),Z=!t||ub.has(D);if(S.k==="box")Kf(G,S.x[0],S.x[1],S.y[0],S.y[1],S.z[0],S.z[1]),F.dims={k:"box",a:Math.round(S.x[1]-S.x[0]),b:Math.round(S.y[1]-S.y[0]),h:Math.round(O)};else if(S.k==="bar")vn(G,S.p[0],S.p[1],S.w,S.z[0],S.z[1]),F.dims={k:"bar",L:Math.round(S.L0||Math.hypot(S.p[1][0]-S.p[0][0],S.p[1][1]-S.p[0][1])),w:S.w0||S.w,h:O};else if(S.k==="poly")tp(G,S.pts,S.holes,S.z[0],S.z[1],Z),D==="pebble"&&Qf(G,S.pts,S.holes,S.z[1]),F.dims=rt.elevationDetails?ZM(S.pts,S.holes,O):{k:"poly",h:O};else if(S.k==="vpanel")jf(G,S.p[0],S.p[1],S.prof,S.off,S.t,Z,!S.face),F.dims=rt.elevationDetails?$M(S.prof,Math.abs(S.t)):{k:"poly",h:O};else if(S.k==="cyl")ep(G,S.x,S.y,S.r,S.z[0],S.z[1],rt.terrainGrid&&S.rt?12:S.r>1500?40:rt.terrainGrid&&S.r<160?8:16,rt.terrainGrid?Z&&S.r>=200:!t,rt.terrainGrid&&S.rt||S.r),F.dims={k:"cyl",d:S.r*2,dt:S.rt?S.rt*2:0,h:O};else if(S.k==="pline"){let it=0;for(let st=0;st+1<S.p.length;st++)vn(G,S.p[st],S.p[st+1],S.w,S.z[0],S.z[1],0,null,0,!t||D!=="fence"),it+=Math.hypot(S.p[st+1][0]-S.p[st][0],S.p[st+1][1]-S.p[st][1]);F.dims={k:"pline",L:Math.round(it),w:S.w,h:O}}return G.end(U,C),F};if(rt.terrainGrid){i.updateMatrixWorld(!0);let S=new Ee,C=new N,D=(U,Z,J,it,st,yt,q,K)=>{let dt={id:Vt.length,rec:e,cat:U.cat,layer:ln[U.cat][0],n:Z.n||"",nEn:Z.nEn||"",uid:(K==null?void 0:K.uid)||"",uidEn:(K==null?void 0:K.uidEn)||"",unit:K||null,z:Z.z,base:yt,gnd:q,dims:U.dims,opens:U.opens,parts:[],eparts:[],box:new Ee,hidden:!1,color:null,colorMeshes:null};Vt.push(dt),e.elements.push(dt),K&&K.els.push(dt);for(let{cat:ht,color:Rt,b:Nt}of y)v(ht,Rt).append(Nt,J,it,st,dt.id);return S.isEmpty()||dt.box.copy(S).translate(C.set(J,it,st)).applyMatrix4(i.matrixWorld),dt},O=()=>{S.makeEmpty();for(let{b:U}of y)U.expandBox(S)};e.units=fb(n.items||[]);let F=new Oa;for(let U of n.items||[]){if(U.k==="inst"){if(!U.units)continue;for(let yt of Array.isArray(U.of)?U.of:[U.of]){let q={...yt,c:yt.c||U.c,n:yt.n||U.n,nEn:yt.nEn||(yt.n?"":U.nEn),color:yt.color||U.color},K=R(q);O(),U.at.forEach(([dt,ht,Rt=0],Nt)=>{var z;let Ft=U.units[Nt],he=(z=Ft.g)!=null?z:Ft.g=f((Ft.bb[0]+Ft.bb[2])/2,(Ft.bb[1]+Ft.bb[3])/2),$t=(o?he:g)+Rt/1e3,_e=D(K,q,dt/1e3,o?$t-cn:Rt/1e3,-ht/1e3,$t,he,Ft);F.add(q,K.cat,_e.id,dt,ht,(nn,Kt)=>($t-f(nn,Kt))*1e3)})}continue}let Z=R(U),J=du(U),it=f((J[0]+J[2])/2,(J[1]+J[3])/2);if(o){let yt=Math.max(J[2]-J[0],J[3]-J[1])>hu*1e3,q=(K,dt)=>f(K*1e3,-dt*1e3)-cn;if(yt)for(let K of y){let dt=K.b,ht=dt.refine(hu,K.r||(K.r=new Hi));K.b=ht,K.r=dt}for(let K of y)K.b.lift(q)}O();let st=D(Z,U,0,0,0,o?it:g,it,null);F.add(U,Z.cat,st.id,0,0,o?null:(yt,q)=>(g-f(yt,q))*1e3)}let G=performance.now();pb(e,F.run(),f),lm+=performance.now()-G}else{let S=[];for(let C of n.items||[])if(C.k==="inst")for(let[D,O]of C.at){let F=JSON.parse(JSON.stringify(C.of));F.c=F.c||C.c,F.n=F.n||C.n,F.k==="box"?(F.x=[F.x[0]+D,F.x[1]+D],F.y=[F.y[0]+O,F.y[1]+O]):F.k==="cyl"&&(F.x+=D,F.y+=O),S.push(F)}else S.push(C);for(let C of S){let D=R(C,{eid:Vt.length}),O={id:Vt.length,rec:e,cat:D.cat,layer:ln[D.cat][0],n:C.n||"",nEn:C.nEn||"",z:C.z,dims:D.dims,opens:D.opens,parts:[],eparts:[],box:new Ee,hidden:!1,color:null,colorMeshes:null};Vt.push(O),e.elements.push(O)}}let P=new Map;for(let{cat:S,color:C,b:D}of p.values()){let O=D.toGeometry();if(!O)continue;let F=eb(S,C),G=new Jt(O,F),U=ln[S][0],Z=rt.terrainGrid?D.ranges:D.ranges.map(([J,it,st])=>[J,it,st.eid,st.op||null]);G.userData={kind:"base",rec:e,layer:U,cat:S,baseMat:F,origIndex:O.index.array.slice(),ranges:Z,cur:Z},Mp[S]&&(G.position.y=Mp[S]),G.castShadow=!["yard","fill","gravel","road","marking","parking","paving","green","fence"].includes(S),G.receiveShadow=!0,i.add(G),dl.push(G);for(let J of Z)Vt[J[2]].parts.push({mesh:G,s:J[0],e:J[1],op:J[3]});D.ne&&(P.has(U)||P.set(U,[]),P.get(U).push(D))}for(let[S,C]of P){let D=C.reduce((st,yt)=>st+yt.ne,0),O=new Float32Array(D),F=0,G=[];for(let st of C){let yt=F/3;for(let q of st.eranges)G.push([q[0]+yt,q[1]+yt,rt.terrainGrid?q[2]:q[2].eid]);O.set(st.E.subarray(0,st.ne),F),F+=st.ne,st.E=null}let U=D/3,Z=new Uint32Array(U);for(let st=0;st<U;st++)Z[st]=st;let J=new Re;J.setAttribute("position",new Me(O,3)),J.setIndex(new Me(Z,1)),J.computeBoundingSphere();let it=new no(J,Au);it.userData={kind:"edge",rec:e,layer:S,origIndex:Z.slice(),ranges:G,cur:G},i.add(it),fl.push(it);for(let st of G)Vt[st[2]].eparts.push({line:it,s:st[0],e:st[1]})}Gn.add(i),i.updateMatrixWorld(!0);let M=new Ee,b=new N;for(let S of e.elements){if(!rt.terrainGrid){M.makeEmpty();for(let C of S.parts){let D=C.mesh.geometry.attributes.position.array,O=C.mesh.userData.origIndex,F=1/0,G=-1;for(let U=C.s;U<C.e;U++){let Z=O[U];Z<F&&(F=Z),Z>G&&(G=Z)}C.v0=F,C.v1=G;for(let U=F;U<=G;U++)b.set(D[U*3],D[U*3+1],D[U*3+2]),M.expandByPoint(b)}M.isEmpty()||S.box.copy(M).applyMatrix4(i.matrixWorld)}S.box.isEmpty()||e.bbox.union(S.box),e.cats.has(S.cat)||e.cats.set(S.cat,[]),e.cats.get(S.cat).push(S)}if(rt.equipmentRows){let S=new Map;for(let D of e.units)D.row&&D.els.length&&(S.has(D.row)||S.set(D.row,[]),S.get(D.row).push(D));let C=S.size>1;if(C)for(let D of[...S.keys()].sort()){let O=S.get(D).sort((F,G)=>F.uid.localeCompare(G.uid,"en",{numeric:!0}));e.groups.set("row:"+D,{key:"row:"+D,row:D,units:O,els:O.flatMap(F=>F.els)})}for(let D of xp){let O=(e.cats.get(D)||[]).filter(F=>{var G;return!C||!((G=F.unit)!=null&&G.row)});O.length&&e.groups.set(D,{key:D,cat:D,els:O})}e.rows=C}else for(let S of xp)e.cats.has(S)&&e.groups.set(S,{key:S,cat:S,els:e.cats.get(S)});if(e.subs=t?[]:fp(e,om[e.id]),e.subs.length){let S=[...e.groups];e.groups.clear();for(let C of e.subs){C.rec=e,C.box=new Ee;for(let D of C.els)D.sub=C,C.box.union(D.box);e.groups.set("sub:"+C.key,{key:"sub:"+C.key,sub:C,els:C.els})}for(let[C,D]of S)e.groups.set(C,D)}return hn.push(e),e}var Cu=n=>mn()?n.zh:n.en,Ur=n=>(n.zh?Cu(n)+" ":"")+n.code,lm=0;function pb(n,t,e){if(n.openings=t,!t.length)return;let i=new Map;for(let s of t){let r=Vt[s.id].layer;i.has(r)||i.set(r,[]),i.get(r).push(s)}for(let[s,r]of i){let o=new Hi(256),a=new Hi(256);for(let h of r){let d=o.begin(),u=h.pts.map(f=>new qt(f[0],f[1]));for(let f of Jn.triangulateShape(u,[]))o.tri(...f.map(g=>[h.pts[g][0]/1e3,0,-h.pts[g][1]/1e3]),[0,1,0]);o.end(d,h.id)}o.refine(hu,a),a.lift((h,d)=>e(h*1e3,-d*1e3)-cn);let l=a.ranges,c=a.toGeometry();c&&Qp.forEach((h,d)=>{var g;let u=d?new Re:c;if(d){for(let x in c.attributes)u.setAttribute(x,c.attributes[x]);u.setIndex(c.index.clone()),u.boundingSphere=c.boundingSphere,u.boundingBox=c.boundingBox}let f=new Jt(u,h);if(f.renderOrder=-10,f.position.set(n.group.position.x,d?0:-rm,n.group.position.z),f.rotation.y=n.group.rotation.y,f.userData={kind:"hole",rec:n,layer:s,origIndex:u.index.array.slice(),ranges:l,cur:l},Gn.add(f),Eo.push(f),!d){let x=new Jt(u,ul);x.renderOrder=5,x.position.copy(f.position),x.rotation.copy(f.rotation),x.userData={hole:f},Gn.add(x),tm.push(x)}for(let x of l)((g=Vt[x[2]]).hparts||(g.hparts=[])).includes(f)||Vt[x[2]].hparts.push(f)})}}var cm=12,mb=()=>el()-2,gb=(n,t)=>ml(t)+n.colors.length*cm;function xb(n,t){if(n.sub&&n.sub.zh){let e=document.createElement("small");e.textContent=n.sub.code,n.div.replaceChildren(Cu(n.sub)+" ",e);return}n.div.replaceChildren(...n.colors.map(e=>{let i=document.createElement("i");return i.style.background=e,i}),t)}var An=[];function Sr(n,t,e,i,{els:s,box:r,size:o=0,ids:a=null,short:l="",sub:c=null,colors:h=[]}){let d=document.createElement("div");d.className="blabel",ll.append(d);let u=r.getSize(new N);An.push({div:d,kind:t,rec:n,sub:c,colors:h,ids:a,els:s,box:r,pts:i,live:i,size:o,text:e,short:l,diag:Math.hypot(u.x,u.z),shown:"",visible:!1,stay:null,near:!1,seen:!0})}function yb(n){let t=Lu+"|"+wu;if(n.liveKey===t)return n.live.length>0;let e=Ut.size>0&&ot.focus==="only",i=s=>(e?Ut.has(s.id):Ne(s))&&Cr(s.box);return n.liveKey=t,n.live=Cr(n.box)?n.kind===1?n.pts.filter(s=>(n.rec.subs.length?n.rec.subs:n.rec.units)[s[3]].els.some(i)):n.els.some(i)?n.pts:[]:[],n.live.length>0}function Ap(n){let t=n.subs.map((r,o)=>[(r.box.min.x+r.box.max.x)/2,r.box.max.y+1,(r.box.min.z+r.box.max.z)/2,o,0]),e=t.reduce((r,o)=>r+o[0],0)/t.length,i=t.reduce((r,o)=>r+o[2],0)/t.length,s=r=>Math.hypot(r[0]-e,r[2]-i);n.subs.forEach((r,o)=>{r.pt=t[o]}),Sr(n,1,()=>Ce(n),[...t].sort((r,o)=>s(r)-s(o)),{els:n.elements,box:n.bbox,size:1e4,colors:[...new Set(n.subs.map(r=>r.color))]});for(let r of n.subs)Sr(n,3,()=>Ur(r),[r.pt],{els:r.els,box:r.box,sub:r,size:1}),r.label=An[An.length-1]}function hm(){if(!rt.equipmentRows){for(let t of Ls){if(t.bbox.isEmpty())continue;if(t.subs.length){Ap(t);continue}let e=t.bbox,i=[[(e.min.x+e.max.x)/2,e.max.y+2,(e.min.z+e.max.z)/2,0]],s=(e.max.x-e.min.x)*(e.max.z-e.min.z)*(e.max.y-e.min.y)*(t.cats.has("wall")||t.cats.has("roof")?1:.4);Sr(t,0,()=>Ce(t),i,{els:t.elements,box:e,size:s})}return}for(let t of hn){if(t.isSite||t.bbox.isEmpty())continue;if(t.subs.length){Ap(t);continue}let e=t.bbox,i=t.elements,s=t.units.map((h,d)=>[h,d]).filter(([h])=>h.uid&&h.els.length);if(s.length<=3){Sr(t,0,()=>Ce(t),[[(e.min.x+e.max.x)/2,e.max.y+2,(e.min.z+e.max.z)/2,0]],{els:i,box:e,size:(e.max.x-e.min.x)*(e.max.z-e.min.z)*(e.max.y-e.min.y)*(t.cats.has("wall")||t.cats.has("roof")?1:.4)});continue}let r=new Ee,o=s.map(([h,d])=>{r.makeEmpty();for(let u of h.els)r.union(u.box);return[(r.min.x+r.max.x)/2,r.max.y+1,(r.min.z+r.max.z)/2,d,(r.max.x-r.min.x)*(r.max.z-r.min.z)]}),a=o.reduce((h,d)=>h+d[0],0)/o.length,l=o.reduce((h,d)=>h+d[2],0)/o.length,c=h=>Math.hypot(h[0]-a,h[2]-l);Sr(t,1,()=>Ce(t),o.sort((h,d)=>c(h)-c(d)),{els:i,box:e,size:o.reduce((h,d)=>h+d[4],0)})}let n=hn.filter(t=>t.rows).sort((t,e)=>e.units.length-t.units.length)[0];if(n)for(let t of n.groups.values()){if(!t.row)continue;let e=new Ee;for(let s of t.els)e.union(s.box);let i=e.max.x-e.min.x>=e.max.z-e.min.z;Sr(n,2,()=>tt("rowName",t.row),[[i?e.min.x-4:(e.min.x+e.max.x)/2,e.max.y+1,i?(e.min.z+e.max.z)/2:e.max.z+4,0]],{els:t.els,box:e,ids:()=>t.els.filter(Ne).map(s=>s.id),short:String(t.row)})}}var pl=matchMedia("(max-width: 767px)"),Iu=()=>pl.matches?20:23,el=()=>pl.matches?11:12,Rp=new Map,ml=n=>{let t=el()+n,e=Rp.get(t);return e||(Mr.save(),Mr.font=`600 ${el()}px "Microsoft YaHei","PingFang SC",system-ui,sans-serif`,Rp.set(t,e=Math.ceil(Mr.measureText(n).width)+(pl.matches?12:16)),Mr.restore()),e},um=[...document.querySelectorAll(".toolbar,#measureResult,.view-instructions,.status b,#scaleLabel,#selectionCount,#framePanel,.nav-back,.chrome-note")];function _b(n,t){let e=te.getBoundingClientRect(),i=o=>o.checkVisibility?o.checkVisibility({checkVisibilityCSS:!0}):o.offsetParent!==null,s=um.filter(i).map(o=>o.getBoundingClientRect()).filter(o=>o.width>1&&o.height>1).map(o=>[o.left-e.left,o.top-e.top,o.right-e.left,o.bottom-e.top]);if(!rt.compass)return[...s,bo(n,t)];let r=Wu(n,t);return[...s,bo(n,t),...r[0]<4?[]:[r]]}var Cp=new le,dm=new ps,Ir=(n,t,e)=>Math.min(Math.max(n,t),e);function vb(n,t,e,i,s,r){let[o,a,l]=n.live[0],c=t(o,a,l);if(c&&c[0]>=0&&c[0]<=e&&c[1]>=0&&c[1]<=i)return[[c[0],c[1],0]];if(!dm.intersectsBox(n.box))return[];let h=Pr(n.box).map(m=>t(m.x,m.y,m.z)),d=c;if(!d||h.includes(null)){let m=n.box.getSize(new N),p=[];for(let v=0;v<=8;v++)for(let y=0;y<=2;y++)for(let _=0;_<=8;_++){let E=t(n.box.min.x+m.x*v/8,n.box.min.y+m.y*y/2,n.box.min.z+m.z*_/8);E&&E[0]>=0&&E[0]<=e&&E[1]>=0&&E[1]<=i&&p.push(E)}if(p.length<4)return[];h.splice(0,8,...p),d=[p.reduce((v,y)=>v+y[0],0)/p.length,p.reduce((v,y)=>v+y[1],0)/p.length]}let u=h.map(m=>m[0]),f=h.map(m=>m[1]),g=[Math.max(0,Math.min(...u)),Math.max(0,Math.min(...f)),Math.min(e,Math.max(...u)),Math.min(i,Math.max(...f))];if(g[2]-g[0]<30||g[3]-g[1]<14)return[];let x=(m,p,v,y,_)=>Math.max(p,y)<=Math.min(v,_)?Ir(m,Math.max(p,y),Math.min(v,_)):Ir(m,p,v);return[[x(d[0],g[0],g[2],s/2+2,e-s/2-2),x(d[1],g[1],g[3],r/2+2,i-r/2-2),0]]}function Mb(n,t,e,i){var r;let s=[];for(let o of n.live){let a=t(o[0],o[1],o[2]);if(!(!a||a[0]<20||a[0]>e-20||a[1]<12||a[1]>i-12)&&!(((r=n.stay)==null?void 0:r[2])!==o[3]&&s.some(l=>Math.hypot(l[0]-a[0],l[1]-a[1])<60))&&(s.push([a[0],a[1],o[3]]),s.length>9))break}return s}var nl=[],Ip=[],Pp=0,Ts=[],As=null,xo=null,yo={far:200,here:90,dots:600,slack:1.12},Sn={far:!0,span:0,split:new Set},Pu=()=>Mi()*Math.sqrt(Se()*fe()),Wa=(n,t,e)=>n?t<e*yo.slack:t<e,bb=n=>n.kind===3?Ir(1.7*n.diag,14,32):n.kind===2?38:n.kind===1?n.rec.subs.length?32:60:Ir(1.2*n.diag,45,90),Gi=new Oi,Wh=new Ee,Lp=new N,Ga=new N,Dp=null;function Np(n,t,e,i){Dp||(Dp=Ls.filter(r=>r.cats.has("roof")||r.cats.has("wall")&&r.cats.has("slab"))),Gi.origin.set(t,e,i),lt.mode==="iso"?Ga.copy(Zt.position):Ga.copy(Gi.origin).addScaledVector(Ds().back,3e3);let s=Ga.distanceTo(Gi.origin);return Gi.direction.copy(Ga).sub(Gi.origin).normalize(),Dp.some(r=>r!==n&&zn(r)&&!Wh.copy(r.bbox).expandByScalar(-.6).isEmpty()&&!Wh.containsPoint(Gi.origin)&&Gi.intersectBox(Wh,Lp)&&Lp.distanceTo(Gi.origin)<s)}function Sb(n,t,e){let i=Sn.split.has(n.id),s=n.subs.map(l=>t(l.pt[0],l.pt[1],l.pt[2])).filter(Boolean);if(s.length<2)return Sn.split.add(n.id),!0;let r=Math.max(...n.subs.map(l=>ml(Ur(l))))+6,o=s.map(l=>Math.min(...s.map(c=>c===l?1/0:Math.max(Math.abs(l[0]-c[0])/r,Math.abs(l[1]-c[1])/(e+6))))).sort((l,c)=>l-c),a=o[o.length>>1]*(i?yo.slack:1);return Sn.split[a>=1?"add":"delete"](n.id),a>=1}function wb(n,t){let e=ot.labels==="auto",i=Pu();Sn.span=i,Sn.far=!Wa(!Sn.far,i,yo.far);let s=new Map,r=be===Zt?Zt.position.distanceTo(lt.target)*2.2+60:1/0,o=Zt.position;for(let a of An){if(!a.want){a.ok=!1;continue}a.rec.subs.length&&!s.has(a.rec)&&s.set(a.rec,(!Sn.far||!e||a.sel||ot.solo)&&Sb(a.rec,n,t));let l=s.get(a.rec);if(a.near=Wa(a.near,i,bb(a)),a.kind===1&&l||a.kind===3&&!l){a.ok=!!a.sub&&an===a.sub;continue}if(!e||a.sel&&(!a.sub||a.sub===an)){a.ok=!0;continue}if(a.near){a.ok=!1;continue}let[c,h,d]=a.pts[0];a.ok=Sn.far||Math.hypot(c-o.x,h-o.y,d-o.z)<=r&&(a.kind===1||a.kind===2||!Np(a.rec,c,h,d))}if(Ts=[],ot.labels!=="off"){Sn.dots=Wa(Sn.dots,i,yo.dots);for(let a of hn)for(let l of a.subs){let c=l===an||a===As||!ot.solo&&Ut.has(l.els[0].id);if(!zn(a)||e&&!c&&(l.label.near||!Sn.dots)||!l.els.some(d=>Ne(d)&&Cr(d.box))||Np(a,l.pt[0],l.pt[1],l.pt[2]))continue;let h=n(l.pt[0],l.pt[1],l.pt[2]);h&&h[0]>4&&h[0]<Se()-4&&h[1]>4&&h[1]<fe()-4&&Ts.push([h[0],h[1],l])}}}function Eb(){let n=Se(),t=fe(),e=Iu(),i=[],s=Cp.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse).elements,r=be.matrixWorldInverse.elements;dm.setFromProjectionMatrix(Cp);let o=(c,h,d)=>{let u=s[3]*c+s[7]*h+s[11]*d+s[15];return u<=1e-6?null:[((s[0]*c+s[4]*h+s[8]*d+s[12])/u+1)/2*n,(1-(s[1]*c+s[5]*h+s[9]*d+s[13])/u)/2*t]};wb(o,e);for(let c of An){if(!c.ok||!yb(c))continue;let h=c.text(),d=gb(c,h),u;if(c.kind===1)u=Mb(c,o,n,t);else if(c.kind===0)u=vb(c,o,n,t,d,e);else if(c.kind===3){let m=o(...c.live[0]);u=m&&m[0]>0&&m[0]<n&&m[1]>0&&m[1]<t?[[m[0],m[1]-e/2-9,0]]:[]}else{let m=o(...c.live[0]);u=m?[[m[0],m[1],0]]:[]}if(!u.length)continue;let[f,g,x]=c.live[0];i.push({l:c,text:h,kind:c.kind,rank:c.kind===1&&c.rec.subs.length?0:c.kind,sel:c.sel,size:c.size,near:Math.round(r[2]*f+r[6]*g+r[10]*x+r[14]),w:d,sw:c.short?ml(c.short):0,anchors:u,prev:c.stay})}nl=[];let a=s.some((c,h)=>c!==Ip[h]);Ip=[...s],a&&(clearTimeout(Pp),Pp=setTimeout(gn,200));let l=new Map(i.length?dp(i,{W:n,H:t,h:e,ui:_b(n,t),dots:Ts,reach:pl.matches?110:150,stay:a?150:18}).map(c=>[c.it.l,c]):[]);for(let c of An){let h=l.get(c);if(c.visible!==!!h&&c.div.classList.toggle("is-on",c.visible=!!h),!h)continue;let d=h.short?c.short:h.it.text;c.at=[h.x,h.y],c.w=h.w,c.stay=h.stay,h.lead&&nl.push(h.lead),c.shown!==d&&(c.shown=d,xb(c,d));let u=`translate(${Math.round(h.x-h.w/2)}px,${Math.round(h.y-e/2)}px)`;c.css!==u+h.w&&(c.css=u+h.w,c.div.style.width=h.w+"px",c.div.style.transform=u)}}function fm(n){if(!Ts.length)return;n.save();let t=!ot.solo&&Ut.size>0;for(let[e,i,s]of Ts){let r=s===an||s===xo,o=r?7:s.rec===As||Ut.has(s.els[0].id)?6:4.5;n.globalAlpha=t&&!r&&s.rec!==As&&!Ut.has(s.els[0].id)?.35:1,n.beginPath(),n.arc(e,i,o+1.6,0,Math.PI*2),n.fillStyle=Ye()?"#ffffff":"#0b1421",n.fill(),n.beginPath(),n.arc(e,i,o,0,Math.PI*2),n.fillStyle=s.color,n.fill()}n.restore()}var pm=(n,t,e=11)=>{let i=null,s=e;for(let[r,o,a]of Ts){let l=Math.hypot(r-n,o-t);l<s&&(s=l,i=a)}return i};function Tb(){let n=lt.target,t=null,e=40,i=1/0;for(let s of Ls)if(!(!zn(s)||s.bbox.isEmpty()))for(let r of s.subs.length?s.subs:[s]){let o=r.box||r.bbox,a=Math.hypot(Math.max(0,o.min.x-n.x,n.x-o.max.x),Math.max(0,o.min.z-n.z,n.z-o.max.z)),l=(o.max.x-o.min.x)*(o.max.z-o.min.z);(a<e||a===e&&l<i)&&(e=a,t=r,i=l)}return t?tt(e>1?"whereNear":"whereAt",t.box?Ur(t):Ce(t)):""}function mm(n){if(nl.length){n.save(),n.lineCap="round";for(let[t,e,i]of[[3.6,3.6,Ye()?"#ffffffd9":"#0b1421d9"],[1.3,2.3,Ye()?"#3f5870":"#c9d9ea"]]){n.strokeStyle=n.fillStyle=i,n.lineWidth=t;for(let[s,r,o,a]of nl)n.beginPath(),n.moveTo(s,r),n.lineTo(o,a),n.stroke(),n.beginPath(),n.arc(s,r,e,0,Math.PI*2),n.fill()}n.restore()}}var En=rt.terrainGrid?Tn(new Fe({color:14205853,roughness:1,metalness:0,transparent:!1,opacity:1,side:Ge})):Tn(new Fe({color:14205853,roughness:1,metalness:0,transparent:!0,opacity:1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}));rt.terrainGrid&&Tu(En,1);var tn=rt.terrainGrid?gp({FENCE:Bn,GRID:Ru,GROUND_OUT:db,DATUM:cn,groundMat:En,terrain:en}):rt.makeFlatGround(En);en&&(tn.position.y=-rm,tn.receiveShadow=!0,tn.name="ground",en.addGround(tn,En,cn));Gn.add(tn);var Ab=performance.now();for(let n of Es.parts||[])try{am(n,!0)}catch(t){console.warn("site part skipped",n.id,t)}for(let n of window.BUILDINGS||[])try{am(n)}catch(t){console.warn("building skipped",n.id,t)}uu.clear();rt.equipmentRows&&hm();var gm=performance.now()-Ab;cu.length&&console.info("\u8FD9\u4E9B\u5355\u4F53\u6CA1\u6709\u7ED9 \xB10.000 \u7684\u7EDD\u5BF9\u6807\u9AD8\uFF0C\u6309\u4E2D\u5FC3\u5904\u5730\u9762 +0.15 m \u653E\u7F6E\uFF1A"+cu.join("\uFF1B"));var Rs=new Ee;for(let n of hn)Rs.union(n.bbox);var kn=rt.terrainGrid?new Ee(new N(Bn.x0/1e3,-3,-Bn.y1/1e3),new N(Bn.x1/1e3,6,-Bn.y0/1e3)):null;if(en)for(let[n,t]of en.corners)kn.expandByPoint(new N(n/1e3,0,-t/1e3));var Ls=hn.filter(n=>!n.isSite).sort((n,t)=>n.order-t.order),Fr=hn.filter(n=>n.isSite),Rb=[...Ls,...Fr];en&&(()=>{tn.geometry.computeBoundingBox();let n=tn.geometry.boundingBox,t=5,e=12,i=[];for(let h of Fr)for(let{box:d}of h.elements)(d.min.x<n.min.x||d.max.x>n.max.x||d.min.z<n.min.z||d.max.z>n.max.z)&&i.push([d.min.x-e,d.max.x+e,d.min.z-e,d.max.z+e]);if(!i.length)return;let s=(h,d,u,f)=>{let g=[];for(let x=h;x>u;x-=t)g.unshift(x-t);for(let x=h;x<d-.01;x+=t)g.push(x);for(let x=d;x<=f+t;x+=t)g.push(x);return g},r=s(n.min.x,n.max.x,Math.min(...i.map(h=>h[0])),Math.max(...i.map(h=>h[1]))),o=s(n.min.z,n.max.z,Math.min(...i.map(h=>h[2])),Math.max(...i.map(h=>h[3]))),a=[];for(let h=0;h+1<o.length;h++)for(let d=0;d+1<r.length;d++){let[u,f,g,x]=[r[d],r[d+1],o[h],o[h+1]],m=(u+f)/2,p=(g+x)/2;if(!(m>n.min.x&&m<n.max.x&&p>n.min.z&&p<n.max.z||!i.some(v=>v[0]<f&&v[1]>u&&v[2]<x&&v[3]>g)))for(let[v,y]of[[u,x],[f,x],[f,g],[u,x],[f,g],[u,g]])a.push(v,_i(v*1e3,-y*1e3)-cn,y)}let l=new Re;l.setAttribute("position",new Xe(a,3)),l.computeVertexNormals();let c=new Jt(l,En);c.receiveShadow=!0,c.name="ground-out",tn.add(c)})();var ot={layers:Object.fromEntries(wo.map(([n])=>[n,!0])),soloLayer:null,bldVis:{},solo:null,edges:!0,labels:"auto",under:!1,focus:"dim"},vr=n=>n==="struct"||ot.layers[n]!==!1,zn=n=>ot.bldVis[n.id]!==!1&&(!ot.solo||ot.solo===n.id),Ne=n=>!n.hidden&&n.parts.length>0&&vr(n.layer)&&zn(n.rec),Ut=new Set,an=null,xm=n=>n.elements.filter(Ne).map(t=>t.id),To=n=>ot.solo?[...n]:[...new Set([...n].map(t=>{var e;return(e=Vt[t])==null?void 0:e.rec}).filter(Boolean))].flatMap(xm),Lu=0,Up=!1;function Xa(n){let t=n.userData,e=t.origIndex,i=n.geometry.index,s=i.array,r=0,o=0,a=[];for(let l of t.ranges){l[0]>o&&(s.set(e.subarray(o,l[0]),r),r+=l[0]-o);let c=Vt[l[2]];!c.hidden&&(!c.color||t.kind==="hole")&&(a.push([r,r+l[1]-l[0],l[2],l[3]]),s.set(e.subarray(l[0],l[1]),r),r+=l[1]-l[0]),o=l[1]}e.length>o&&(s.set(e.subarray(o),r),r+=e.length-o),t.cur=a,n.geometry.setDrawRange(0,r),i.needsUpdate=!0}function fu(n,t,e){let i=0;for(let l of e)i+=l[1]-l[0];let s=new Uint32Array(i),r=[],o=0;for(let l of e)s.set(t.subarray(l[0],l[1]),o),r.push([o,o+l[1]-l[0],l[2],l[3]||null]),o+=l[1]-l[0];let a=new Re;for(let l in n.attributes)a.setAttribute(l,n.attributes[l]);return a.setIndex(new Me(s,1)),a.boundingSphere=n.boundingSphere,a.boundingBox=n.boundingBox,{g:a,cur:r}}function ym(n){var e;(e=n.parent)==null||e.remove(n);let t=n.geometry;for(let i of Object.keys(t.attributes))t.deleteAttribute(i);t.dispose()}var il=new Set;function Du(n,t){if(n.colorMeshes&&(n.colorMeshes.forEach(ym),n.colorMeshes=null),n.color=t||null,t){il.add(n),n.colorMeshes=[];for(let e of n.parts){let{g:i,cur:s}=fu(e.mesh.geometry,e.mesh.userData.origIndex,[[e.s,e.e,n.id,e.op]]),r=new Jt(i,Qa(t));r.userData={kind:"color",rec:n.rec,cur:s,el:n},r.position.copy(e.mesh.position),r.castShadow=e.mesh.castShadow,r.receiveShadow=!0,e.mesh.parent.add(r),n.colorMeshes.push(r)}}else il.delete(n);for(let e of n.parts)Xa(e.mesh)}function Nu(n,t){n.hidden=t;for(let e of n.parts)Xa(e.mesh);for(let e of n.eparts)Xa(e.line);for(let e of n.hparts||[])Xa(e)}var qa=[];function Cb(){if(qa.splice(0).forEach(ym),!Ut.size)return;let n=ot.focus==="only",t=Ut;if(!n&&!ot.solo)return;let e=new Map;for(let s of t){let r=Vt[s];for(let o of r.parts){let a=o.mesh.id+"|"+(r.color||""),l=e.get(a);l||(l={mesh:o.mesh,color:r.color,ranges:[]},e.set(a,l)),l.ranges.push([o.s,o.e,s,o.op])}}for(let{mesh:s,color:r,ranges:o}of e.values()){o.sort((d,u)=>d[0]-u[0]);let{g:a,cur:l}=fu(s.geometry,s.userData.origIndex,o),c=r?Qa(r):s.userData.baseMat,h=new Jt(a,n?c:ib(c));h.position.copy(s.position),h.userData={kind:"overlay",cur:l,rec:s.userData.rec},h.castShadow=s.castShadow,h.receiveShadow=!0,s.parent.add(h),qa.push(h)}if(!ot.edges&&n)return;let i=new Map;for(let s of t)for(let r of Vt[s].eparts){let o=i.get(r.line);o||(o=[],i.set(r.line,o)),o.push([r.s,r.e,s])}for(let[s,r]of i){r.sort((c,h)=>c[0]-h[0]);let{g:o,cur:a}=fu(s.geometry,s.userData.origIndex,r),l=new no(o,n?Au:ob);l.userData={kind:"overlayEdge",cur:a},s.parent.add(l),qa.push(l)}}function _m(){for(let l of[...Ut])Ne(Vt[l])||Ut.delete(l);if(an&&!an.els.some(l=>Ut.has(l.id))&&(an=null),!ot.solo)for(let l of To(Ut))Ut.add(l);let n=Ut.size>0,t=n&&ot.focus==="only",e=n&&!ot.solo,i=e&&!t,s=new Set(e?[...Ut].map(l=>Vt[l].rec):[]),r=i?s:new Set,o=n;for(let l of dl){let c=l.userData;l.visible=!t&&vr(c.layer)&&zn(c.rec),l.material=o&&!r.has(c.rec)?Ep(c.baseMat):c.baseMat}for(let l of Eo)l.visible=vr(l.userData.layer)&&zn(l.userData.rec)&&(!e||s.has(l.userData.rec)||l.material!==Qp[0]);for(let l of fl)l.visible=!t&&ot.edges&&vr(l.userData.layer)&&zn(l.userData.rec),l.material=o&&!r.has(l.userData.rec)?i?rb:sb:Au;for(let l of il)for(let c of l.colorMeshes)c.visible=!t&&Ne(l),c.material=o&&!Ut.has(l.id)?Ep(Qa(l.color)):Qa(l.color);for(let l of An)l.want=ot.labels!=="off"&&zn(l.rec)&&(l.kind!==2||vr("equip"));cl(),tn.visible=vr("yard")&&!ot.solo;let a=ot.under;if(a!==Up){Up=a;for(let l of uo.values())l.userData.groundLike&&(l.transparent=a||l.userData.baseTransparent,l.opacity=a?l.userData.fill0!==void 0?.02:.28:l.userData.baseOpacity,l.depthWrite=a?!1:l.userData.baseDepthWrite,l.needsUpdate=!0);rt.terrainGrid&&(En.transparent=a),En.opacity=a?.22:1,En.depthWrite=!a,En.needsUpdate=!0,nm()}for(let l of tm)l.visible=l.userData.hole.visible&&tn.visible&&!a&&!bt.enabled;Lu++}function $e({tree:n=!0}={}){_m(),Cb(),Pm(),n&&tS(),Cm(),gn()}var _o=new N(0,1,0),gl=1,Uu=new N(.55,.62,.75).normalize(),Fp={top:{dir:[0,-1,0],up:[0,0,-1]},bottom:{dir:[0,1,0],up:[0,0,-1]},front:{dir:[0,0,-1],up:[0,1,0]},back:{dir:[0,0,1],up:[0,1,0]},left:{dir:[1,0,0],up:[0,1,0]},right:{dir:[-1,0,0],up:[0,1,0]}},lt={mode:"iso",target:new N,halfH:120},Se=()=>te.clientWidth||1,fe=()=>te.clientHeight||1;function xl(n){let t=Fp[n]||Fp.top,e=new N(...t.dir),i=new N(...t.up);return{dir:e,up:i,right:new N().crossVectors(e,i).normalize()}}function Cs(){tn.userData.skirt&&(tn.userData.skirt.visible=lt.mode==="iso");let n=Se(),t=fe();if(lt.mode==="iso"){be=Zt,Zt.aspect=n/t,Zt.up.copy(_o),Zt.lookAt(lt.target);let e=Zt.position.distanceTo(lt.target);Zt.near=Math.max(Math.min(.05,e*.2),e/rt.nearDivisor,Rs.isEmpty()?0:Math.min(Rs.distanceToPoint(Zt.position)*.6,(Zt.position.y+.06)*.8)),Zt.far=rt.terrainGrid?Math.max(1500,e*3+1200):Math.max(4e3,e*6),Zt.updateProjectionMatrix(),Zt.updateMatrixWorld()}else{be=Mn;let{dir:e,up:i}=xl(lt.mode),s=n/t;Mn.left=-lt.halfH*s,Mn.right=lt.halfH*s,Mn.top=lt.halfH,Mn.bottom=-lt.halfH,Mn.up.copy(i),Mn.position.copy(lt.target).addScaledVector(e,-3e3),Mn.lookAt(lt.target),Mn.near=.1,Mn.far=8e3,Mn.updateProjectionMatrix(),Mn.updateMatrixWorld()}}function Ds(n=be){n.updateMatrixWorld();let t=n.matrixWorld.elements;return{right:new N(t[0],t[1],t[2]),up:new N(t[4],t[5],t[6]),back:new N(t[8],t[9],t[10])}}function Mi(){return lt.mode==="iso"?2*Zt.position.distanceTo(lt.target)*Math.tan(_s.degToRad(Zt.fov/2))/fe():2*lt.halfH/fe()}function Ao(){return{mode:lt.mode,pos:Zt.position.clone(),target:lt.target.clone(),halfH:lt.halfH}}function Qn(n){let t=n.mode!==lt.mode;lt.mode=n.mode,Zt.position.copy(n.pos),lt.target.copy(n.target),lt.halfH=n.halfH,Cs(),t&&(yl(),Ki()),gn()}var fo=0,Ib=n=>1-(1-n)**3,Pb=n=>n*n*(3-2*n);function Ji(){fo&&(cancelAnimationFrame(fo),fo=0)}function pu(n,t,e=Ib){Ji(),n.mode!==lt.mode&&(lt.mode=n.mode,Cs(),yl(),Ki());let i=Ao();if(!t||matchMedia("(prefers-reduced-motion: reduce)").matches){Qn(n);return}let s=performance.now(),r=o=>{let a=Math.min(1,(o-s)/t),l=e(a);Zt.position.lerpVectors(i.pos,n.pos,l),lt.target.lerpVectors(i.target,n.target,l),lt.halfH=Math.exp(Math.log(i.halfH)+(Math.log(n.halfH)-Math.log(i.halfH))*l),Cs(),vl(),fo=a<1?requestAnimationFrame(r):0};fo=requestAnimationFrame(r)}function qi(){let n=new Ee;if(ot.solo){let t=hn.find(e=>e.id===ot.solo);t&&n.copy(t.bbox)}else{if(rt.terrainGrid&&hn.every(zn)){let t=kn.clone();return t.extra=Lb(),t}for(let t of Ls)zn(t)&&n.union(t.bbox);if(!n.isEmpty())n.min.x-=18,n.max.x+=18,n.min.z-=18,n.max.z+=18;else for(let t of Fr)zn(t)&&n.union(t.bbox)}return n.isEmpty()?rt.terrainGrid?kn.clone():n.set(new N(-150,0,-80),new N(150,20,80)):n}var ho=null;function Lb(){if(ho)return ho;ho=[];for(let n of Fr)for(let t of n.elements){let e=t.box;(e.min.x<kn.min.x-1||e.max.x>kn.max.x+1||e.min.z<kn.min.z-1||e.max.z>kn.max.z+1)&&ho.push(new N(e.min.x,e.max.y,e.min.z),new N(e.max.x,e.max.y,e.min.z),new N(e.min.x,e.max.y,e.max.z),new N(e.max.x,e.max.y,e.max.z))}return ho}function Pr(n){let{min:t,max:e}=n;return[[t.x,t.y,t.z],[e.x,t.y,t.z],[t.x,e.y,t.z],[e.x,e.y,t.z],[t.x,t.y,e.z],[e.x,t.y,e.z],[t.x,e.y,e.z],[e.x,e.y,e.z]].map(i=>new N(...i))}function Wn(){let n=te.getBoundingClientRect(),t=ws.getBoundingClientRect(),e=[Math.max(n.left,t.left)+8,Math.max(n.top,t.top)+8,Math.min(n.right,t.right)-8,Math.min(n.bottom,t.bottom)-8],i=[...document.querySelectorAll("header,.toolbar,.status,aside,#selectionCount,.touch-dock,#framePanel,.chrome-legend,#measureResult,.nav-back")].filter(f=>f.checkVisibility?f.checkVisibility({checkVisibilityCSS:!0}):f.offsetParent!==null).map(f=>{let g=f.getBoundingClientRect();return[g.left-5,g.top-5,g.right+5,g.bottom+5]});for(let f of[bo(Se(),fe()),...rt.compass?[Wu(Se(),fe())]:[]])i.push([f[0]+n.left,f[1]+n.top,f[2]+n.left,f[3]+n.top]);let s=i.map(([f,g,x,m])=>[Math.max(f,e[0]),Math.max(g,e[1]),Math.min(x,e[2]),Math.min(m,e[3])]).filter(([f,g,x,m])=>x-f>1&&m-g>1),r=[...new Set([e[0],e[2],...s.flatMap(f=>[f[0],f[2]])])].sort((f,g)=>f-g),o=[...new Set([e[1],e[3],...s.flatMap(f=>[f[1],f[3]])])].sort((f,g)=>f-g),a=e,l=-1;for(let f=0;f<r.length;f++)for(let g=f+1;g<r.length;g++)for(let x=0;x<o.length;x++)for(let m=x+1;m<o.length;m++){let[p,v,y,_]=[r[f],o[x],r[g],o[m]],E=(y-p)*(_-v);E<=l||s.some(A=>A[0]<y&&A[2]>p&&A[1]<_&&A[3]>v)||(a=[p,v,y,_],l=E)}let[c,h,d,u]=a;return{x:c-n.left,y:h-n.top,width:Math.max(1,d-c),height:Math.max(1,u-h)}}function Or(n,t,e=Wn(),i=.88){let s=n.getCenter(new N),r=t.clone().negate().normalize(),o=new N().crossVectors(r,_o);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize();let a=new N().crossVectors(o,r).normalize(),l=Se(),c=fe(),h=Math.tan(_s.degToRad(Zt.fov/2)),d=h*(e.height*i/c),u=h*(l/c)*(e.width*i/l),f=1;for(let E of Pr(n)){let A=E.clone().sub(s),R=Math.abs(A.dot(o)),P=Math.abs(A.dot(a)),M=A.dot(r);f=Math.max(f,R/u-M,P/d-M)}f=Math.min(Math.max(f,3),3e3);let g=(e.x+e.width/2)/l*2-1,x=-((e.y+e.height/2)/c*2-1),m=s.clone().addScaledVector(o,-g*f*h*(l/c)).addScaledVector(a,-x*f*h),p=t.clone().normalize(),v=m.clone().addScaledVector(p,f),y=new Ue(Zt.fov,l/c,.1,1e4),_=Pr(n).concat(n.extra||[]);for(let E=0;E<4;E++){y.position.copy(v),y.up.copy(_o),y.lookAt(m),y.updateMatrixWorld(),y.updateProjectionMatrix();let A=1/0,R=1/0,P=-1/0,M=-1/0,b=!1;for(let U of _){if(U.clone().applyMatrix4(y.matrixWorldInverse).z>=-.01){b=!0;break}let Z=U.clone().project(y),J=(Z.x+1)/2*l,it=(1-Z.y)/2*c;A=Math.min(A,J),P=Math.max(P,J),R=Math.min(R,it),M=Math.max(M,it)}if(b)break;let I=Math.max((P-A)/(e.width*i),(M-R)/(e.height*i)),S=v.distanceTo(m),C=2*S*h/c,D=e.x+e.width/2-(A+P)/2,O=e.y+e.height/2-(R+M)/2,F=o.clone().multiplyScalar(-D*C).addScaledVector(a,O*C);m.add(F);let G=Math.min(Math.max(S*I,3),3e3);if(v.copy(m).addScaledVector(p,G),Math.abs(I-1)<.01&&Math.hypot(D,O)<1)break}return{mode:"iso",pos:v,target:m,halfH:lt.halfH}}function Fu(n,t,e=Wn(),i=.9){var p;let{right:s,up:r}=xl(t),o=n.getCenter(new N),a=Se(),l=fe(),c=a/l,h=.5,d=.5,u=Pr(n).concat(n.extra||[]);if((p=n.extra)!=null&&p.length){let v=[s,r].map(y=>{let _=u.map(E=>E.dot(y));return(Math.max(..._)+Math.min(..._))/2-o.dot(y)});o.addScaledVector(s,v[0]).addScaledVector(r,v[1])}for(let v of u){let y=v.clone().sub(o);h=Math.max(h,Math.abs(y.dot(s))),d=Math.max(d,Math.abs(y.dot(r)))}let f=Math.min(3e3,Math.max(d/(e.height*i/l),h/(c*e.width*i/a))),g=(e.x+e.width/2)/a*2-1,x=-((e.y+e.height/2)/l*2-1),m=o.clone().addScaledVector(s,-g*f*c).addScaledVector(r,-x*f);return{mode:t,pos:Zt.position.clone(),target:m,halfH:f}}function Ro(n,{keepCut:t=!1}={}){Ji(),n==="iso"&&!t&&bt.enabled&&(bt.enabled=!1,Eu(),wl()),Ns();let e=qi(),i=n==="iso"?Or(e,Uu,Wn(),gl):Fu(e,n,Wn(),.96);lt.mode=n,Qn(i),yl(),Ki(),ke==="views"&&Ze(""),Ou()}function vm(){let n=qi();if(lt.mode==="iso"){let t=Zt.position.clone().sub(lt.target).normalize();Qn(Or(n,t,Wn(),gl))}else Qn(Fu(n,lt.mode,Wn(),.96))}function yl(){for(let n of document.querySelectorAll("[data-view]"))n.setAttribute("aria-pressed",String(n.dataset.view===lt.mode));et("direction").value=lt.mode==="iso"?"iso":lt.mode}function Xi(n,t){let e=Mi(),{right:i,up:s}=Ds(),r=i.multiplyScalar(-n*e).addScaledVector(s,t*e);lt.target.add(r),lt.mode==="iso"&&Zt.position.add(r),Cs(),gn()}function Ss(n,t,e=lt.target){if(lt.mode!=="iso")return;let{right:i}=Ds(Zt),s=new Un().setFromAxisAngle(_o,-n*.008),r=s.clone().multiply(new Un().setFromAxisAngle(i,-t*.008)),a=Zt.position.clone().sub(lt.target).applyQuaternion(r).angleTo(_o),l=ot.under?Math.PI-.05:Math.PI/2-.01;(a<.02||a>l)&&(r=s);let c=e.clone();Zt.position.sub(c).applyQuaternion(r).add(c),lt.target.sub(c).applyQuaternion(r).add(c),Cs(),gn()}var Lr=(n,t)=>new qt(n/Se()*2-1,-(t/fe())*2+1);function Db(n,t){let e=new ys;e.setFromCamera(Lr(n,t),be);let i=Ds().back,s=new pn().setFromNormalAndCoplanarPoint(i,lt.target);return e.ray.intersectPlane(s,new N)||lt.target.clone()}var Op=new ys;function Mm(n,t){Op.setFromCamera(Lr(n,t),be);let{origin:e,direction:i}=Op.ray;if(i.y>-.02)return null;let s=_i(e.x*1e3,-e.z*1e3)-cn;if(e.y<s)return null;let r=new N;s=_i(lt.target.x*1e3,-lt.target.z*1e3)-cn;for(let o=0;o<5;o++)r.copy(e).addScaledVector(i,(s-e.y)/i.y),s=_i(r.x*1e3,-r.z*1e3)-cn;return r.x>kn.min.x-60&&r.x<kn.max.x+60&&r.z>kn.min.z-60&&r.z<kn.max.z+60?r:null}var Bp=.05,mu={t:-1e9,depth:0};function Nb(n,t){let e=new ys;e.setFromCamera(Lr(n,t),be);let{origin:i,direction:s}=e.ray,r=Ds().back.negate();if(performance.now()-mu.t<300)return i.clone().addScaledVector(s,mu.depth/s.dot(r));let o=Mo(n,t),a=null;return tn.visible?rt.terrainGrid?a=Mm(n,t):s.y<-.002&&i.y>-.06&&(a=i.clone().addScaledVector(s,(-.06-i.y)/s.y)):a=null,o&&(!a||ot.under||i.distanceTo(o.point)<=i.distanceTo(a)+.3||(xi.setFromCamera(Lr(n,t),be),xi.intersectObjects(Eo.filter(c=>c.visible),!1).length>0))?o.point.clone():a&&i.distanceTo(a)<2500?a:Db(n,t)}function Is(n,t=Se()/2,e=fe()/2){if(lt.mode==="iso"){let i=Nb(t,e),s=Ds().back.negate(),r=Zt.position.distanceTo(i),o=1/n;n>1?o=Math.min(1,Math.max(o,Bp/r)):r*o>3e3&&(o=Math.max(1,3e3/r)),Zt.position.sub(i).multiplyScalar(o).add(i);let a=Math.max(Bp/2,i.clone().sub(Zt.position).dot(s));lt.target.copy(Zt.position).addScaledVector(s,a),mu={t:performance.now(),depth:a}}else{let{right:i,up:s}=xl(lt.mode),r=Se()/fe(),o=t/Se()*2-1,a=-(e/fe()*2-1),l=lt.target.clone().addScaledVector(i,o*lt.halfH*r).addScaledVector(s,a*lt.halfH);lt.halfH=Math.min(3e3,Math.max(.02,lt.halfH/n)),lt.target.copy(l).addScaledVector(i,-o*lt.halfH*r).addScaledVector(s,-a*lt.halfH)}Cs(),gn()}function bm(n){let t=n.clone().project(be),e=lt.mode!=="iso"||n.clone().applyMatrix4(be.matrixWorldInverse).z<0;return[(t.x+1)/2*Se(),(1-t.y)/2*fe(),e]}var vo=null;function Sm(n=!1){(n||!vo)&&(vo=Ao(),et("navBack").hidden=!1)}function Ou(){vo=null,et("navBack").hidden=!0}function _l(n=Ut){let t=new Ee;for(let e of n)t.union(Vt[e].box);return t}function Bu(n,t=!0,e=.08){if(n.isEmpty())return;let i=Wn();if(i.width<=0||i.height<=0)return;let s=Pr(n).map(bm),r=s.every(P=>P[2]),o=[Math.min(...s.map(P=>P[0])),Math.min(...s.map(P=>P[1]))],a=[Math.max(...s.map(P=>P[0])),Math.max(...s.map(P=>P[1]))],l=[a[0]-o[0],a[1]-o[1]],c=i.width*.04,h=i.height*.04;if(r&&o[0]>=i.x+c&&a[0]<=i.x+i.width-c&&o[1]>=i.y+h&&a[1]<=i.y+i.height-h&&Math.max(l[0],l[1])>=Math.min(i.width,i.height)*e)return;Sm();let d=t?350:0,u=lt.mode==="iso"&&!bt.enabled;if((!u||!r)&&!u){let P=i.x+i.width/2-(o[0]+a[0])/2,M=i.y+i.height/2-(o[1]+a[1])/2,b=Mi(),{right:I,up:S}=Ds(),C=I.multiplyScalar(-P*b).addScaledVector(S,M*b),D=Ao();D.target.add(C),D.mode==="iso"&&D.pos.add(C),pu(D,d);return}let f=Zt.position.clone().sub(lt.target).normalize(),g=Or(n,f,i),x=Zt.position.distanceTo(lt.target),m=g.pos.distanceTo(g.target),p=6/(2*Math.tan(_s.degToRad(Zt.fov/2))),v=x/Math.max(m,p),y=r&&l[0]<=i.width*.98&&l[1]<=i.height*.98,_=v>=.7&&v<=1.4&&y?x:Math.max(m,p),E=g,A=_/m,R=n.getCenter(new N);E.target.sub(R).multiplyScalar(A).add(R),E.pos.copy(E.target).addScaledVector(f,_),pu(E,d)}Bu.mark="/*jump-b2*/";function wm(){if(!Ut.size)return;let n=_l();if(n.isEmpty())return;Sm(),lt.mode!=="iso"&&Ns();let t=n.getSize(new N),e=t.x>=t.z?new N(.45,.62,.85):new N(.85,.62,.45),i=Or(n,e.normalize(),Wn(),.8),s=6/(2*Math.tan(_s.degToRad(Zt.fov/2))),r=i.pos.distanceTo(i.target);if(r<s){let o=n.getCenter(new N);i.target.sub(o).multiplyScalar(s/r).add(o),i.pos.copy(i.target).addScaledVector(e,s)}pu(i,600,Pb)}var xi=new ys;function kp(n,t){let e=0,i=n.length-1;for(;e<=i;){let s=e+i>>1,r=n[s];if(t<r[0])i=s-1;else if(t>=r[1])e=s+1;else return r}return null}function Ub(n,t){xi.setFromCamera(Lr(n,t),be);let e=Ut.size&&ot.focus==="only",i=[];if(!e)for(let r of dl)r.visible&&i.push(r);for(let r of qa)r.isMesh&&i.push(r);for(let r of il)if(!e)for(let o of r.colorMeshes)o.visible&&i.push(o);let s=xi.intersectObjects(i,!1);for(let r of s){if(!Tr(r.point))continue;let o=kp(r.object.userData.cur,r.faceIndex*3);if(o&&Ne(Vt[o[2]]))return{el:Vt[o[2]],op:o[3],point:r.point}}if(!e&&ot.edges){xi.params.Line.threshold=Mi()*5;let r=fl.filter(o=>o.visible);for(let o of xi.intersectObjects(r,!1)){if(!Tr(o.point))continue;let a=kp(o.object.userData.cur,o.index);if(a&&Ne(Vt[a[2]]))return{el:Vt[a[2]],op:null,point:o.point}}}return null}var Fb=new le,zp=new Oi,Xh=new N,qh=new N,Ob=new N,bn=new N,Yh=new Ee;function Mo(n,t){if(!rt.indexedPick)return Ub(n,t);xi.setFromCamera(Lr(n,t),be);let e=xi.ray,i=lt.mode==="iso"?Zt.near:0,s=Ut.size&&ot.focus==="only",r=f=>Ne(f)&&(!s||Ut.has(f.id))&&!f.box.isEmpty(),o=[];for(let f of Vt)if(r(f)){if(f.box.containsPoint(e.origin)){o.push([0,f]);continue}e.intersectBox(f.box,bn)&&o.push([bn.distanceTo(e.origin),f])}o.sort((f,g)=>f[0]-g[0]);let a=null,l=1/0,c=null,h=1/0,d=xi.intersectObjects(Eo.filter(f=>f.visible),!1).length>0;for(let[f,g]of o){if(f>l)break;let x=Ba.has(g.cat);if(!(x&&(d||f>h)))for(let m of g.parts){let p=m.mesh.geometry.attributes.position.array,v=m.mesh.userData.origIndex,y=m.mesh.matrixWorld;zp.copy(e).applyMatrix4(Fb.copy(y).invert());let _=m.mesh.userData.baseMat.side!==Ge;for(let E=m.s;E<m.e;E+=3){if(!zp.intersectTriangle(Xh.fromArray(p,v[E]*3),qh.fromArray(p,v[E+1]*3),Ob.fromArray(p,v[E+2]*3),_,bn))continue;bn.applyMatrix4(y);let A=bn.distanceTo(e.origin);if(A<i||A>=(x?h:l)||!Tr(bn))continue;let R={el:g,op:m.op,point:bn.clone()};x?(h=A,c=R):(l=A,a=R)}}}let u=null;if(tn.visible&&!En.transparent){let f=Mm(n,t);if(f&&Tr(f)&&!d){let g=f.distanceTo(e.origin);u=x=>x.distanceTo(e.origin)>g+.2&&x.y<_i(x.x*1e3,-x.z*1e3)-cn-.07,a&&u(a.point)&&(a=null)}}if(c&&(!a||h<l&&!ot.under))return c;if(a)return a;if(!s&&ot.edges){let f=Mi()*5,g=f*f;l=1/0;for(let x of Vt)if(!(!x.eparts.length||!r(x))&&(Yh.copy(x.box).expandByScalar(f),!(!Yh.containsPoint(e.origin)&&!e.intersectBox(Yh,bn))))for(let m of x.eparts){let p=m.line.geometry.attributes.position.array,v=m.line.matrixWorld;for(let y=m.s;y+1<m.e;y+=2){Xh.fromArray(p,y*3).applyMatrix4(v),qh.fromArray(p,y*3+3).applyMatrix4(v);let _=e.distanceSqToSegment(Xh,qh,null,bn);_<g&&Tr(bn)&&!(u!=null&&u(bn))&&(g=_,a={el:x,op:null,point:bn.clone()})}}}return a}function Zh(n,t,e,i){let s=0,r=1;for(let o=0;o<2;o++){let a=t[o]-n[o];if(!a){if(n[o]<e[o]||n[o]>i[o])return!1;continue}let l=(e[o]-n[o])/a,c=(i[o]-n[o])/a;if(s=Math.max(s,Math.min(l,c)),r=Math.min(r,Math.max(l,c)),s>r)return!1}return!0}function Bb(n,t,e,i){let s=(l,c,h)=>(l[0]-h[0])*(c[1]-h[1])-(c[0]-h[0])*(l[1]-h[1]),r=s(n,t,e),o=s(n,e,i),a=s(n,i,t);return!((r<0||o<0||a<0)&&(r>0||o>0||a>0))}function Em(n,t){if(ot.solo)return $h(n,t,Vt);let e=[],i=[];for(let r of Vt)(r.rec.isSite?e:i).push(r);let s=$h(n,t,i,!0);return To(s.length?s:$h(n,t,e,!0))}function $h(n,t,e,i=!1){let s=[Math.min(n[0],t[0]),Math.min(n[1],t[1])],r=[Math.max(n[0],t[0]),Math.max(n[1],t[1])],o=i||t[0]<n[0],a=new Set,l=Se(),c=fe();be.updateMatrixWorld();let h=new le().multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse),d=new le,u=new oe,f=new N,g=Ut.size&&ot.focus==="only",x=Nr(),m=(E,A,R,P)=>(u.set(E,A,R,1).applyMatrix4(P),u.w<=1e-6?null:[(u.x/u.w+1)/2*l,(1-u.y/u.w)/2*c]),p=E=>E[0]>=s[0]&&E[0]<=r[0]&&E[1]>=s[1]&&E[1]<=r[1],v=[(s[0]+r[0])/2,(s[1]+r[1])/2],y=[],_=E=>{y.push(E.id),i&&a.add(E.rec)};for(let E of e){if(a.has(E.rec)||!Ne(E)||g&&!Ut.has(E.id)||E.box.isEmpty()||x&&!Cr(E.box))continue;let R=Pr(E.box).map(S=>m(S.x,S.y,S.z,h)).filter(Boolean);if(!R.length)continue;let P=[Math.min(...R.map(S=>S[0])),Math.min(...R.map(S=>S[1]))],M=[Math.max(...R.map(S=>S[0])),Math.max(...R.map(S=>S[1]))];if(M[0]<s[0]||P[0]>r[0]||M[1]<s[1]||P[1]>r[1])continue;if(R.length===8&&!x&&P[0]>=s[0]&&M[0]<=r[0]&&P[1]>=s[1]&&M[1]<=r[1]){_(E);continue}let I=!o;t:for(let S of E.parts){d.multiplyMatrices(h,S.mesh.matrixWorld);let C=S.mesh.geometry.attributes.position.array,D=S.mesh.userData.origIndex,O=S.mesh.matrixWorld,F=G=>!x||Tr(f.set(C[G],C[G+1],C[G+2]).applyMatrix4(O));if(o)for(let G=S.s;G<S.e;G+=3){let U=D[G]*3,Z=D[G+1]*3,J=D[G+2]*3;if(x&&!F(U)&&!F(Z)&&!F(J))continue;let it=m(C[U],C[U+1],C[U+2],d),st=m(C[Z],C[Z+1],C[Z+2],d),yt=m(C[J],C[J+1],C[J+2],d);if(!(!it||!st||!yt)&&(Zh(it,st,s,r)||Zh(st,yt,s,r)||Zh(yt,it,s,r)||Bb(v,it,st,yt))){I=!0;break t}}else for(let G=S.s;G<S.e;G++){let U=D[G]*3;if(!F(U))continue;let Z=m(C[U],C[U+1],C[U+2],d);if(!Z||!p(Z)){I=!1;break t}}}I&&_(E)}return y}var gu=null,sl=null;function Hn(n,{jump:t=!1,animate:e=!0}={}){$a=gu,gu=null,an=sl,sl=null,Ut.clear();for(let i of To(n)){let s=Vt[i];s&&Ne(s)&&Ut.add(i)}$e(),t&&Ut.size&&Bu(an?an.box.clone().expandByScalar(4):_l(),e,an?.25:void 0)}function ku(n,t=!0){sl=n,Hn(n.els.filter(Ne).map(e=>e.id),{jump:t})}function xu(n,t){let e=t.ctrlKey||t.metaKey||t.shiftKey?new Set(Ut):new Set;for(let i of To(n))t.shiftKey?e.delete(i):e.add(i);Hn(e)}function Br(){Hn([])}function Ya(n,t={}){Ju(xm(n),t),ke==="layers"&&Ze("")}var Ie=et("measureMode"),Yi=et("measureResult"),Jh={linear:2,aligned:2,angle:3},wn=[],Te=null,vi=null,zu=()=>lt.mode!=="iso";function Ns(){wn=[],Te=null,Yi.textContent="",Vn()}function Ki(){let n=zu();Ie.disabled=!n,et("measureClear").disabled=!n,Ie.title=n?tt("m_enabled"):tt("m_disabled"),n||(Ie.value="",wn=[],Te=null,vi=null,Yi.textContent="");let t=!!Ie.value;ws.dataset.measuring=String(t);let e=et("openMeasure");e.disabled=!n,e.title=n?tt("measureAria"):tt("d_measureOff"),e.setAttribute("aria-pressed",String(t||ke==="measure")),!n&&ke==="measure"&&Ze(""),t&&!Yi.textContent&&(Yi.textContent=Ie.value==="angle"?tt("m_hintAngle"):Ie.value==="linear"?tt("m_hintLinear"):tt("m_hint2")),te.style.cursor=t?"crosshair":""}function Hu(){Ie.value="",vi=null,Ns(),Ki(),Ze("")}function kr(){return xl(lt.mode)}function Vu(n,t){let{right:e,up:i}=kr(),s=Se()/fe(),r=n/Se()*2-1,o=-(t/fe()*2-1),a=lt.target.clone().addScaledVector(e,r*lt.halfH*s).addScaledVector(i,o*lt.halfH);return[a.dot(e),a.dot(i)]}function kb([n,t]){let{right:e,up:i}=kr();if(Math.abs(i.y)<.5){let o=e.clone().multiplyScalar(n).addScaledVector(i,t);return tt("gndAt",on(_i(o.x*1e3,-o.z*1e3)))}let s=t/i.y+cn,r="EL. "+on(s);if(bt.enabled&&bt.axis<2&&Math.abs(bt.axis===0?e.x:e.z)<.01){let o=e.clone().multiplyScalar(n),a=bt.axis===0?bt.position:o.x*1e3,l=bt.axis===1?bt.position:-o.z*1e3;r+=tt("aboveG",pi(Math.round((s-_i(a,l))*1e3)))}return r}function Wi(n,t){let{right:e,up:i}=kr(),s=Se()/fe(),r=n-lt.target.dot(e),o=t-lt.target.dot(i);return[(r/(lt.halfH*s)+1)/2*Se(),(1-o/lt.halfH)/2*fe()]}var bs=null;function zb(){let n=lt.mode+"|"+Lu+"|"+wu+"|"+Ut.size;if(bs&&bs.key===n)return bs;let{right:t,up:e}=kr(),i=Nr(),s=Ut.size&&ot.focus==="only",r=[],o=new N,a=new N;for(let u of Vt){if(!Ne(u)||!u.eparts.length||s&&!Ut.has(u.id)||i&&!Cr(u.box))continue;let f=u.rec.group.matrixWorld;for(let g of u.eparts){let x=g.line.geometry.attributes.position.array;for(let m=g.s;m+1<g.e;m+=2){if(o.fromArray(x,m*3).applyMatrix4(f),a.fromArray(x,m*3+3).applyMatrix4(f),i){let p=ja(o,bt.axis),y=ja(a,bt.axis)-p,_=0,E=1;if(Math.abs(y)<1e-9){if(p<i.lo||p>i.hi)continue}else{let A=(i.lo-p)/y,R=(i.hi-p)/y;if(_=Math.max(0,Math.min(A,R)),E=Math.min(1,Math.max(A,R)),_>E)continue}if(_>0||E<1){let A=o.clone(),R=a.clone();o.lerpVectors(A,R,_),a.lerpVectors(A,R,E)}}r.push(o.dot(t),o.dot(e),a.dot(t),a.dot(e))}}}let l=2,c=new Map,h=[],d=r.length/4;for(let u=0;u<d;u++){let f=r[u*4],g=r[u*4+1],x=r[u*4+2],m=r[u*4+3],p=Math.floor(Math.min(f,x)/l),v=Math.floor(Math.max(f,x)/l),y=Math.floor(Math.min(g,m)/l),_=Math.floor(Math.max(g,m)/l);if((v-p+1)*(_-y+1)>64){h.push(u);continue}for(let E=p;E<=v;E++)for(let A=y;A<=_;A++){let R=E*1e6+A,P=c.get(R);P||(P=[],c.set(R,P)),P.push(u)}}return bs={key:n,segs:new Float32Array(r),grid:c,long:h,cell:l},bs}function Gu(n,t){let e=zb(),[i,s]=Vu(n,t),o=11*Mi(),a=new Set(e.long),l=Math.floor((i-o)/e.cell),c=Math.floor((i+o)/e.cell),h=Math.floor((s-o)/e.cell),d=Math.floor((s+o)/e.cell);for(let p=l;p<=c;p++)for(let v=h;v<=d;v++){let y=e.grid.get(p*1e6+v);if(y)for(let _ of y)a.add(_)}let u=o,f=0,g=0,x=!1,m=e.segs;for(let p of a)for(let v of[0,2]){let y=Math.hypot(m[p*4+v]-i,m[p*4+v+1]-s);y<u&&(u=y,f=m[p*4+v],g=m[p*4+v+1],x=!0)}if(!x)for(let p of a){let v=m[p*4],y=m[p*4+1],_=m[p*4+2]-v,E=m[p*4+3]-y,A=_*_+E*E,R=A?Math.max(0,Math.min(1,((i-v)*_+(s-y)*E)/A)):0,P=v+_*R,M=y+E*R,b=Math.hypot(i-P,s-M);b<u&&(u=b,f=P,g=M,x=!0)}return x?[f,g]:null}var Hp=n=>new Intl.NumberFormat("en-US",{maximumFractionDigits:1}).format(n);function Vp(n){let t=[Math.abs(n.x),Math.abs(n.z),Math.abs(n.y)];return hl[t.indexOf(Math.max(...t))]}function Hb(n,t){let[e,i,s]=t,r=(o,a)=>Math.hypot(a[0]-o[0],a[1]-o[1]);if(n==="aligned")return{value:r(e,i)*1e3,line:[e,i]};if(n==="linear"){let o=Math.abs(i[0]-e[0]),a=Math.abs(i[1]-e[1]),{right:l,up:c}=kr();return o>=a?{value:o*1e3,line:[e,[i[0],e[1]]],ext:[[i[0],e[1]],i],axis:Vp(l)}:{value:a*1e3,line:[e,[e[0],i[1]]],ext:[[e[0],i[1]],i],axis:Vp(c)}}if(n==="angle"){if(r(e,i)<1e-6||r(i,s)<1e-6)return null;let o=Math.atan2(e[1]-i[1],e[0]-i[0]),a=Math.atan2(s[1]-i[1],s[0]-i[0]),l=Math.atan2(Math.sin(a-o),Math.cos(a-o));return{value:Math.abs(l)*180/Math.PI,unit:"\xB0",line:t,center:i,rad:Math.min(r(e,i),r(i,s))*.28,start:o,sweep:l}}return null}function Tm(){if(!Te)return tt("m_bad");let n=Te;return n.unit==="\xB0"?Hp(n.value)+"\xB0":Hp(n.value)+" mm"+(n.axis?" \xB7 \u0394"+n.axis:"")}function yu(n,t){let e=Ie.value;if(!zu()||!Jh[e])return;wn.length===Jh[e]&&(wn=[],Te=null);let i=Gu(n,t)||Vu(n,t);wn.push(i),wn.length===Jh[e]?(Te=Hb(e,wn),Yi.textContent=Tm()+rt.measureHint(Te,yi.value,_r())):Yi.textContent=tt("m_picked",wn.length),Vn()}var Za=new Map,Kh=document.createElement("canvas").getContext("2d");function rl(n){if(!Ye())return n;if(Za.has(n))return Za.get(n);Kh.fillStyle="#425367",Kh.fillStyle=n;let t=Kh.fillStyle,e=/^#[0-9a-f]{6}$/.test(t)?t.slice(1).match(/../g).map(r=>parseInt(r,16)):[66,83,103],i=r=>r.map(o=>o/255).map(o=>o<=.04045?o/12.92:((o+.055)/1.055)**2.4).reduce((o,a,l)=>o+a*[.2126,.7152,.0722][l],0);for(;i(e)>.275;)e=e.map(r=>Math.floor(r*.94));let s="rgb("+e.join(",")+")";return Za.set(n,s),s}function bo(n,t){let i=48*Math.min(n<480?.75:1,n/150,Math.max(.2,(t-34)/120)),s=n-8-i,r=t-31-i;return[s-i,r-i,s+i,r+i]}function Vb(n,t,e){let[i,s,r,o]=bo(t,e),a=(r-i)/96,l=new kt().setFromMatrix4(be.matrixWorldInverse);n.save(),n.translate((i+r)/2,(s+o)/2),n.scale(a,a),n.textAlign="center",n.textBaseline="middle",n.font="700 12px system-ui",n.lineWidth=2;for(let[c,h,d]of[[0,"X","#ffad63"],[1,"Y","#4dd9ed"],[2,"Z","#80e7a8"]]){let u=mi[c].clone().applyMatrix3(l),f=u.x,g=-u.y,x=u.z;n.strokeStyle=n.fillStyle=rl(d),n.beginPath(),Math.hypot(f,g)<.05?(n.arc(0,0,5,0,Math.PI*2),n.stroke(),x>0&&(n.beginPath(),n.arc(0,0,2,0,Math.PI*2),n.fill()),n.fillText(h,0,13)):(n.moveTo(0,0),n.lineTo(f*30,g*30),n.stroke(),n.fillText("+"+h,f*37,g*37))}n.restore()}function Wu(n,t){let[e,,,i]=bo(n,t),s=30*Math.min(1,n/480+.25);return[e-2*s-6,i-2*s-4,e-6,i-4]}function Gb(n,t,e){let[i,s,r,o]=Wu(t,e),a=(r-i)/2,l=a*.68;if(i<4)return;let c=new kt().setFromMatrix4(be.matrixWorldInverse),h=(x,m,p=l)=>{let v=new N(x,0,-m).applyMatrix3(c);return[v.x*p,-v.y*p]};n.save(),n.translate((i+r)/2,(s+o)/2),n.textAlign="center",n.textBaseline="middle",n.font='700 12px "Microsoft YaHei",system-ui';let d=rl("#ff7a6b"),u=rl("#9db9c8"),f=h(0,1),g=Math.hypot(...f)/l;n.strokeStyle=u,n.lineWidth=1.2,n.beginPath();for(let x=0;x<=40;x++){let m=x/40*Math.PI*2,p=h(Math.sin(m),Math.cos(m));x?n.lineTo(...p):n.moveTo(...p)}if(n.stroke(),g>.12){n.fillStyle=d,n.beginPath(),n.moveTo(...f),n.lineTo(...h(.26,0)),n.lineTo(0,0),n.closePath(),n.fill(),n.globalAlpha=.6,n.beginPath(),n.moveTo(...f),n.lineTo(...h(-.26,0)),n.lineTo(0,0),n.closePath(),n.fill(),n.globalAlpha=1,n.strokeStyle=d,n.beginPath(),n.moveTo(0,0),n.lineTo(...h(0,-1)),n.stroke();let x=h(0,1,l+9/Math.max(.45,g));n.fillText(mn()?"\u5317":"N",...x)}else{let x=new N(0,0,-1).applyMatrix3(c).z<0;n.strokeStyle=n.fillStyle=d,n.beginPath(),n.arc(0,0,5,0,Math.PI*2),n.stroke(),n.beginPath(),x?(n.moveTo(-3.5,-3.5),n.lineTo(3.5,3.5),n.moveTo(3.5,-3.5),n.lineTo(-3.5,3.5),n.stroke()):(n.arc(0,0,2,0,Math.PI*2),n.fill()),n.fillText(mn()?"\u5317":"N",0,-13)}n.restore()}function Wb(n,t,e){n.font='600 11px "Microsoft YaHei",system-ui',n.textAlign="left",n.textBaseline="bottom",n.lineWidth=3,n.strokeStyle=Ye()?"rgba(255,255,255,.9)":"rgba(8,16,26,.9)";let i=15,s=wn.map(a=>{let l=Wi(...a);return[l[0]-5,l[1]-5,l[0]+5,l[1]+5]}),r=[],o=(a,l)=>a[0]<l[2]&&l[0]<a[2]&&a[1]<l[3]&&l[1]<a[3];for(let a of wn){let l=kb(a);if(!l)continue;let c=Wi(...a),h=n.measureText(l).width,d=c[0]+8,u=c[0]-8-h,f=[];for(let p=0;p<4;p++)for(let v of[d,u])for(let y of[c[1]-6-p*(i+2),c[1]+6+i+p*(i+2)])f.push([v,y-i,v+h,y]);let g=f.filter(p=>p[0]>=4&&p[2]<=t-4&&p[1]>=2&&p[3]<=e-2),x=g.filter(p=>!r.some(v=>o(p,v))),m=x.find(p=>!s.some(v=>o(p,v)))||x[0]||g[0]||f[0];r.push(m),n.strokeText(l,m[0],m[3]),n.fillText(l,m[0],m[3])}}var Ct=null;function Xu(n=Mr,t=Se(),e=fe(),i=!0){if(i&&(n.save(),n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,n.canvas.width,n.canvas.height),n.restore()),Ie.value&&zu()){if(n.save(),n.strokeStyle=n.fillStyle=rl("#ffe27a"),n.lineWidth=2,Te!=null&&Te.line){let[s,...r]=Te.line.map(o=>Wi(...o));n.beginPath(),n.moveTo(...s);for(let o of r)n.lineTo(...o);n.stroke()}if(Te!=null&&Te.ext){n.save(),n.setLineDash([4,4]),n.lineWidth=1;let[s,r]=Te.ext.map(o=>Wi(...o));n.beginPath(),n.moveTo(...s),n.lineTo(...r),n.stroke(),n.restore()}if(Te!=null&&Te.center){let{center:s,rad:r,start:o,sweep:a}=Te,l=Wi(...s),c=r/Mi();n.beginPath(),n.arc(...l,c,-o,-(o+a),a>0),n.stroke()}if(vi&&(!Be.size||(Ct==null?void 0:Ct.kind)==="touch-measure")){let s=Gu(...vi);if(s){let r=Wi(...s);n.strokeRect(r[0]-5,r[1]-5,10,10)}}for(let s of wn){let r=Wi(...s);n.beginPath(),n.arc(...r,4,0,Math.PI*2),n.fill()}rt.elevationDetails&&Wb(n,t,e),n.restore()}if(i&&(mm(n),fm(n)),(Ct==null?void 0:Ct.kind)==="frame"&&Ct.moved){let s=!ot.solo||Ct.end[0]<Ct.start[0],r=Math.min(Ct.start[0],Ct.end[0]),o=Math.min(Ct.start[1],Ct.end[1]),a=Math.abs(Ct.end[0]-Ct.start[0]),l=Math.abs(Ct.end[1]-Ct.start[1]);n.save(),n.lineWidth=1,n.setLineDash(s?[6,4]:[]),n.strokeStyle=s?"#70e0ae":"#80bfff",n.fillStyle=s?"#3ac98d26":"#589fff26",n.fillRect(r,o,a,l),n.strokeRect(r+.5,o+.5,a,l),n.restore()}Vb(n,t,e),rt.compass&&Gb(n,t,e)}var jh=!1;function Vn(){jh||(jh=!0,requestAnimationFrame(()=>{jh=!1,Xu()}))}function po(){let n=et("sceneLabel"),t=lt.mode==="iso"?tt("st_iso"):lt.mode==="top"?tt("st_top"):tt("v_"+lt.mode),e=Nr(),i=t+(e?tt("st_cut",hl[bt.axis],Dt(bt.position))+(rt.elevationDetails&&bt.axis===2?" (EL. "+on(bt.position/1e3+cn)+")":""):"");if(ot.solo){let h=hn.find(d=>d.id===ot.solo);h&&(i+=" / "+Ce(h))}if(Wa(po.near,Pu(),yo.here)){po.near=!0;let h=Tb();h&&!ot.solo&&(i+=" / "+h)}else po.near=!1;n.textContent!==i&&(n.textContent=i);let s=1/(Mi()*1e3),r=Math.pow(10,Math.floor(Math.log10(80/s))),o=80/(r*s),a=(o>=5?5:o>=2?2:1)*r,l=et("scaleLabel"),c=Dt(a)+" mm";if(l.textContent!==c&&(l.textContent=c),!rt.resizeLabels)l.style.width=Math.round(a*s)+"px";else{let h=Math.round(a*s)+"px";if(l.style.width!==h||l.dataset.t!==c){l.style.width=h,l.dataset.t=c,l.style.right="12px";let d=l.scrollWidth-l.clientWidth;d>0&&(l.style.right=12+d+"px")}}}var Qh=!1,tu=0;function gn(){Qh||(Qh=!0,requestAnimationFrame(()=>{Qh=!1,vl()}))}var ol={calls:0,triangles:0};function vl(){ye.render(Gn,be);let n=ye.info.render;ol={calls:n.calls,triangles:n.triangles},po(),Eb(),Xu(),tu||(tu=setTimeout(()=>{tu=0,Am()},250))}function Am(){let n=tt("stats",ol.calls,Dt(ol.triangles/1e3),Dt(gm)),t=et("stats");t.textContent!==n&&(t.textContent=n)}function qu(){let n=Se(),t=fe(),e=ye.getPixelRatio();ye.setSize(n,t,!1),Ka.width=Math.round(n*e),Ka.height=Math.round(t*e),Mr.setTransform(e,0,0,e,0,0),Cs(),vl()}var Be=new Map,ke="",_u="replace",Ml=n=>{let t=te.getBoundingClientRect();return[n.clientX-t.left,n.clientY-t.top]};function Gp(){if(Be.size!==2)return null;let[n,t]=[...Be.values()];return{x:(n.x+t.x)/2,y:(n.y+t.y)/2,distance:Math.hypot(n.x-t.x,n.y-t.y)}}var Ms=null,vu=()=>Ut.size?_l().getCenter(new N):lt.target.clone();te.addEventListener("pointerdown",n=>{let t=n.pointerType==="touch";if(Be.size>=2||Be.size&&(!t||![...Be.values()].every(s=>s.touch))||!t&&![0,1,2].includes(n.button))return;n.button===1&&n.preventDefault(),te.focus({preventScroll:!0}),ji(),Ji(),te.setPointerCapture(n.pointerId),Be.set(n.pointerId,{x:n.clientX,y:n.clientY,touch:t});let e=Ml(n);(ke==="views"||ke==="layers")&&Ze("");let i=t?ke==="frame"?"frame":Ie.value?"touch-measure":"touch":n.button===1?"pan":n.button===2?"context":Ie.value?"measure":"frame";t&&Ie.value&&(vi=Be.size===1?e:null,Vn()),Ct=Be.size===1?{kind:i,start:e,end:e,moved:!1,canPick:!0}:null,Ms=null,t||(te.dataset.gesture=i==="pan"&&n.shiftKey&&lt.mode==="iso"?"orbit":i)});te.addEventListener("pointermove",n=>{let t=Be.get(n.pointerId),e=Ml(n);if(Ie.value&&(vi=Be.size>1?null:e,Vn()),!t)return;let i=Gp();if(Be.set(n.pointerId,{x:n.clientX,y:n.clientY,touch:t.touch}),i){let o=Gp(),a=te.getBoundingClientRect();Xi(o.x-i.x,o.y-i.y),i.distance>2&&Is(o.distance/i.distance,o.x-a.left,o.y-a.top);return}if(!Ct)return;let s=n.clientX-t.x,r=n.clientY-t.y;if(Ct.end=e,Ct.moved||(Ct.moved=Math.hypot(e[0]-Ct.start[0],e[1]-Ct.start[1])>=4),Ct.kind==="pan"){let o=n.shiftKey&&lt.mode==="iso";te.dataset.gesture=o?"orbit":"pan",o?(Ms||(Ms=vu()),Ss(s,r,Ms)):Xi(s,r)}else Ct.kind==="touch"&&Ct.moved?lt.mode==="iso"?(Ms||(Ms=vu()),Ss(s,r,Ms)):Xi(s,r):Ct.kind==="frame"&&Vn()});function Yu(n,t){if(!Be.delete(n.pointerId))return;let e=Ml(n);if(t&&(Ct!=null&&Ct.canPick)){let s=Ct.moved||Math.hypot(e[0]-Ct.start[0],e[1]-Ct.start[1])>=4,r=n.pointerType==="touch"&&ke==="frame"?{ctrlKey:_u==="add",shiftKey:_u==="remove"}:n;if(Ct.kind==="frame"&&s)xu(Em(Ct.start,e),r);else if(Ct.kind==="touch-measure"&&e[0]>=0&&e[1]>=0&&e[0]<=Se()&&e[1]<=fe())yu(...e);else if(!s){if(Ct.kind==="context"){let o=Mo(...e);o?Yb(n,o.el):(ji(),Br())}else if(Ct.kind==="measure"||Ct.kind==="touch"&&Ie.value)yu(...e);else if(Ct.kind==="frame"||Ct.kind==="touch"){let o=Rm(n.clientX,n.clientY),a=!o&&!r.ctrlKey&&!r.metaKey&&!r.shiftKey?pm(...e,n.pointerType==="touch"?18:11):null,l=(o==null?void 0:o.sub)||a;if(l&&!(r.ctrlKey||r.metaKey||r.shiftKey)){ku(l,!1),Ct=null,Be.clear(),delete te.dataset.gesture,Vn();return}if(o){o.ids?Ju(o.ids(),r):Ya(o.rec,r),Ct=null,Be.clear(),delete te.dataset.gesture,Vn();return}let c=Mo(...e);gu=c&&!(r.ctrlKey||r.metaKey||r.shiftKey)?c.op:null,sl=!ot.solo&&c&&!(r.ctrlKey||r.metaKey||r.shiftKey)&&c.el.sub||null,xu(c?[c.el.id]:[],r)}}}n.pointerType==="touch"&&(vi=null);let i=Be.values().next().value;if(i){let s=te.getBoundingClientRect(),r=[i.x-s.left,i.y-s.top];Ct={kind:"touch",start:r,end:r,moved:!1,canPick:!1}}else Ct=null;delete te.dataset.gesture,Vn()}var $a=null;function Rm(n,t){if(ot.labels==="off")return null;for(let e of An){if(!e.visible)continue;let i=e.div.getBoundingClientRect();if(n>=i.left&&n<=i.right&&t>=i.top&&t<=i.bottom)return e}return null}te.addEventListener("pointerup",n=>Yu(n,!0));te.addEventListener("pointercancel",n=>Yu(n,!1));te.addEventListener("lostpointercapture",n=>Yu(n,!1));var gi=document.createElement("div");gi.className="blabel hover-tip";ll.append(gi);var Mu=0,wr=null;function Zu(){clearTimeout(Mu),wr=null,gi.classList.remove("is-on"),(As||xo)&&(As=xo=null,gn())}function Xb(n,t,e,i){if(Be.size||Ie.value||!jn.hidden)return;let s=Rm(e,i),r=(s==null?void 0:s.sub)||(s?null:pm(n,t)),o=(s==null?void 0:s.rec)||(r==null?void 0:r.rec)||null;if(!o){let d=Mo(n,t);d&&!d.el.rec.isSite&&(o=d.el.rec,r=d.el.sub||null)}(o!==As||r!==xo)&&(As=o,xo=r,gn());let a=o&&An.some(d=>d.visible&&d.rec===o&&(r?d.sub===r:!d.sub));if(!o||a){gi.classList.remove("is-on");return}let l=r?Ur(r):Ce(o),c=ml(l),h=Iu();gi.textContent=l,gi.style.width=c+"px",wr=[n,t],gi.style.transform=`translate(${Math.round(Ir(n+14,2,Se()-c-2))}px,${Math.round(Ir(t-h-8,2,fe()-h-2))}px)`,gi.classList.add("is-on")}te.addEventListener("pointermove",n=>{if(n.pointerType!=="mouse")return;let[t,e]=Ml(n);if(wr&&Math.hypot(t-wr[0],e-wr[1])>8&&(gi.classList.remove("is-on"),wr=null),clearTimeout(Mu),n.buttons){Zu();return}Mu=setTimeout(Xb,110,t,e,n.clientX,n.clientY)});te.addEventListener("wheel",Zu,{passive:!0});te.addEventListener("pointerleave",Zu);te.addEventListener("pointerleave",()=>{vi&&(vi=null,Vn())});te.addEventListener("contextmenu",n=>n.preventDefault());te.addEventListener("mousedown",n=>{n.button===1&&n.preventDefault()});te.addEventListener("auxclick",n=>{n.button===1&&n.preventDefault()});function qb(n){n.preventDefault(),Ji();let t=n.deltaY*(n.deltaMode===1?16:n.deltaMode===2?fe():1),e=te.getBoundingClientRect();Is(Math.exp(-t*.0015),n.clientX-e.left,n.clientY-e.top)}te.addEventListener("wheel",qb,{passive:!1});te.addEventListener("keydown",n=>{if(n.key==="+"||n.key==="=")Is(1.15);else if(n.key==="-"||n.key==="_")Is(.87);else if(n.key==="Home")vm();else if(n.key.startsWith("Arrow"))if(Ji(),lt.mode!=="iso")n.key==="ArrowLeft"&&Xi(-25,0),n.key==="ArrowRight"&&Xi(25,0),n.key==="ArrowUp"&&Xi(0,-25),n.key==="ArrowDown"&&Xi(0,25);else{let t=vu();n.key==="ArrowLeft"&&Ss(-15,0,t),n.key==="ArrowRight"&&Ss(15,0,t),n.key==="ArrowUp"&&Ss(0,15,t),n.key==="ArrowDown"&&Ss(0,-15,t)}else return;n.preventDefault()});document.addEventListener("keydown",n=>{var e;if(n.key!=="Escape")return;let t=n.target;t&&((e=t.matches)!=null&&e.call(t,"input[type=search],input[type=text]"))&&t.value||(n.preventDefault(),jn.hidden?(Ct==null?void 0:Ct.kind)==="frame"?(Ct=null,delete te.dataset.gesture,Vn()):ke?Ze(""):Ie.value?Hu():Br():ji())});var jn=et("barContextMenu"),rn=null;function ji(){jn.hidden=!0,rn=null}function Yb(n,t){var s;Hn([t.id]),rn=t;let e=!ot.solo;et("contextMark").textContent=e?Ce(t.rec):go(t),et("hideBarGroup").textContent=tt(e?"hideRec":"hideEl"),et("soloRec").hidden=!e,et("soloRec").textContent=tt(t.rec.isSite?"soloPart":"soloThis"),et("barColor").parentElement.hidden=et("resetBarColor").hidden=e;let i=(s=t.parts[0])==null?void 0:s.mesh.userData.baseMat;et("barColor").value=t.color||"#"+(i?i.color.getHexString(je):"cccccc"),jn.hidden=!1,jn.style.left=Math.max(8,Math.min(n.clientX,innerWidth-jn.offsetWidth-8))+"px",jn.style.top=Math.max(8,Math.min(n.clientY,innerHeight-jn.offsetHeight-8))+"px"}et("hideBarGroup").onclick=()=>{if(rn&&!ot.solo){let n=rn.rec.id;ot.bldVis[n]=!1,So.add(n),Nm()}else rn&&(Nu(rn,!0),Ut.delete(rn.id));ji(),$e()};et("soloRec").onclick=()=>{let n=rn==null?void 0:rn.rec.id;ji(),n&&$i(n)};et("barColor").oninput=n=>{rn&&(Du(rn,n.target.value),$e())};et("resetBarColor").onclick=()=>{rn&&Du(rn,null),ji(),$e()};document.addEventListener("pointerdown",n=>{!jn.hidden&&!jn.contains(n.target)&&ji()});var So=new Set;function Cm(){let n=Vt.reduce((e,i)=>e+(i.hidden?1:0),0)+So.size,t=et("restoreHidden");t.disabled=!n,t.textContent=n?tt("restoreHiddenN",n):tt("restoreHidden")}et("restoreHidden").onclick=()=>{for(let n of Vt)n.hidden&&Nu(n,!1);for(let n of So)ot.bldVis[n]=!0;So.clear(),Nm(),$e()};et("clearSelection").onclick=Br;et("focusMode").onchange=n=>{ot.focus=n.target.value,$e()};var Zb=/(?:(?:BES|SS0)-)?(?:CS|EL|FF|AR|IC|HV)-(?:GAD|DET|FND)-\d{4}|\bGAD-\d{4}/g;function $b(n){let t=[],e=n.units.length>1?tl(n,n.units):"",i=n.bbox;e&&t.push(e),!rt.elevationDetails&&!n.isSite?t.push(tt("extent",Dt(i.max.x-i.min.x,1),Dt(i.max.z-i.min.z,1)),tt("zeroAt","+29.50")):!n.isSite&&n.units.filter(r=>r.uid).length<=3&&t.push(tt("extent",Dt(i.max.x-i.min.x,1),Dt(i.max.z-i.min.z,1))),rt.elevationDetails&&!n.drape&&n.z0Abs!==null&&t.push(tt("zeroAt",on(n.z0Abs)+(n.levelAssumed?tt("assumed"):"")));let s=[...new Set((n.data.sources||[]).flatMap(r=>r.match(Zb)||[]))];return s.length&&t.push(tt(s.length>3?"drawingsN":"drawings",s.slice(0,3).join(mn()?"\u3001":", "),s.length)),t}function Im(){var e;let n=[...Ut];if(!n.length)return null;if(!ot.solo){let i=[...new Set(n.map(o=>Vt[o].rec))],[s]=i;if(i.length===1)return{title:tt("wholeBld",Ce(s),Dt(n.length)),lines:[...an?[tt("thisUnit",Ur(an))]:[],...$b(s)],rec:s,recs:i,alone:s};let r=i.length>8?[tt("andMore",i.length-7)]:[];return{title:tt("nBld",i.length,Dt(n.length)),lines:[...i.slice(0,r.length?7:8).map(Ce),...r],recs:i}}if(n.length===1){let i=Vt[n[0]],s=go(i)!==Er(i.cat)?[go(i)]:[],r=au(i);if(r&&s.push(tt("size",r)),rt.elevationDetails?s.push(...JM(i)):i.z&&s.push(tt("elev",pi(i.z[0]),pi(i.z[1]))),(e=i.opens)!=null&&e.length){let o={};i.opens.forEach(a=>{o[a]=(o[a]||0)+1}),s.push(tt("openings",Object.entries(o).map(([a,l])=>a+" \xD7"+l).join(", ")))}return $a&&i.cat&&i.parts.some(o=>o.op===$a)&&s.push(tt("clicked",KM($a))),{title:Ce(i.rec)+" \xB7 "+Er(i.cat),lines:s,el:i}}let t=new Set(n.map(i=>Vt[i].rec));if(t.size===1){let i=[...t][0],s=new Set(n.map(o=>Vt[o].unit));if(s.size===1&&[...s][0]){let o=[...s][0],a=Vt[n[0]];return{title:Ce(i)+(Rr(o)?" \xB7 "+Rr(o):"")+" \xB7 "+tt("nEl",Dt(n.length)),lines:[tt("gndAt",on(a.gnd))]}}if(i.rows&&s.size>1&&!s.has(null)){let o=new Set([...s].map(a=>a.row));if(o.size===1&&[...o][0]){let a=[...o][0];return{title:Ce(i)+" \xB7 "+tt("rowName",a)+" \xB7 "+(tl(i,[...s])||tt("nEl",Dt(n.length))),lines:[],row:i.id+tt("rowName",a)}}}if(i.elements.filter(Ne).length===n.length)return{title:tt("wholeBld",Ce(i),Dt(n.length)),lines:[],rec:i}}return{title:t.size>1?tt("nSelB",Dt(n.length),t.size):tt("nSel",Dt(n.length))+" \xB7 "+Ce([...t][0]),lines:[]}}function Jb(n){if(!Su(n))return n;let t=/(?:MPD0003-HDEC-)?(?:(?:BES|SS0)-)?(?:CS|EL|FF|AR|IC|HV)-(?:GAD|DET|FND)-\d{4}|\bGAD-\d{4}/g,e=[...n.matchAll(t)];return e.length?e.map((i,s)=>{var h;if(s&&n[i.index-1]!=="\u3001")return"";let r=n.slice(i.index+i[0].length,(h=e[s+1])==null?void 0:h.index),o=r.match(/^\s*(Rev\.?\s?\d+)/),a=r.match(/20\d\d-\d\d-\d\d/),l=Kb(r),c=[a&&a[0],l].filter(Boolean).join(", ");return i[0]+(o?" "+o[1]:/DWG/.test(r)?" DWG":"")+(c?" ("+c+")":"")}).filter(Boolean).join("; "):rt.elevationDetails&&n.startsWith("\u603B\u5E73\u63A7\u5236\u6570\u636E")?"Site layout control data (coordinates, design ground level)":""}function Kb(n){let t=new Set,e=[];for(let s of n.matchAll(/第\s*(\d+(?:\s*[、，,～~–-]\s*\d+)*)\s*页|\bp\.?\s?(\d+(?:[～~–-]p?\.?\d+)?)/g))for(let r of(s[1]||s[2]).split(/[、，,]/)){let[o,a=o]=r.match(/\d+/g).map(Number);for(let l=o;l<=a&&l<o+200;l++)t.add(l)}let i=[...t].sort((s,r)=>s-r);for(let s=0;s<i.length;s++){let r=i[s];for(;i[s+1]===i[s]+1;)s++;e.push(r===i[s]?r:r+"\u2013"+i[s])}return i.length?(i.length>1?"pp. ":"p. ")+e.join(", "):""}function Pm(){var d;let n=et("selectionCount"),t=et("picked");n.replaceChildren(),n.classList.remove("is-expanded");let e=Im();for(let u of An)u.div.classList.toggle("is-selected",u.sel=!!e&&(u.kind===2?e.row===u.rec.id+u.text():e.recs?e.recs.includes(u.rec):e.rec===u.rec||e.sub&&e.sub.rec===u.rec));let i=tt(ot.solo?"dims":"details"),s=()=>{let u=document.createElement("button");return u.type="button",u.className="selection-alone",u.textContent=tt(e.alone.isSite?"soloPart":"soloThis"),u.onclick=()=>{ke==="layers"&&Ze(""),$i(e.alone.id)},u};if(!e){n.hidden=!0,t.innerHTML="";let u=document.createElement("p");u.className="note",u.textContent=tt("pickedNone"),t.append(u);return}let r=document.createElement("div");r.className="selection-main";let o=document.createElement("span");o.className="selection-summary",o.setAttribute("role","status"),o.textContent=e.title;let a=document.createElement("div");if(a.className="selection-actions",e.lines.length){let u=document.createElement("button");u.type="button",u.className="selection-toggle",u.textContent=i,u.setAttribute("aria-controls","selectionShape"),u.setAttribute("aria-expanded","false"),u.onclick=()=>{let f=n.classList.toggle("is-expanded");u.setAttribute("aria-expanded",String(f)),u.textContent=f?tt("collapse"):i},a.append(u)}let l=document.createElement("button");if(l.type="button",l.className="selection-clear",l.textContent=tt("selClear"),l.onclick=Br,a.append(l),r.append(o,a),n.append(r),e.lines.length){let u=document.createElement("div");u.id="selectionShape",u.className="selection-shape";for(let f of e.lines){let g=document.createElement("small");g.textContent=f,u.append(g)}n.append(u)}e.alone&&n.append(s()),n.hidden=!1,t.innerHTML="";let c=document.createElement("p");c.className="pick-title",c.textContent=e.title,t.append(c);for(let u of e.lines){let f=document.createElement("p");f.className="note",f.textContent=u,t.append(f)}if(e.el){let u=document.createElement("p");u.className="note",u.textContent=tt("layerOf",ou(e.el.layer)),t.append(u)}e.alone&&t.append(s());let h=e.rec;if(h&&((d=h.data.sources)!=null&&d.length)){let u=(mn()?h.data.sources:[...new Set(h.data.sources.map(Jb).filter(Boolean))]).slice(0,6);if(u.length){let f=document.createElement("p");f.className="note",f.textContent=tt("sources")+":";let g=document.createElement("ul");g.className="note";for(let x of u){let m=document.createElement("li");m.textContent=x,g.append(m)}t.append(f,g)}}}function Lm(){let n=et("selectionCount"),t=Zi(".status"),e=Zi(".toolbar"),i=(_p.offsetHeight?_p:ws).getBoundingClientRect(),s=e.getBoundingClientRect(),r=s.height>1?Math.max(i.top,s.bottom):i.top,o=Math.min(i.bottom,t.getBoundingClientRect().top);n.style.setProperty("--popup-bottom",Math.max(8,i.bottom-o+8)+"px"),n.style.setProperty("--popup-room",Math.max(0,o-r-16)+"px")}function jb(){let n=et("layerTypes");n.replaceChildren();for(let[t,,,e]of wo){let i=document.createElement("div");i.className="tree-type",i.dataset.layer=t;let s=document.createElement("label");s.className="tree-eye";let r=document.createElement("input");r.type="checkbox",r.className="tree-visibility",r.id="toggle-"+t,r.checked=ot.layers[t],r.setAttribute("aria-label",tt("showLayer",ou(t)));let o=document.createElement("span");o.className="tree-eye-icon",s.append(r,o);let a=document.createElement("i");a.className="swatch",a.style.background=e;let l=document.createElement("span");l.className="tree-type-name",l.textContent=ou(t);let c=document.createElement("button");c.type="button",c.className="solo",c.id="solo-"+t,c.textContent=tt("solo"),c.setAttribute("aria-pressed",String(ot.soloLayer===t)),r.onchange=()=>{ot.layers[t]=r.checked,ot.soloLayer=null,Dm(),$e()},c.onclick=()=>{bl(h=>h===t,t),ke==="layers"&&Ze("")},i.append(s,a,l,c),n.append(i)}}function Dm(){var n;for(let[t]of wo)(n=et("solo-"+t))==null||n.setAttribute("aria-pressed",String(ot.soloLayer===t))}function bl(n,t=null){ot.soloLayer=t;for(let[e]of wo){ot.layers[e]=n(e);let i=et("toggle-"+e);i&&(i.checked=ot.layers[e])}Dm(),Ut.clear(),$e()}et("layersAll").onclick=()=>bl(()=>!0);et("layersNone").onclick=()=>bl(()=>!1);et("layersInvert").onclick=()=>bl(n=>!ot.layers[n]);var eu=200,Ps=new Map;function Qb(){let n=et("markTree");n.replaceChildren(),Ps.clear();for(let t of Rb){let e=document.createElement("div");e.className="tree-part"+(t.isSite?" is-site":""),e.dataset.treePart=t.id;let i=document.createElement("div");i.className="tree-part-heading";let s=document.createElement("button");s.type="button",s.className="tree-expand",s.textContent="\u25B8",s.setAttribute("aria-expanded","false"),s.dataset.act="part-expand";let r=document.createElement("button");r.type="button",r.className="tree-part-name",r.dataset.act="part-select";let o=document.createElement("label");o.className="tree-eye";let a=document.createElement("input");a.type="checkbox",a.className="tree-visibility",a.checked=ot.bldVis[t.id]!==!1,a.dataset.act="part-vis";let l=document.createElement("span");l.className="tree-eye-icon",o.append(a,l);let c=document.createElement("small");c.className="tree-part-count",i.append(s,r,o,c);let h=document.createElement("div");h.className="tree-part-body",h.hidden=!0,e.append(i,h),n.append(e);let d={rec:t,part:e,head:i,body:h,ex:s,name:r,vis:a,count:c,cats:new Map,built:!1};Ps.set(t.id,d)}Sl()}function Nm(){for(let n of Ps.values())n.vis.checked=ot.bldVis[n.rec.id]!==!1}function Um(n){if(!n.built){n.built=!0;for(let t of n.rec.groups.values()){let e=t.key,i=document.createElement("div");i.className="tree-category",i.dataset.treeLayer=e;let s=document.createElement("div");s.className="tree-category-row tree-category-plain";let r=document.createElement("button");r.type="button",r.className="tree-expand",r.textContent="\u25B8",r.setAttribute("aria-expanded","false"),r.dataset.act="cat-expand";let o=document.createElement("i");o.className="swatch",o.style.background=t.sub?t.sub.color:ln[t.cat||t.els[0].cat][2],t.sub&&(o.classList.add("is-dot"),i.classList.add("is-unit"));let a=document.createElement("button");a.type="button",a.className="tree-category-name",a.dataset.act="cat-select";let l=document.createElement("small");l.className="tree-count",s.append(r,o,a,l);let c=document.createElement("div");c.className="tree-category-marks",c.hidden=!0,i.append(s,c),n.body.append(i),n.cats.set(e,{g:t,wrap:i,row:s,ex:r,name:a,count:l,marks:c,rendered:null})}Sl(n)}}function Sl(n){for(let t of n?[n]:Ps.values()){let e=t.rec;t.name.textContent=Ce(e),t.name.title=tt("selectOnly"),t.ex.setAttribute("aria-label",tt("expand")+" "+Ce(e)),t.ex.title=tt("expand"),t.vis.setAttribute("aria-label",tt("showBuilding",Ce(e)));let i=e.units.length>1?tl(e,e.units):"";t.count.textContent=i?i+" \xB7 "+tt("catCount",Dt(e.elements.length)):tt("partCount",e.cats.size,Dt(e.elements.length));for(let s of t.cats.values()){let r=tt(ot.solo?"expand":"expandOnly");s.name.textContent=Wp(s.g),s.name.title=tt(s.g.sub?"goUnit":ot.solo?"selectOnly":"pickWhole"),s.ex.setAttribute("aria-label",r+" "+Wp(s.g)),s.ex.title=r,s.count.textContent=s.g.row&&tl(e,s.g.units)||tt("catCount",Dt(s.g.els.length)),s.rendered&&mo(t,s,s.rendered.filter)}}}var Wp=n=>n.sub?Ur(n.sub):n.row?tt("rowName",n.row):Er(n.cat),$u=n=>(n.uid+" "+n.uidEn+" "+n.n+" "+n.nEn+" "+$p(n.n)+" "+ln[n.cat][1]+" "+ln[n.cat][3]).toLowerCase().replaceAll("chequer","checker");function mo(n,t,e=""){let i=!!t.g.row,s=o=>$u(o).includes(e),r=i?t.g.units.filter(o=>!e||o.els.some(s)).map(o=>o.els[0]):t.g.els.filter(o=>!e||s(o));t.marks.replaceChildren();for(let o of r.slice(0,eu)){let a=document.createElement("div");a.className="tree-leaf",a.dataset.eid=o.id,i&&(a.dataset.unit="1");let l=document.createElement("label");l.className="nav-check-target";let c=document.createElement("input");c.type="checkbox",c.className="nav-check",c.dataset.act="leaf-check",c.setAttribute("aria-label",i?Rr(o):go(o)),l.append(c);let h=document.createElement("button");h.type="button",h.className="tree-leaf-name",h.dataset.act="leaf-select",ot.solo||(h.title=tt("pickWhole"));let d=document.createElement("b");d.textContent=i?Rr(o):go(o);let u=document.createElement("small");u.textContent=i?tt("catCount",Dt(o.unit.els.length))+" \xB7 "+tt("gndAt",on(o.gnd)):[au(o)?au(o)+" mm":"",o.z?(rt.elevationDetails?"EL. "+on(o.base+o.z[0]/1e3)+" ~ "+on(o.base+o.z[1]/1e3):pi(o.z[0])+" ~ "+pi(o.z[1]))+" m":""].filter(Boolean).join(" \xB7 "),h.append(d,u),a.append(l,h),t.marks.append(a),(i?o.unit.els.every(f=>f.hidden):o.hidden)&&(a.style.opacity=".45")}if(r.length>eu){let o=document.createElement("div");o.className="tree-more",o.textContent=tt("more",Dt(r.length-eu)),t.marks.append(o)}if(!r.length){let o=document.createElement("div");o.className="tree-empty",o.textContent=tt("noMatch"),t.marks.append(o)}t.rendered={filter:e},Fm(t)}function Fm(n){for(let t of n.marks.querySelectorAll(".tree-leaf")){let e=Vt[+t.dataset.eid],i=t.dataset.unit?e.unit.els.some(r=>Ut.has(r.id)):Ut.has(e.id);t.classList.toggle("is-selected",i);let s=t.querySelector(".nav-check");s&&(s.checked=i)}}function tS(){var e;let n=new Map,t=new Map;for(let i of Ut){let s=Vt[i];n.set(s.rec.id,(n.get(s.rec.id)||0)+1);let r=s.rec.id+"|"+(s.rec.rows&&((e=s.unit)!=null&&e.row)?"row:"+s.unit.row:s.cat);if(t.set(r,(t.get(r)||0)+1),s.sub){let o=s.rec.id+"|sub:"+s.sub.key;t.set(o,(t.get(o)||0)+1)}}for(let i of Ps.values()){let s=n.get(i.rec.id)||0,r=s?i.rec.elements.filter(Ne).length:1;i.part.classList.toggle("tree-sel-all",s>0&&s>=r),i.part.classList.toggle("tree-sel-some",s>0&&s<r),i.part.toggleAttribute("data-out-of-scope",!!ot.solo&&ot.solo!==i.rec.id);for(let o of i.cats.values()){let a=t.get(i.rec.id+"|"+o.g.key)||0,l=a?o.g.els.filter(Ne).length:1;o.wrap.classList.toggle("tree-sel-all",a>0&&a>=l),o.wrap.classList.toggle("tree-sel-some",a>0&&a<l),o.rendered&&!o.marks.hidden&&Fm(o)}}}function al(n,t,e){t.hidden=!e,n.setAttribute("aria-expanded",String(e)),n.textContent=e?"\u25BE":"\u25B8"}function Ju(n,t){let e=To(n);if(t.ctrlKey||t.metaKey){let i=new Set(Ut);e.forEach(s=>i.add(s)),Hn(i,{jump:!0})}else if(t.shiftKey){let i=new Set(Ut);e.forEach(s=>i.delete(s)),Hn(i)}else Hn(e,{jump:!0})}et("markTree").addEventListener("click",n=>{let t=n.target.closest("[data-act]");if(!t)return;let e=t.closest(".tree-part"),i=Ps.get(e.dataset.treePart),s=t.dataset.act;if(s==="part-vis"){ot.bldVis[i.rec.id]=t.checked,So.delete(i.rec.id),$e();return}if(s==="part-expand"){let d=i.body.hidden;Um(i),al(i.ex,i.body,d),d&&Ya(i.rec,n);return}if(s==="part-select"){Ya(i.rec,n);return}let r=t.closest(".tree-category"),o=r&&i.cats.get(r.dataset.treeLayer);if(s==="cat-expand"||s==="cat-select"){let d=o.g.els.filter(Ne).map(u=>u.id);if(s==="cat-expand"){let u=o.marks.hidden;if(u&&!o.rendered&&mo(i,o,o.g.els.some(f=>$u(f).includes(On))?On:""),al(o.ex,o.marks,u),!u||!ot.solo)return}if(o.g.sub&&!(n.ctrlKey||n.metaKey||n.shiftKey)){ku(o.g.sub),ke==="layers"&&Ze("");return}Ju(d,n),!ot.solo&&ke==="layers"&&Ze("");return}if(!ot.solo){Ya(i.rec,n);return}let a=t.closest(".tree-leaf"),l=+a.dataset.eid,c=a.dataset.unit?Vt[l].unit.els.filter(Ne).map(d=>d.id):[l],h=c.some(d=>Ut.has(d));if(s==="leaf-check"){let d=new Set(Ut);for(let u of c)t.checked?d.add(u):d.delete(u);Hn(d,{jump:t.checked});return}if(s==="leaf-select"){if(n.ctrlKey||n.metaKey){let d=new Set(Ut);for(let u of c)h?d.delete(u):d.add(u);Hn(d,{jump:!0})}else Hn(c,{jump:!0});ke==="layers"&&Ze("")}});var On="";function Ku(n){On=n.trim().toLowerCase().replaceAll("chequer","checker");let t=!On;for(let e of Ps.values()){let i=e.rec;if(!On){e.part.hidden=!1;for(let a of e.cats.values())a.wrap.hidden=!1,a.rendered&&a.rendered.filter&&mo(e,a,"");continue}let s=[i.id,i.name,i.nameEn,rt.buildingNames[i.id]||"",rt.partNames[i.id]||""].join(" ").toLowerCase().includes(On),r=s,o=new Map;for(let[a,l]of i.groups){let c=s||(l.sub?[l.sub.code,l.sub.zh+" "+l.sub.code,l.sub.en+" "+l.sub.code]:l.row?["Row "+l.row,l.row+" \u6392",l.row+"\u6392"]:[a,ln[a][1],ln[a][3]]).join("|").toLowerCase().includes(On);(c||l.els.some(h=>$u(h).includes(On)))&&(r=!0,o.set(a,c?"all":"some"))}if(e.part.hidden=!r,!!r){t=!0,s||(Um(e),al(e.ex,e.body,!0));for(let a of e.cats.values()){let l=o.get(a.g.key);a.wrap.hidden=!l,l==="some"?(mo(e,a,On),al(a.ex,a.marks,!0)):a.rendered&&a.rendered.filter&&mo(e,a,"")}}}et("treeNone").hidden=t}et("markSearch").addEventListener("input",n=>Ku(n.target.value));et("searchClear").onclick=()=>{et("markSearch").value="",Ku("")};function eS(){let n=qi();rt.elevationDetails&&bt.axis===2&&!ot.solo&&(n.min.y=Rs.min.y,n.max.y=Rs.max.y);let t=["x","z","y"][bt.axis],e=bt.axis===1?-1:1,i=n.min[t]*e*1e3,s=n.max[t]*e*1e3;return i>s&&([i,s]=[s,i]),bt.axis===2&&(i=Math.min(i,-3e3),s=Math.max(s,1e3)),[Math.floor(i/100)*100,Math.ceil(s/100)*100]}function wl(){let[n,t]=eS();for(let e of["cutPosition","cutSlider"]){let i=et(e);i.min=n,i.max=t,i.value=bt.position}et("cutSlider").step=bt.axis===2?10:100,et("cutEnabled").checked=bt.enabled,et("cutAxis").value=String(bt.axis),et("cutSide").value=bt.side,et("cutThickness").value=bt.thickness,et("cutInfo").textContent=tt("cutInfo",hl[bt.axis],Dt(bt.position)+(rt.elevationDetails?" mm"+(bt.axis===2?" = EL. "+on(bt.position/1e3+cn)+" m":""):""),bt.side==="slice"?tt("cutSlice",Dt(bt.thickness)):tt("cutHalf"))}function bi(){Eu(),wl(),bs=null;for(let n of[...Ut])Cr(Vt[n].box)||Ut.delete(n);$e()}et("cutEnabled").onchange=n=>{bt.enabled=n.target.checked,bi()};et("cutAxis").onchange=n=>{bt.axis=+n.target.value;let e=qi().getCenter(new N);bt.position=bt.axis===2?1500:Math.round(ja(e,bt.axis)/10)*10,bi()};for(let n of["cutPosition","cutSlider"])et(n).oninput=t=>{let e=Number(t.target.value);Number.isFinite(e)&&(bt.position=e,bt.enabled=!0,bi())};et("cutThickness").oninput=n=>{bt.thickness=Math.max(1,Math.min(4e5,Number(n.target.value)||1)),bi()};et("cutSide").onchange=n=>{bt.side=n.target.value,bi()};et("cutFace").onclick=()=>{bt.enabled=!0,bi(),Ro(["right","front","top"][bt.axis],{keepCut:!0})};et("cutClear").onclick=()=>{bt.enabled=!1,bi()};var Dr=[];function ju(){let n=et("savedCuts"),t=n.value;n.replaceChildren();let e=document.createElement("option");e.value="",e.textContent=tt("savedPick"),n.append(e),Dr.forEach((i,s)=>{let r=document.createElement("option");r.value=String(s),r.textContent=i.name,n.append(r)}),n.value=t&&Dr[+t]?t:""}et("cutSave").onclick=()=>{let n=et("cutName").value.trim()||hl[bt.axis]+"="+Dt(bt.position);Dr.push({name:n,cut:{...bt,enabled:!0},view:Ao(),solo:ot.solo}),ju(),et("savedCuts").value=String(Dr.length-1),et("cutName").value=""};et("savedCuts").onchange=n=>{let t=Dr[Number(n.target.value)];n.target.value===""||!t||(t.solo!==ot.solo&&$i(t.solo,{fit:!1}),Object.assign(bt,t.cut),bi(),Ns(),Qn(t.view))};et("cutDelete").onclick=()=>{let n=et("savedCuts").value;n!==""&&(Dr.splice(Number(n),1),et("savedCuts").value="",ju())};document.querySelectorAll("[data-view]").forEach(n=>{n.onclick=()=>Ro(n.dataset.view)});et("direction").onchange=n=>Ro(n.target.value);et("zoomIn").onclick=()=>{Ji(),Is(1.25)};et("zoomOut").onclick=()=>{Ji(),Is(.8)};et("reset").onclick=()=>{Br(),Ro(lt.mode)};et("bestAngle").onclick=wm;Ie.onchange=()=>{Ns(),Ki(),ke==="measure"&&Ie.value&&Ze(""),Vn()};et("measureClear").onclick=()=>{Ns(),Ki()};et("finishMeasure").onclick=Hu;et("navBack").onclick=()=>{vo&&(Ji(),Qn(vo),Ou())};et("opt-edges").onchange=n=>{ot.edges=n.target.checked,bs=null,$e({tree:!1})};et("opt-shadow").checked=ye.shadowMap.enabled;et("opt-shadow").onchange=n=>{ye.shadowMap.enabled=n.target.checked,cl();for(let t of jp)t.needsUpdate=!0;gn()};et("opt-labels").value=ot.labels;et("opt-labels").onchange=n=>{ot.labels=n.target.value,$e({tree:!1})};et("opt-under").onchange=n=>{ot.under=n.target.checked,$e({tree:!1})};var nS=Zi("main"),Qu={views:et("openViews"),layers:et("openLayers"),frame:et("openFrame"),measure:et("openMeasure")};function Ze(n){ke=n,ws.dataset.panel=n,nS.toggleAttribute("data-drawer-open",n==="layers"),et("framePanel").hidden=n!=="frame";for(let[t,e]of Object.entries(Qu))e.setAttribute("aria-expanded",String(t===n)),e.setAttribute("aria-pressed",String(t===n||t==="measure"&&!!Ie.value))}for(let[n,t]of Object.entries(Qu))t.onclick=()=>{if(ke===n){Ze("");return}n==="frame"&&Ie.value&&Hu(),n==="frame"&&Om("replace"),Ze(n)};et("closeLayers").onclick=()=>{Ze(""),Qu.layers.focus()};et("finishFrame").onclick=()=>Ze("");function Om(n){_u=n;for(let t of document.querySelectorAll("[data-frame-mode]"))t.setAttribute("aria-pressed",String(t.dataset.frameMode===n))}document.querySelectorAll("[data-frame-mode]").forEach(n=>{n.onclick=()=>Om(n.dataset.frameMode)});var yi=et("variant"),bu=et("language"),iS=()=>rt.treeGroups(Ls,Fr);function sS(){let n=ot.solo||"";yi.replaceChildren();let t=document.createElement("option");t.value="",t.textContent=tt("wholeSite"),yi.append(t);for(let[e,i]of iS()){if(!i.length)continue;let s=document.createElement("optgroup");s.label=tt(e),yi.append(s);for(let r of i){let o=document.createElement("option");o.value=r.id,o.textContent=Ce(r),s.append(o)}}yi.value=n}var rS=["instructions","selNote","frameNote"].map(n=>[n,[...document.querySelectorAll(`[data-i18n="${n}"]`)]]);function Bm(){for(let[n,t]of rS)for(let e of t)e.dataset.i18n=ot.solo?n+"One":n,e.textContent=tt(e.dataset.i18n);et("markTree").classList.toggle("is-whole",!ot.solo),Sl()}var nu=window.history;function km(n){let t=ot.solo,e=nu.state;t&&!n&&!(e!=null&&e.step)?nu.pushState({solo:t,step:1},""):nu.replaceState({...e,solo:t},"")}addEventListener("popstate",n=>{!n.state||!("solo"in n.state)||(n.state.solo!==ot.solo?(ji(),$i(n.state.solo,{step:!1})):Co())});function $i(n,{fit:t=!0,step:e=!0}={}){let i=ot.solo;if(ot.solo=n&&hn.some(s=>s.id===n)?n:null,yi.value=ot.solo||"",i!==ot.solo&&(Ut.clear(),Bm()),rt.adaptiveShadows){let s=qi();ot.solo||(s.min.y=Math.min(s.min.y,Rs.min.y),s.max.y=Math.max(s.max.y,Math.min(Rs.max.y,20))),QM(s)}$e(),wl(),t&&(Ns(),lt.mode==="iso"?Qn(Or(qi(),Uu,Wn(),gl)):Qn(Fu(qi(),lt.mode)),Ou()),e&&km(i),Co()}yi.onchange=()=>$i(yi.value||null);var oS=cp(et("siteArea"),_r,Ye);function Co(){let n=new URL(location.href);n.searchParams.set("lang",_r()),n.searchParams.set("theme",Ye()?"light":"dark"),ot.solo?n.searchParams.set("b",ot.solo):n.searchParams.delete("b"),n.href!==location.href&&history.replaceState(history.state,"",n.href)}function zm(){ap(),document.title=tt("docTitle"),rt.elevationDetails&&(Zi('[data-i18n="scope1"]').textContent=tt("scope1",...ab.map(on))),et("summary").textContent=tt("summary",Ls.length,Fr.length,Dt(Vt.length)),oS(),sS(),jb(),Sl(),ju(),wl(),Ki(),Hm(),Cm(),Pm(),Am(),po(),Te&&(Yi.textContent=Tm()+rt.measureHint(Te,yi.value,_r())),On&&Ku(On)}bu.value=_r();bu.onchange=()=>{Hh(bu.value),zm(),Co(),gn()};function Hm(){let n=et("themeToggle");n.textContent=Ye()?tt("dark"):tt("light"),n.setAttribute("aria-pressed",String(Ye()))}function Vm(){let n=Ye();En.color.set(rt.groundColors[n?0:1]),en&&(ul.color.set(n?"#a08c66":"#2e281e"),nm()),Za.clear(),Hm(),gn()}et("themeToggle").onclick=()=>{Ar.dataset.theme=Ye()?"dark":"light";try{localStorage.setItem("rebar-viewer-theme",Ar.dataset.theme)}catch{}Vm(),Co()};var iu=et("chromeNote"),Xp=0;function aS(n){iu.textContent=tt(n),iu.hidden=!1,clearTimeout(Xp),Xp=setTimeout(()=>{iu.hidden=!0},5500)}function lS(n){return n.normalize("NFKC").replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-|-$/g,"").slice(0,96)||"site-model"}function su(n,t,e){let i=[],s="";for(let r of t.trim().match(/[^\s\u2e80-\uffff]+|[\s\u2e80-\uffff]/gu)||[])s&&n.measureText(s+r).width>e&&(i.push(s.trim()),s=""),s+=r;return s.trim()&&i.push(s.trim()),i}async function cS(){let n=Se(),t=fe(),e=rt.imageTitleHeight,i=Math.min(Math.min(4,2*ye.getPixelRatio()),6e3/Math.max(n,t+e)),s=document.createElement("canvas");s.width=Math.floor(n*i),s.height=Math.floor((t+e)*i);let r=s.getContext("2d",{alpha:!1});r.scale(i,i);let o=getComputedStyle(Ar);if(r.fillStyle=o.getPropertyValue("--bg").trim()||"#0c1522",r.fillRect(0,0,n,t+e),!Ye()){let u=r.createRadialGradient(n*.52,e+t*.42,0,n*.52,e+t*.42,Math.max(n,t)*.77);u.addColorStop(0,"#1c3046"),u.addColorStop(1,"#0b1421"),r.fillStyle=u,r.fillRect(0,e,n,t)}r.fillStyle=o.getPropertyValue("--chrome").trim()||"#101c2b",r.fillRect(0,0,n,e),r.fillStyle=o.getPropertyValue("--text").trim()||"#f2f7ff",r.font='700 16px "Microsoft YaHei",system-ui';let a=et("modelVersion").previousElementSibling.textContent.trim()+" "+et("modelVersion").textContent.trim();ot.solo&&(a+=" \xB7 "+Ce(hn.find(u=>u.id===ot.solo))),rt.imageTitleHeight===52?(r.textBaseline="middle",su(r,a,n-32).slice(0,2).forEach((u,f,g)=>r.fillText(u,16,e/2+1+(f-(g.length-1)/2)*19))):su(r,a,n-24).slice(0,2).forEach((u,f)=>r.fillText(u,12,17+f*17));let l=ye.getPixelRatio();try{ye.setPixelRatio(i),ye.setSize(n,t,!1),ye.render(Gn,be),r.drawImage(te,0,e,n,t)}finally{ye.setPixelRatio(l),qu()}if(ot.labels!=="off"){r.save(),r.translate(0,e),mm(r),fm(r),r.restore(),r.font=`600 ${el()}px "Microsoft YaHei",system-ui`,r.textBaseline="middle";for(let u of An){if(!u.visible)continue;let[f,g]=u.at,x=u.shown,m=u.w,p=Iu();r.fillStyle=Ye()?"#ffffffe6":"#101c2bd9",r.strokeStyle=Ye()?"#8199ae":"#3b4f68",r.fillRect(f-m/2,e+g-p/2,m,p),r.strokeRect(f-m/2+.5,e+g-p/2+.5,m-1,p-1),r.fillStyle=Ye()?"#12243a":"#f2f7ff",r.textAlign="start";let v=f-(m-16)/2;for(let y of u.colors)r.save(),r.fillStyle=y,r.beginPath(),r.arc(v+4,e+g,4,0,Math.PI*2),r.fill(),r.restore(),v+=cm;if(u.sub&&u.sub.zh){let y=r.font,_=Cu(u.sub)+" ",E=r.measureText(_).width;r.font=`400 ${mb()}px "Microsoft YaHei",system-ui`;let A=r.measureText(u.sub.code).width;v=f-(E+A)/2,r.fillText(u.sub.code,v+E,e+g),r.font=y,r.fillText(_,v,e+g)}else u.colors.length?r.fillText(x,v,e+g):(r.textAlign="center",r.fillText(x,f,e+g),r.textAlign="start")}}r.save(),r.translate(0,e),Xu(r,n,t,!1),r.restore();let c=Im();if(c){r.font='600 13px "Microsoft YaHei",system-ui',r.textBaseline="alphabetic";let u=[c.title,...c.lines].flatMap(m=>su(r,m,260)),f=20+u.length*17,g=16,x=e+t-f-40;r.fillStyle=o.getPropertyValue("--chrome").trim(),r.fillRect(g,x,284,f),r.strokeStyle="#67bdd9",r.strokeRect(g+.5,x+.5,283,f-1),r.fillStyle=o.getPropertyValue("--text").trim(),u.forEach((m,p)=>r.fillText(m,g+10,x+22+17*p))}let h=await new Promise(u=>s.toBlob(u,"image/png"));if(!h)throw Error("PNG failed");let d=document.createElement("a");d.href=URL.createObjectURL(h),d.download=lS(a)+".png",d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),3e3),window.__lastExport={width:s.width,height:s.height,bytes:h.size,name:d.download}}et("saveImage").onclick=async()=>{let n=et("saveImage");n.disabled=!0;try{await cS()}catch(t){console.warn(t),aS("noteSaveFail")}finally{n.disabled=!1}};new ResizeObserver(()=>qu()).observe(te);new ResizeObserver(()=>{let n=Zi(".toolbar").getBoundingClientRect(),t=ws.getBoundingClientRect();ws.style.setProperty("--chrome-legend-top",Math.max(5,n.bottom-t.top+4)+"px"),Lm()}).observe(Zi(".toolbar"));new ResizeObserver(Lm).observe(ws);if(rt.resizeLabels){let n=new ResizeObserver(()=>gn());for(let t of um)n.observe(t)}rt.equipmentRows||hm();Qb();Eu();zm();Vm();qu();_m();var ru=Ja.get("b");Bm();ru&&hn.some(n=>n.id===ru)?$i(ru,{step:!1}):(rt.terrainGrid&&$i(null,{fit:!1,step:!1}),lt.mode="iso",Qn(Or(qi(),Uu,Wn(),gl)));yl();Ki();$e();km(ot.solo);Co();Ar.dataset.viewerReady="true";window.__viewer={scene:Gn,renderer:ye,records:hn,elements:Vt,selection:Ut,state:ot,cut:bt,nav:lt,get camera(){return be},setSelection:Hn,selectHits:xu,clearSelection:Br,setView:Ro,fitCurrent:vm,pickAt:Mo,windowSelect:Em,project:bm,render:gn,renderNow:vl,snapshot:Ao,restore:Qn,zoomAt:Is,panBy:Xi,orbitBy:Ss,jumpTo:Bu,bestAngle:wm,setSolo:$i,applyCut:bi,selectSub:ku,labelLevel:Sn,viewSpan:Pu,get dots(){return Ts},get pickedSub(){return an},measureAt:yu,snapMeasure:Gu,screenToUV:Vu,uvToScreen:Wi,viewPlane:kr,get measure(){return{points:wn,geometry:Te,text:Yi.textContent}},setElementHidden:Nu,setElementColor:Du,refresh:$e,stats:()=>({...ol,buildMs:gm,...en?{holeMs:lm}:{},elements:Vt.length,meshes:dl.length,edges:fl.length}),selectionBox:_l,freeArea:Wn,worldPerPixel:Mi,labels:An,...en?{groundAbs:_i,ground:tn,GRID:Ru,holeMeshes:Eo}:{}};})();
