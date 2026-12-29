(()=>{'use strict';
// 碰撞点按模型当前钢筋位置计算，不存旧结果；马凳紧贴所托钢筋网属正常，不列
const chairPattern=new RegExp(cfg.chairPattern);
const LIMIT=2,TOL=.05,EPS=.03;
const en=()=>document.documentElement.lang==='en',T=(z,e)=>en()?e:z,$=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n;};
const bar=k=>k[0]+' #'+(k[1]+1),KEY='clash-live-'+location.pathname;
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],add=(a,b,t)=>[a[0]+b[0]*t,a[1]+b[1]*t,a[2]+b[2]*t],len=a=>Math.hypot(...a),mul=(a,t)=>[a[0]*t,a[1]*t,a[2]*t],unit=a=>mul(a,1/len(a)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],clip=x=>Math.max(0,Math.min(1,x));
function closest(p,d1,q,d2){const w=sub(p,q),a=dot(d1,d1),e=dot(d2,d2),f=dot(d2,w),c=dot(d1,w),b=dot(d1,d2),den=a*e-b*b;let s=den<1e-6*a*e?0:clip((b*f-c*e)/den),u=(b*s+f)/e;if(u<0){u=0;s=clip(-c/a);}else if(u>1){u=1;s=clip((b-c)/a);}return[add(p,d1,s),add(q,d2,u)];}
function plane(w,d1,d2){d1=unit(d1);d2=unit(d2);const c=cross(d1,d2);if(len(w)<.05)w=len(c)>.05?c:cross(d1,Math.abs(d1[2])<.9?[0,0,1]:[1,0,0]);w=unit(w);let n=add(d1,w,-dot(d1,w));if(len(n)<.2)n=add(d2,w,-dot(d2,w));return[w,cross(w,unit(n))];}
// 筋头按平头算（弯折处仍按圆角）：把筋头当半球会多算半个直径，弯钩正对别的筋时会误报
const surf=(q,s)=>{const L=len(s.d),w=sub(q,s.a),h=dot(w,s.d)/L,p=Math.sqrt(Math.max(0,dot(w,w)-h*h));for(const[t,f]of[[-h,s.cap[0]],[h-L,s.cap[1]]])if(t>0)return f?Math.hypot(t,Math.max(0,p-s.r)):Math.hypot(t,p)-s.r;return Math.max(p-s.r,s.cap[0]?-h:-1e9,s.cap[1]?h-L:-1e9);};
const sweep=(s,o)=>{const f=t=>surf(add(o.a,o.d,t),s)-o.r;let lo=0,hi=1;for(let i=0;i<60;i++){const u=(hi-lo)/3;if(f(lo+u)<=f(hi-u))hi-=u;else lo+=u;}const t=[0,1,(lo+hi)/2].reduce((x,y)=>f(y)<f(x)?y:x);return[f(t),t,(t<1e-6&&o.cap[0])||(t>1-1e-6&&o.cap[1])];};
const disc=(o,t)=>{const u=unit(o.d),c=add(o.a,o.d,t<.5?0:1),v=unit(cross(u,Math.abs(u[0])<.9?[1,0,0]:[0,1,0])),w=cross(u,v);return[c,...Array.from({length:64},(_,k)=>add(add(c,v,o.r*Math.cos(k*Math.PI/32)),w,o.r*Math.sin(k*Math.PI/32)))];};
const flat=(A,B)=>{const x=sweep(A,B);if(!x[2])return x[0];const y=sweep(B,A);if(!y[2])return y[0];return Math.max(x[0],y[0],Math.min(...disc(B,x[1]).map(q=>surf(q,A)),...disc(A,y[1]).map(q=>surf(q,B))));};
function pointsFor(mark,index){
 const item=model.marks[mark],piece=item.pieces[index];
 return cfg.features.arc?(piece.arc??=barArc(piece.points,item.record.bendRadius)):piece.points;
}
function compute(){
 const segments=[],D=new Map();
 let id=0;
 for(const [mark,item] of Object.entries(model.marks)){
  const r=item.record.diameter/2;
  item.pieces.forEach((piece,index)=>{
   const points=pointsFor(mark,index);
   for(let s=1;s<points.length;s++){
    const a=points[s-1],b=points[s];
    segments.push({k:[mark,index],id,r,a,d:sub(b,a),cap:[s===1,s===points.length-1],
     lo:[0,1,2].map(j=>Math.min(a[j],b[j])-r-LIMIT),hi:[0,1,2].map(j=>Math.max(a[j],b[j])+r+LIMIT)});
   }
   id++;
  });
 }
 function inspect(A,B){
  if(A.id>B.id)[A,B]=[B,A];
  const [p,q]=closest(A.a,A.d,B.a,B.d);
  let gap=len(sub(p,q))-A.r-B.r;
  if(cfg.features.flatEnds && gap<LIMIT-EPS && (A.cap[0]||A.cap[1]||B.cap[0]||B.cap[1]))gap=flat(A,B);
  const chair=cfg.features.arc?(A.k[0]===cfg.chairMark||B.k[0]===cfg.chairMark):chairPattern.test(A.k[0]+B.k[0]);
  if(gap>=LIMIT-EPS||(gap>-TOL&&chair))return;
  const key=A.id+'|'+B.id,prior=D.get(key);
  if(!prior||gap<prior.gap)D.set(key,{a:A.k,b:B.k,gap,at:mul(add(p,q,1),.5),pv:plane(sub(q,p),A.d,B.d)});
 }
 if(cfg.features.arc)barPairs(segments,inspect);
 else{
  segments.sort((a,b)=>a.lo[0]-b.lo[0]);
  for(let i=0;i<segments.length;i++){
   const A=segments[i];
   for(let j=i+1;j<segments.length&&segments[j].lo[0]<=A.hi[0];j++){
    const B=segments[j];
    if(A.id===B.id||A.lo[1]>B.hi[1]||B.lo[1]>A.hi[1]||A.lo[2]>B.hi[2]||B.lo[2]>A.hi[2])continue;
    inspect(A,B);
   }
  }
 }
 const all=[...D.values()].map(c=>({...c,hit:c.gap<-TOL})).sort((x,y)=>x.gap-y.gap);let h=0,n=0;for(const c of all){c.id=c.hit?'C'+String(++h).padStart(3,'0'):'J'+String(++n).padStart(3,'0');c.key=bar(c.a)+'×'+bar(c.b)+'@'+c.at.map(x=>Math.round(x)).join();}return all;}
