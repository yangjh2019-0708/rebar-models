(()=>{'use strict';
const D=window.CLASH;if(!D)return;
const en=()=>document.documentElement.lang==='en',T=(z,e)=>en()?e:z,$=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n;};
const id=i=>'C'+String(i+1).padStart(3,'0'),bar=k=>k[0]+' #'+(k[1]+1),KEY='clash-v03-'+location.pathname;
let state={};try{state=JSON.parse(localStorage.getItem(KEY)||'{}');}catch{}
let cur=-1,before=false,show=true,filter='big';
const now={};for(const k in D.old){const[m,i]=k.split('#');now[k]=model.marks[m].pieces[i].points;}
const scene=document.querySelector('.scene'),view=document.getElementById('view');
const layer=$('canvas','clash-layer');view.after(layer);
const open=$('button','clash-open');open.type='button';scene.append(open);
const box=$('section','clash-panel');box.setAttribute('aria-label','clash points');scene.append(box);
const head=$('div','clash-head'),title=$('b'),close=$('button','','×');close.type='button';close.setAttribute('aria-label','close');head.append(title,close);
const sum=$('p','clash-sum'),tabs=$('div','clash-row'),card=$('div','clash-card'),list=$('div','clash-list'),foot=$('div','clash-row');box.append(head,sum,tabs,card,list,foot);
const btn=(p,z,f)=>{const b=$('button','',z);b.type='button';b.onclick=f;p.append(b);return b;};
const F={big:c=>c.dep>1,small:c=>c.dep<=1,all:()=>true,todo:(c,i)=>!state[i],bad:(c,i)=>state[i]==='bad'};
const vis=()=>D.list.map((c,i)=>i).filter(i=>F[filter](D.list[i],i));
function swap(b){before=b;for(const k in D.old){const[m,i]=k.split('#');model.marks[m].pieces[i].points=b?D.old[k]:now[k];const g=markIndex.get(m);if(g&&g[i])g[i].points=model.marks[m].pieces[i].points;}schedule();render();}
function focus(i){cur=i;const c=D.list[i],p=before?c.at:c.at2;
 if(mode!=='iso')setView('iso');applySelection(new Set([c.a[0],c.b[0]]));
 window.RebarPresentation?.endMotion?.();orbitPivot=[...p];orbitOffset=[0,0,0];
 const w=view.clientWidth,h=view.clientHeight,small=w<720;zoom=1;zoom=Math.min(w,h)/420/navigationFrame(w,h).scale;panX=small?0:-150;panY=small?-h*.24:-h*.02;schedule();render();
 list.querySelector('.on')?.scrollIntoView({block:'nearest'});}
function step(d){const v=vis();if(!v.length)return;const q=v.indexOf(cur);focus(v[q<0?0:(q+d+v.length)%v.length]);}
function mark(s){if(cur<0)return;const i=cur;if(state[i]===s)delete state[i];else state[i]=s;try{localStorage.setItem(KEY,JSON.stringify(state));}catch{}render();}
const mv=([o,r])=>{const s=o.map(([x,v])=>x+(v>0?' +':' −')+Math.abs(v)+' mm');if(r)s.push(T('转 ','rotate ')+r+'°');return s.length?s.join(T('，',', ')):T('不动','not moved');};
function section(old){const c=D.list[cur],cv=$('canvas'),W=132,H=96,r=2,S=2.4;cv.width=W*r;cv.height=H*r;cv.style.width=W+'px';cv.style.height=H+'px';const g=cv.getContext('2d'),im=g.createImageData(W*r,H*r),px=im.data;
 const pts=k=>(old&&D.old[k[0]+'#'+k[1]])||now[k[0]+'#'+k[1]]||model.marks[k[0]].pieces[k[1]].points,o=old?c.at:c.at2,[e1,e2]=old?c.pv:c.pv2;
 const near=(P,q)=>{let m=1e9;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[q[0]-a[0],q[1]-a[1],q[2]-a[2]],t=Math.max(0,Math.min(1,(w[0]*d[0]+w[1]*d[1]+w[2]*d[2])/(d[0]*d[0]+d[1]*d[1]+d[2]*d[2])));m=Math.min(m,Math.hypot(w[0]-d[0]*t,w[1]-d[1]*t,w[2]-d[2]*t));}return m;};
 const A=pts(c.a),B=pts(c.b),ra=model.marks[c.a[0]].record.diameter/2,rb=model.marks[c.b[0]].record.diameter/2;
 for(let y=0;y<H*r;y++)for(let x=0;x<W*r;x++){const u=(x-W*r/2)/(S*r),v=(y-H*r/2)/(S*r),q=[0,1,2].map(i=>o[i]+e1[i]*u+e2[i]*v),ia=near(A,q)<ra,ib=near(B,q)<rb,k=(y*W*r+x)*4,col=ia&&ib?[20,20,20]:ia?[215,60,60]:ib?[60,115,215]:[255,255,255];px[k]=col[0];px[k+1]=col[1];px[k+2]=col[2];px[k+3]=255;}
 g.putImageData(im,0,0);return cv;}
