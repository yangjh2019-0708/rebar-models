// 弯角按真实弯折半径画弧。R＝中心线半径（弯折内直径/2＋钢筋直径/2），写在每个编号的 record.bendRadius；没写的编号照旧画直角。
// 放不下整弧的短钩、短中间段，按能放下的最大弧画，段长不变。算法和 bend.py 的 arc() 相同，改一处要同时改另一处。
(()=>{'use strict';
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],len=a=>Math.hypot(a[0],a[1],a[2]),mix=(p,u,t)=>[p[0]+u[0]*t,p[1]+u[1]*t,p[2]+u[2]*t],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
window.barArc=(P,R,n=6)=>{
 const m=P.length;if(!R||m<3)return P;
 const U=[],L=[];for(let i=0;i<m-1;i++){const d=sub(P[i+1],P[i]),l=len(d);if(l<1e-6)return P;L.push(l);U.push(d.map(v=>v/l));}
 const th=Array(m).fill(0),t=Array(m).fill(0),f=Array(m).fill(1);
 for(let i=1;i<m-1;i++){th[i]=Math.acos(Math.max(-1,Math.min(1,dot(U[i-1],U[i]))));if(th[i]>.02)t[i]=R*Math.tan(Math.min(th[i],3)/2);}
 for(let i=0;i<m-1;i++){const room=L[i]-(i===0||i===m-2?1:0),s=t[i]+t[i+1];if(s>room){f[i]=Math.min(f[i],room/s);f[i+1]=Math.min(f[i+1],room/s);}}
 const o=[P[0]],put=p=>{if(len(sub(p,o[o.length-1]))>.01)o.push(p);};
 for(let i=1;i<m-1;i++){
  if(!t[i]){put(P[i]);continue;}
  const a=th[i],r=R*f[i],tt=t[i]*f[i],w=sub(U[i],U[i-1]),wl=len(w),O=mix(P[i],w.map(v=>v/wl),r/Math.cos(a/2)),s=sub(mix(P[i],U[i-1],-tt),O),e=sub(mix(P[i],U[i],tt),O),k=Math.max(2,Math.ceil(n*a/(Math.PI/2)-1e-6));
  for(let j=0;j<=k;j++){const c=(j&&j<k?1+(a/k/2)**2/6:1)/Math.sin(a),x=Math.sin((1-j/k)*a)*c,y=Math.sin(j/k*a)*c;put([0,1,2].map(q=>O[q]+x*s[q]+y*e[q]));}
 }
 put(P[m-1]);return o;
};
// 描线用的点。圆头线帽会让两端各长出半个直径，所以从两端沿线往回缩半个直径（短钩也一样缩到位），画出来的总长才是 1:1。
// 点数和原线相同；缩没了的小段，两头是同一个点，不用描
const inkOf=(q,h)=>{
 const n=q.length,o=[...q];let all=0;for(let i=1;i<n;i++)all+=len(sub(q[i],q[i-1]));h=Math.min(h,all*.49);
 for(let i=1,rest=h;i<n;i++){const v=sub(q[i],q[i-1]),l=len(v);if(l>rest){o.fill(mix(q[i-1],v,rest/l),0,i);break;}rest-=l;}
 for(let i=n-2,rest=h;i>=0;i--){const v=sub(q[i],q[i+1]),l=len(v);if(l>rest){o.fill(mix(q[i+1],v,rest/l),i+1,n);break;}rest-=l;}
 return o;
};
// 长直段切成 250 左右的小段，近看时前后遮挡才排得对
const chop=q=>{const o=[q[0]];for(let i=1;i<q.length;i++){const v=sub(q[i],q[i-1]),k=Math.max(1,Math.round(len(v)/250));for(let j=1;j<k;j++)o.push(mix(q[i-1],v,j/k));o.push(q[i]);}return o;};
// 弯角换成弧线后，离折点最远差几倍半径：90° 弯 .414，135° 弯钩 1.61
const sharpOf=P=>{let s=0;for(let i=1;i<P.length-1;i++){const a=sub(P[i],P[i-1]),b=sub(P[i+1],P[i]),l=len(a)*len(b);if(l)s=Math.max(s,1/Math.cos(Math.min(3,Math.acos(Math.max(-1,Math.min(1,dot(a,b)/l))))/2)-1);}return s;};
// 拖剖切、分层滑块和按方向键时也先画直角，停 0.19 秒再换回弧线
let hurry=0;
const rush=()=>{clearTimeout(hurry);hurry=setTimeout(()=>{hurry=0;if(typeof schedule==='function')schedule();},190);};
document.addEventListener('input',e=>{if(e.target.type==='range')rush();},true);
document.addEventListener('keydown',e=>{if(/^Arrow/.test(e.key))rush();},true);
// 画面上该用哪条线：转动、缩放、平移时，或者缩得很小、弧线和直角差不到 1.5 个像素时，用直角；停下来按放大倍数取弧的细分段数。
// 返回真实的线（剖切、测量用），描线用的点在它的 ink 里。每根筋的每种细分只算一次，存在 bar.lines 里。碰撞另算，固定用 barArc 的 6 段。
window.barLine=(bar,scale)=>{
 const pr=window.RebarPresentation,still=!pr?.moving&&!hurry,R=bar.bendRadius||0,px=R*scale*(pr?.pixelRatio()??Math.min(devicePixelRatio||1,2));
 const n=!R||!still||px*(bar.sharp??=sharpOf(bar.points))<1.5?0:px<4.6?2:px<10?3:px<18?4:px<40?6:px<160?12:24;
 const near=still&&bar.diameter*scale>4,all=bar.lines??={},key=near?n+100:n;let q=all[key];
 if(!q){q=barArc(bar.points,n?R:0,n);q=near?chop(q):[...q];q.ink=inkOf(q,bar.diameter/2);all[key]=q;}
 return q;
};
// 测量吸附：吸真实的筋头和折点（弯角吸弯折前的折点，和料单尺寸一致），弧线上的细分点不吸；沿线的点照旧能吸。
// cut＝剖切函数或空；axis、at＝剖面方向和位置（没有剖面时 axis 为 null）；facing＝正对剖面看
window.barSnaps=[];
window.barSnap=(bar,line,project,cut,axis,at,facing)=>{
 const n=line.length-1,same=(a,b)=>len(sub(a,b))<1e-6,add=(a,b,ends)=>barSnaps.push({a,b,ends}),dot1=p=>{const q=project(p);add(q,q);};
 for(let i=1;i<=n;i++){
  const p=line[i-1],q=line[i],d=axis===null?0:q[axis]-p[axis],t=d?(at-p[axis])/d:-1,hit=t>=0&&t<=1;
  if(axis!==null&&!cut){if(Math.abs(d)>=1e-8){if(hit)dot1(mix(p,sub(q,p),t));continue;}if(Math.abs(p[axis]-at)>bar.diameter/2)continue;}
  const c=cut?cut(p,q):[p,q];if(!c)continue;
  if(cut&&facing&&hit)dot1(mix(p,sub(q,p),t));
  const a=project(c[0]),b=project(c[1]);if(cut&&facing&&Math.hypot(b[0]-a[0],b[1]-a[1])<1e-6)continue;
  add(a,b,[...(i===1||!same(c[0],p)?[a]:[]),...(i===n||!same(c[1],q)?[b]:[])]);
 }
 for(const p of bar.points.slice(1,-1))if(cut?cut(p,p):axis===null||Math.abs(p[axis]-at)<=bar.diameter/2)dot1(p);
};
// 选中别的筋时，其余的筋淡显：整根合成一笔描，弯角的小段才不会叠出亮圈
const faint=new Map();
window.barFaint=(ctx,bar,a,b)=>{let f=faint.get(bar);if(!f)faint.set(bar,f={path:new Path2D(),s:ctx.strokeStyle,w:ctx.lineWidth,g:ctx.globalAlpha});f.path.moveTo(a[0],a[1]);f.path.lineTo(b[0],b[1]);};
window.barFaintEnd=ctx=>{if(!faint.size)return;ctx.save();for(const f of faint.values()){ctx.strokeStyle=f.s;ctx.lineWidth=f.w;ctx.globalAlpha=f.g;ctx.stroke(f.path);}ctx.restore();faint.clear();};
// 整根筋都在画面外就不用画：用外接球判断，宁可多画不少画
window.barOutside=(bar,project,scale,w,h)=>{
 let b=bar.ball;
 if(!b){const lo=[0,1,2].map(k=>Math.min(...bar.points.map(p=>p[k]))),hi=[0,1,2].map(k=>Math.max(...bar.points.map(p=>p[k])));b=bar.ball={c:lo.map((v,k)=>(v+hi[k])/2),r:len(sub(hi,lo))/2+bar.diameter};}
 const q=project(b.c),m=b.r*scale+8;return q[0]<-m||q[0]>w+m||q[1]<-m||q[1]>h+m;
};
// 查碰撞的粗筛：先比整根筋的外框，碰得上再比小段的外框。S 按钢筋连续排列，每段带 id、lo、hi；和逐段两两比的结果一样
window.barPairs=(S,hit)=>{
 const G=[],meet=(a,b)=>a.lo[0]<=b.hi[0]&&b.lo[0]<=a.hi[0]&&a.lo[1]<=b.hi[1]&&b.lo[1]<=a.hi[1]&&a.lo[2]<=b.hi[2]&&b.lo[2]<=a.hi[2];
 for(const s of S){let g=G[G.length-1];if(!g||g.id!==s.id)G.push(g={id:s.id,s:[],lo:[...s.lo],hi:[...s.hi]});g.s.push(s);for(let k=0;k<3;k++){if(s.lo[k]<g.lo[k])g.lo[k]=s.lo[k];if(s.hi[k]>g.hi[k])g.hi[k]=s.hi[k];}}
 G.sort((a,b)=>a.lo[0]-b.lo[0]);
 for(let i=0;i<G.length;i++){const A=G[i];for(let j=i+1;j<G.length&&G[j].lo[0]<=A.hi[0];j++){const B=G[j];if(!meet(A,B))continue;for(const a of A.s)if(meet(a,B))for(const b of B.s)if(meet(a,b))hit(a,b);}}
};
})();