const list0=compute(),hits0=list0.filter(c=>c.hit).length,near0=list0.length-hits0;
let state={};try{state=JSON.parse(localStorage.getItem(KEY)||'{}');}catch{}
let cur=-1,show=true,filter=hits0?'hit':'near';
const scene=document.querySelector('.scene'),view=document.getElementById('view');
const layer=$('canvas','clash-layer');view.after(layer);
const open=$('button','clash-open');open.type='button';scene.append(open);
const placeOpen=()=>{const bar=document.querySelector('[data-viewer-toolbar]');if(!bar)return;const s=scene.getBoundingClientRect(),b=[...bar.querySelectorAll("button,select,a"),...document.querySelectorAll(".view-instructions")].map(x=>x.getBoundingClientRect()).filter(r=>r.width&&r.top<s.top+s.height/2);const top=innerWidth<720||!b.length?64:Math.max(...b.map(r=>r.bottom))-s.top+8;open.style.left='12px';open.style.top=top+'px';{box.style.left=innerWidth<720?'':'12px';box.style.top=innerWidth<720?'':top+'px';}};
const placeWatch=new ResizeObserver(placeOpen);placeWatch.observe(document.querySelector('[data-viewer-toolbar]')||scene);document.querySelectorAll('.view-instructions').forEach(x=>placeWatch.observe(x));addEventListener('load',()=>(cfg.features.arc?[300,1200,2500]:[300]).forEach(t=>setTimeout(placeOpen,t)));addEventListener('resize',placeOpen);document.addEventListener('change',()=>requestAnimationFrame(placeOpen));
const box=$('section','clash-panel');box.setAttribute('aria-label','clash points');scene.append(box);
const head=$('div','clash-head'),title=$('b'),close=$('button','','×');close.type='button';close.setAttribute('aria-label','close');head.append(title,close);
const sum=$('p','clash-sum'),tabs=$('div','clash-row'),card=$('div','clash-card'),list=$('div','clash-list'),foot=$('div','clash-row');box.append(head,sum,tabs,card,list,foot);
const btn=(p,z,f)=>{const b=$('button','',z);b.type='button';b.onclick=f;p.append(b);return b;};
const F={hit:c=>c.hit,near:c=>!c.hit,todo:c=>!state[c.key],bad:c=>state[c.key]==='bad'};
const vis=()=>list0.map((c,i)=>i).filter(i=>F[filter](list0[i]));
const val=c=>c.hit?T('重叠 ','overlap ')+(-c.gap).toFixed(1):T('净距 ','gap ')+Math.max(0,c.gap).toFixed(1);
function focus(i){cur=i;const c=list0[i];if(mode!=='iso')setView('iso');applySelection(new Set([c.a[0],c.b[0]]));
 window.RebarPresentation?.endMotion?.();orbitPivot=[...c.at];orbitOffset=[0,0,0];
 const w=view.clientWidth,h=view.clientHeight,small=w<720;zoom=1;zoom=Math.min(w,h)/420/navigationFrame(w,h).scale;panX=small?0:-150;panY=small?-h*.24:-h*.02;schedule();render();list.querySelector('.on')?.scrollIntoView({block:'nearest'});}