function render(){const v=vis(),n=D.list.length,ok=Object.values(state).filter(x=>x==='ok').length,bad=Object.values(state).filter(x=>x==='bad').length;
 open.textContent=T('碰撞点 ','Clashes ')+n;open.hidden=!box.hidden;title.textContent=T('碰撞点核对','Clash review');
 sum.textContent=T(`改前 ${n} 处，改后 0 处，净距不小于 2 mm（马凳约 1 mm）。已核对 ${ok}，有问题 ${bad}。`,`Before: ${n}. After: 0, clear gap 2 mm or more (chairs about 1 mm). Checked ${ok}, issues ${bad}.`);
 tabs.replaceChildren();for(const[k,z,e]of[['big','超过 1 mm','> 1 mm'],['small','1 mm 以内','≤ 1 mm'],['todo','未核对','To check'],['bad','有问题','Issues'],['all','全部','All']]){const b=btn(tabs,T(z,e),()=>{filter=k;render();schedule();});b.setAttribute('aria-pressed',filter===k);}
 card.replaceChildren();if(cur>=0){const c=D.list[cur];card.append($('b','',id(cur)+'  '+bar(c.a)+' × '+bar(c.b)));
  const pair=$('div','clash-pair');for(const[o,z]of[[true,T('改前：重叠（黑） ','Before: overlap (black) ')+c.dep+' mm'],[false,T('改后：净距 ','After: gap ')+c.gap+' mm']]){const f=$('figure');f.append(section(o),$('figcaption','',z));pair.append(f);}card.append(pair);
  for(const[k,m,cl]of[[c.a,c.ma,'ra'],[c.b,c.mb,'rb']]){const p=$('p',cl);p.append($('i'),document.createTextNode(bar(k)+T('：',': ')+mv(m)));card.append(p);}
  const r1=$('div','clash-row');btn(r1,T('改前','Before'),()=>{swap(true);focus(cur);}).setAttribute('aria-pressed',before);btn(r1,T('改后','After'),()=>{swap(false);focus(cur);}).setAttribute('aria-pressed',!before);btn(r1,T('上一个','Prev'),()=>step(-1));btn(r1,T('下一个','Next'),()=>step(1));
  const r2=$('div','clash-row');btn(r2,T('✓ 没问题','✓ OK'),()=>mark('ok')).setAttribute('aria-pressed',state[cur]==='ok');btn(r2,T('✗ 有问题','✗ Issue'),()=>mark('bad')).setAttribute('aria-pressed',state[cur]==='bad');card.append(r1,r2);
 }else card.append($('p','',T('点下面的编号，或点模型上的圆点。','Pick a number below or a dot on the model.')));
 list.replaceChildren();for(const i of v){const c=D.list[i],b=btn(list,'',()=>focus(i));b.append($('b','',id(i)),$('span','',c.a[0]+' × '+c.b[0]),$('em','',(state[i]==='ok'?'✓ ':state[i]==='bad'?'✗ ':'')+c.dep));if(i===cur)b.className='on';}
 if(!v.length)list.append($('p','',T('这一类没有了。','None.')));
 foot.replaceChildren();btn(foot,show?T('隐藏圆点','Hide dots'):T('显示圆点','Show dots'),()=>{show=!show;render();schedule();});
 const cp=btn(foot,T('复制有问题的编号','Copy issue list'),async()=>{const t=D.list.map((c,i)=>state[i]==='bad'?id(i)+' '+bar(c.a)+' × '+bar(c.b):'').filter(Boolean).join('\n');try{await navigator.clipboard.writeText(t||T('没有','None'));cp.textContent=T('已复制','Copied');}catch{prompt('',t);}});}
let hits=[];
function paint(){const w=view.clientWidth,h=view.clientHeight,r=Math.min(devicePixelRatio||1,2);if(layer.width!==Math.round(w*r)||layer.height!==Math.round(h*r)){layer.width=Math.round(w*r);layer.height=Math.round(h*r);}layer.style.left=view.offsetLeft+'px';layer.style.top=view.offsetTop+'px';layer.style.width=w+'px';layer.style.height=h+'px';
 const g=layer.getContext('2d');g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);hits=[];if(!show||box.hidden||Number(explode.value))return;const{project}=navigationFrame(w,h),v=vis(),placed=[];
 if(cur>=0){const c=D.list[cur],sc=navigationFrame(w,h).scale;g.lineCap=g.lineJoin='round';for(const[k,col]of[[c.b,'rgba(30,100,210,.8)'],[c.a,'rgba(215,40,40,.8)']]){const q=model.marks[k[0]],P=q.pieces[k[1]].points.map(x=>project(x));g.strokeStyle=col;g.lineWidth=q.record.diameter*sc;g.beginPath();P.forEach((s,i)=>i?g.lineTo(s[0],s[1]):g.moveTo(s[0],s[1]));g.stroke();}}
 g.font='600 11px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
 for(const i of [...v.filter(i=>i!==cur),...(cur>=0?[cur]:[])]){const c=D.list[i],p=project(before?c.at:c.at2),on=i===cur;if(p[0]<0||p[1]<0||p[0]>w||p[1]>h)continue;
  const col=state[i]==='ok'?'#1c8a4b':state[i]==='bad'?'#c22222':'#c25a00';g.lineWidth=on?3:1.5;g.strokeStyle='#fff';g.fillStyle=col;
  if(on){g.beginPath();g.arc(p[0],p[1],34,0,7);g.strokeStyle='#fff';g.lineWidth=5;g.stroke();g.strokeStyle=col;g.lineWidth=2.5;g.stroke();}
  else{g.beginPath();g.arc(p[0],p[1],4.5,0,7);g.fill();g.stroke();}
  const y=on?p[1]-48:p[1]-14,free=on||!placed.some(q=>Math.abs(q[0]-p[0])<36&&Math.abs(q[1]-y)<17);if(free){placed.push([p[0],y]);g.beginPath();g.roundRect(p[0]-17,y-8,34,16,4);g.fill();g.fillStyle='#fff';g.fillText(id(i),p[0],y+.5);}
  hits.push([p[0],p[1],i,free?y:null]);}}
const old=window.draw;window.draw=function(){old();paint();};
let down=null;view.addEventListener('pointerdown',e=>{const b=view.getBoundingClientRect();down=[e.clientX,e.clientY,e.clientX-b.left,e.clientY-b.top];},true);
view.addEventListener('click',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;let best=null;for(const[x,y,i,l]of hits){const d=Math.min(Math.hypot(x-down[2],y-down[3]),l!=null&&Math.abs(x-down[2])<17&&Math.abs(l-down[3])<9?0:99);if(d<10&&(!best||d<best[0]))best=[d,i];}if(best){e.stopImmediatePropagation();setTimeout(()=>focus(best[1]),0);}},true);
open.onclick=()=>{box.hidden=false;render();schedule();};close.onclick=()=>{box.hidden=true;if(before)swap(false);render();schedule();};
new MutationObserver(()=>render()).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
box.hidden=innerWidth<720;render();schedule();window.ClashReview={focus,swap,count:D.list.length};
})();