function step(d){const v=vis();if(!v.length)return;const q=v.indexOf(cur);focus(v[q<0?0:(q+d+v.length)%v.length]);}
function mark(s){if(cur<0)return;const k=list0[cur].key;if(state[k]===s)delete state[k];else state[k]=s;try{localStorage.setItem(KEY,JSON.stringify(state));}catch{}render();}
function section(){const c=list0[cur],cv=$('canvas'),W=132,H=96,r=2,S=2.4;cv.width=W*r;cv.height=H*r;cv.style.width=W+'px';cv.style.height=H+'px';const g=cv.getContext('2d'),im=g.createImageData(W*r,H*r),px=im.data,[e1,e2]=c.pv;
 const near=(P,q)=>{let m=1e9;for(let i=1;i<P.length;i++){const d=sub(P[i],P[i-1]),w=sub(q,P[i-1]);m=Math.min(m,len(add(w,d,-clip(dot(w,d)/dot(d,d)))));}return m;};
 const A=pointsFor(...c.a),B=pointsFor(...c.b),ra=model.marks[c.a[0]].record.diameter/2,rb=model.marks[c.b[0]].record.diameter/2;
 for(let y=0;y<H*r;y++)for(let x=0;x<W*r;x++){const q=add(add(c.at,e1,(x-W*r/2)/(S*r)),e2,(y-H*r/2)/(S*r)),ia=near(A,q)<ra,ib=near(B,q)<rb,k=(y*W*r+x)*4,col=ia&&ib?[20,20,20]:ia?[215,60,60]:ib?[60,115,215]:[255,255,255];px[k]=col[0];px[k+1]=col[1];px[k+2]=col[2];px[k+3]=255;}
 g.putImageData(im,0,0);return cv;}
function render(){const v=vis(),keys=list0.map(c=>state[c.key]),ok=keys.filter(x=>x==='ok').length,bad=keys.filter(x=>x==='bad').length;
 open.textContent=T('碰撞点 ','Clashes ')+hits0+(near0?T(' · 净距不足 ',' · gaps ')+near0:'');open.hidden=!box.hidden;title.textContent=T('碰撞点核对','Clash review');
 sum.textContent=T(`按当前钢筋位置计算：碰撞 ${hits0} 处，净距不足 ${LIMIT} mm ${near0} 处。已核对 ${ok}，有问题 ${bad}。`,`From current bar positions: ${hits0} clashes, ${near0} gaps under ${LIMIT} mm. Checked ${ok}, issues ${bad}.`);
 tabs.replaceChildren();for(const[k,z,e]of[['hit','碰撞 '+hits0,'Clashes '+hits0],['near','净距不足 '+near0,'Small gaps '+near0],['todo','未核对','To check'],['bad','有问题','Issues']]){const b=btn(tabs,T(z,e),()=>{filter=k;if(cur>=0&&!F[k](list0[cur]))cur=-1;render();schedule();});b.setAttribute('aria-pressed',filter===k);}
 card.replaceChildren();if(cur>=0){const c=list0[cur];card.append($('b','',c.id+'  '+bar(c.a)+' × '+bar(c.b)));
  const pair=$('div','clash-pair'),f=$('figure');f.append(section(),$('figcaption','',val(c)+' mm'));pair.append(f);card.append(pair);
  for(const[k,cl]of[[c.a,'ra'],[c.b,'rb']]){const p=$('p',cl);p.append($('i'),document.createTextNode(bar(k)+' · T'+model.marks[k[0]].record.diameter));card.append(p);}
  const r1=$('div','clash-row');btn(r1,T('上一个','Prev'),()=>step(-1));btn(r1,T('下一个','Next'),()=>step(1));btn(r1,T('✓ 没问题','✓ OK'),()=>mark('ok')).setAttribute('aria-pressed',state[c.key]==='ok');btn(r1,T('✗ 有问题','✗ Issue'),()=>mark('bad')).setAttribute('aria-pressed',state[c.key]==='bad');card.append(r1);
 }else card.append($('p','',v.length?T('点下面的编号，或点模型上的圆点。','Pick a number below or a dot on the model.'):filter==='hit'?T('当前没有碰撞点。','No clashes now.'):T('这一类没有。','None.')));
 list.replaceChildren();for(const i of v){const c=list0[i],s=state[c.key],b=btn(list,'',()=>focus(i));b.append($('b','',c.id),$('span','',c.a[0]+' × '+c.b[0]),$('em','',(s==='ok'?'✓ ':s==='bad'?'✗ ':'')+Math.abs(c.gap).toFixed(1)));if(i===cur)b.className='on';}
 foot.replaceChildren();btn(foot,show?T('隐藏圆点','Hide dots'):T('显示圆点','Show dots'),()=>{show=!show;render();schedule();});
 const cp=btn(foot,T('复制有问题的编号','Copy issue list'),async()=>{const t=list0.filter(c=>state[c.key]==='bad').map(c=>c.id+' '+bar(c.a)+' × '+bar(c.b)).join('\n');try{await navigator.clipboard.writeText(t||T('没有','None'));cp.textContent=T('已复制','Copied');}catch{prompt('',t);}});}
let hits=[];
function paint(){const w=view.clientWidth,h=view.clientHeight,r=Math.min(devicePixelRatio||1,2);if(layer.width!==Math.round(w*r)||layer.height!==Math.round(h*r)){layer.width=Math.round(w*r);layer.height=Math.round(h*r);}layer.style.left=view.offsetLeft+'px';layer.style.top=view.offsetTop+'px';layer.style.width=w+'px';layer.style.height=h+'px';
 const g=layer.getContext('2d');g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);hits=[];if(!show||box.hidden||Number(explode.value))return;const{project}=navigationFrame(w,h),v=vis(),placed=[];
 if(cur>=0){const c=list0[cur],sc=navigationFrame(w,h).scale;g.lineCap=g.lineJoin='round';for(const[k,col]of[[c.b,'rgba(30,100,210,.8)'],[c.a,'rgba(215,40,40,.8)']]){const q=model.marks[k[0]],P=pointsFor(...k).map(x=>project(x));g.strokeStyle=col;g.lineWidth=q.record.diameter*sc;g.beginPath();P.forEach((s,i)=>i?g.lineTo(s[0],s[1]):g.moveTo(s[0],s[1]));g.stroke();}}
 g.font='600 11px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
 for(const i of [...v.filter(i=>i!==cur),...(cur>=0?[cur]:[])]){const c=list0[i],p=project(c.at),on=i===cur,s=state[c.key];if(p[0]<0||p[1]<0||p[0]>w||p[1]>h)continue;
  const col=s==='ok'?'#1c8a4b':s==='bad'||c.hit?'#c22222':'#7a6a1e';g.lineWidth=on?3:1.5;g.strokeStyle='#fff';g.fillStyle=col;
  if(on){g.beginPath();g.arc(p[0],p[1],34,0,7);g.lineWidth=5;g.stroke();g.strokeStyle=col;g.lineWidth=2.5;g.stroke();}else{g.beginPath();g.arc(p[0],p[1],4.5,0,7);g.fill();g.stroke();}
  const y=on?p[1]-48:p[1]-14,free=on||!placed.some(q=>Math.abs(q[0]-p[0])<36&&Math.abs(q[1]-y)<17);if(free){placed.push([p[0],y]);g.beginPath();g.roundRect(p[0]-17,y-8,34,16,4);g.fill();g.fillStyle='#fff';g.fillText(c.id,p[0],y+.5);}
  hits.push([p[0],p[1],i,free?y:null]);}}
const old=window.draw;window.draw=function(){old();paint();};
let down=null;view.addEventListener('pointerdown',e=>{const b=view.getBoundingClientRect();down=[e.clientX,e.clientY,e.clientX-b.left,e.clientY-b.top];},true);
view.addEventListener('click',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;let best=null;for(const[x,y,i,l]of hits){const d=Math.min(Math.hypot(x-down[2],y-down[3]),l!=null&&Math.abs(x-down[2])<17&&Math.abs(l-down[3])<9?0:99);if(d<10&&(!best||d<best[0]))best=[d,i];}if(best){e.stopImmediatePropagation();setTimeout(()=>focus(best[1]),0);}},true);
open.onclick=()=>{box.hidden=false;render();schedule();};close.onclick=()=>{box.hidden=true;render();schedule();};
new MutationObserver(()=>render()).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
box.hidden=innerWidth<720||!hits0;render();schedule();window.ClashReview={focus,list:list0,hits:hits0,near:near0};
})();
