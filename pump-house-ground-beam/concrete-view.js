/* 上级菜单 + 混凝土轮廓视图。钢筋视图仍由 index.html 原有代码绘制。 */
const PumpScene=(()=>{
 const data=window.PUMP_CONCRETE,items=data.items;
 const L=(en,zh)=>document.documentElement.lang==='en'?en:zh;
 const byId=id=>document.getElementById(id);
 const STATUS={
  done:{en:'Cast',zh:'已浇筑',color:'#58b07c'},
  check:{en:'To confirm',zh:'待确认',color:'#a98be6'},
  doing:{en:'Preparing',zh:'正在准备',color:'#f2b53c'},
  todo:{en:'Not done',zh:'未做',color:'#d98a78'}
 };
 // 同为“未做”的构件略分深浅，便于分清边界；颜色仍属同一色系
 const TINT={screed:.32,roof:.14,pit:-.2,cable:-.2,drain:-.2,sense:-.2,fuel:-.2,plinth:-.08,W1:.06,para:.2,ac:-.1,RB2:-.12,RB2A:-.12,RB3:.08,RB1A:.05};
 const GROUPS=[['sub','Below ground','地下部分'],['low','Ground floor up to +0.742','首层（到 +0.742）'],['sup','Superstructure','上部结构']];
 const state={scene:'rebar',scope:'all',low:false,level:1000,labels:true,ruler:true,off:new Set(),offStatus:new Set()};
 const active=()=>state.scene==='concrete';
 const REBAR={bounds:[[-1250,-5530,-2300],[11750,13450,500]],center:[5250,3960,-900]};
 const full={lo:[-1250,-5530,-2300],hi:[11750,13450,8050]};

 /* ---------- 几何 ---------- */
 for(const item of items)for(const part of item.parts){
  part.item=item;
  part.solids=part.boxes.map(b=>({lo:b.slice(0,3),hi:b.slice(3),item,part}));
  for(const p of part.prisms||[]){
   const ends=p.x.map(x=>p.pts.map(([y,z])=>[x,y,z]));
   const faces=[ends[0],ends[1],...p.pts.map((_,i)=>{const j=(i+1)%p.pts.length;return [ends[0][i],ends[0][j],ends[1][j],ends[1][i]];})];
   part.solids.push(hull(faces,item,part));
  }
  part.lo=[0,1,2].map(k=>Math.min(...part.solids.map(s=>s.lo[k])));
  part.hi=[0,1,2].map(k=>Math.max(...part.solids.map(s=>s.hi[k])));
  part.box={part,item,lo:part.lo,hi:part.hi,kind:'member',parts:[part],get label(){return L(part.en,part.zh);}};
 }
 for(const item of items)item.box={item,kind:'member',parts:item.parts,lo:[0,1,2].map(k=>Math.min(...item.parts.map(p=>p.lo[k]))),hi:[0,1,2].map(k=>Math.max(...item.parts.map(p=>p.hi[k]))),get label(){return L(item.en,item.zh);}};
 function hull(faces,item,part){
  const pts=faces.flat();
  return {faces,item,part,lo:[0,1,2].map(k=>Math.min(...pts.map(p=>p[k]))),hi:[0,1,2].map(k=>Math.max(...pts.map(p=>p[k])))};
 }
 function clip(solid,k,at,keepLess){
  // 返回保留的一侧；切面记到 caps
  if(keepLess?solid.hi[k]<=at:solid.lo[k]>=at)return solid;
  if(keepLess?solid.lo[k]>=at:solid.hi[k]<=at)return null;
  const cap=(keepLess?'+':'-')+k;
  if(!solid.faces){
   const next={...solid,lo:[...solid.lo],hi:[...solid.hi],caps:[...(solid.caps||[]),cap]};
   if(keepLess)next.hi[k]=at;else next.lo[k]=at;
   return next;
  }
  const inside=p=>keepLess?p[k]<=at:p[k]>=at,faces=[],ring=[];
  for(const face of solid.faces){
   const out=[];
   face.forEach((a,i)=>{
    const b=face[(i+1)%face.length];
    if(inside(a))out.push(a);
    if(inside(a)!==inside(b)){const t=(at-a[k])/(b[k]-a[k]),q=a.map((v,m)=>v+t*(b[m]-v));out.push(q);ring.push(q);}
   });
   if(out.length>=3)faces.push(out);
  }
  if(ring.length>=3){
   const [u,v]=[0,1,2].filter(m=>m!==k),c=[u,v].map(m=>ring.reduce((s,p)=>s+p[m],0)/ring.length);
   ring.sort((p,q)=>Math.atan2(p[v]-c[1],p[u]-c[0])-Math.atan2(q[v]-c[1],q[u]-c[0]));
   const face=ring.filter((p,i)=>{const q=ring[(i+1)%ring.length];return Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])>1;});
   if(face.length>=3){face.cap=true;faces.push(face);}
  }
  return hull(faces,solid.item,solid.part);
 }
 const shown=item=>!state.off.has(item.id)&&!state.offStatus.has(item.status);
 function collect(){
  let list=[];
  const only=selectedConcrete?.parts&&focusField.value==='only'?new Set(selectedConcrete.parts):null;
  for(const item of items)if(shown(item))for(const part of item.parts)if(!only||only.has(part))list.push(...part.solids);
  if(state.low)list=list.map(s=>clip(s,2,state.level,true)).filter(Boolean);
  if(cutState.enabled){
   const {axis,position,thickness,side}=cutState;
   if(side!=='more')list=list.map(s=>clip(s,axis,side==='less'?position:position+thickness/2,true)).filter(Boolean);
   if(side!=='less')list=list.map(s=>clip(s,axis,side==='more'?position:position-thickness/2,false)).filter(Boolean);
  }
  return list;
 }
 /* 二叉空间分割：任何视角都能得到正确的前后遮挡次序 */
 function partition(list){
  if(!list.length)return null;
  if(list.length===1)return {leaf:list[0]};
  let best=null;
  for(let k=0;k<3;k++){
   for(const at of new Set(list.flatMap(s=>[s.lo[k],s.hi[k]]))){
    let less=0,more=0,cost=0;
    for(const s of list){if(s.hi[k]<=at)less++;else if(s.lo[k]>=at)more++;else cost+=s.faces?200:6;}
    if(!less&&!more||(!less||!more)&&!cost)continue;
    if((less===0||more===0)&&cost<6)continue;
    const score=cost+Math.abs(less-more)*.6+(less&&more?0:40);
    if(!best||score<best.score)best={score,k,at};
   }
  }
  if(!best)return {stack:list};
  const {k,at}=best,a=[],b=[];
  for(const s of list){
   if(s.hi[k]<=at)a.push(s);else if(s.lo[k]>=at)b.push(s);
   else if(s.faces){a.push(clip(s,k,at,true));b.push(clip(s,k,at,false));}
   else{
    const l={...s,hi:[...s.hi],caps:(s.caps||[]).filter(c=>c!=='+'+k)},m={...s,lo:[...s.lo],caps:(s.caps||[]).filter(c=>c!=='-'+k)};
    l.hi[k]=at;m.lo[k]=at;a.push(l);b.push(m);
   }
  }
  return {k,less:partition(a),more:partition(b)};
 }
 /* 只画构件真实的棱线，不画内部拼接缝 */
 function trueEdges(solid,near){
  const e=1,edges={};
  for(let k=0;k<3;k++){
   const [u,v]=[0,1,2].filter(m=>m!==k);
   for(const su of [0,1])for(const sv of [0,1]){
    const a=su?solid.hi[u]:solid.lo[u],b=sv?solid.hi[v]:solid.lo[v],t0=solid.lo[k],t1=solid.hi[k];
    const touch=near.filter(s=>s.lo[u]<=a+e&&s.hi[u]>=a-e&&s.lo[v]<=b+e&&s.hi[v]>=b-e&&s.lo[k]<t1&&s.hi[k]>t0);
    const cuts=[...new Set([t0,t1,...touch.flatMap(s=>[s.lo[k],s.hi[k]]).filter(t=>t>t0&&t<t1)])].sort((x,y)=>x-y);
    const segments=[];
    for(let i=0;i+1<cuts.length;i++){
     const t=(cuts[i]+cuts[i+1])/2;
     const q=[[-e,-e],[e,-e],[e,e],[-e,e]].map(([du,dv])=>touch.some(s=>s.lo[k]<t&&s.hi[k]>t&&s.lo[u]<a+du&&s.hi[u]>a+du&&s.lo[v]<b+dv&&s.hi[v]>b+dv));
     const n=q.filter(Boolean).length;
     if(n===1||n===3||n===2&&q[0]===q[2]){
      const last=segments[segments.length-1];
      if(last&&last[1]===cuts[i])last[1]=cuts[i+1];else segments.push([cuts[i],cuts[i+1]]);
     }
    }
    edges[k+''+su+sv]=segments.map(range=>range.map(t=>{const p=[0,0,0];p[k]=t;p[u]=a;p[v]=b;return p;}));
   }
  }
  return edges;
 }
 function faceList(solid,near){
  if(solid.faces){
   const centre=[0,1,2].map(k=>(solid.lo[k]+solid.hi[k])/2);
   return solid.faces.map(points=>{
    const [a,b,c]=points,u=b.map((v,i)=>v-a[i]),v=c.map((w,i)=>w-a[i]);
    let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
    const size=Math.hypot(...n)||1;n=n.map(x=>x/size);
    if(n.reduce((s,x,i)=>s+x*(a[i]-centre[i]),0)<0)n=n.map(x=>-x);
    return {points,n,cap:!!points.cap,edges:points.map((p,i)=>[p,points[(i+1)%points.length]])};
   });
  }
  const {lo,hi}=solid,edge=trueEdges(solid,near),faces=[];
  for(let k=0;k<3;k++)for(const side of [0,1]){
   const [u,v]=[0,1,2].filter(m=>m!==k);
   const points=[[0,0],[1,0],[1,1],[0,1]].map(([a,b])=>{const p=[0,0,0];p[k]=side?hi[k]:lo[k];p[u]=a?hi[u]:lo[u];p[v]=b?hi[v]:lo[v];return p;});
   const n=[0,0,0];n[k]=side?1:-1;
   const pick=(axis,other,at)=>{const m=[0,1,2].filter(x=>x!==axis);return edge[axis+''+(m[0]===k?side:at)+(m[1]===k?side:at)]||[];};
   faces.push({points,n,cap:!!solid.caps?.includes((side?'+':'-')+k),edges:[...pick(u,v,0),...pick(u,v,1),...pick(v,u,0),...pick(v,u,1)]});
  }
  return faces;
 }
 let tree=null,treeKey='';
 function rebuild(){
  const key=[state.low?state.level:'',[...state.off],[...state.offStatus],cutState.enabled?[cutState.axis,cutState.position,cutState.thickness,cutState.side]:'',
   selectedConcrete&&focusField.value==='only'?selectedConcrete.parts?.map(p=>p.zh):''].join('|');
  if(tree!==null&&key===treeKey)return;
  treeKey=key;
  const solids=collect(),groups=new Map();
  for(const s of solids){if(!groups.has(s.item))groups.set(s.item,[]);groups.get(s.item).push(s);}
  tree=partition(solids)||{};
  (function visit(node){
   if(!node)return;
   for(const s of node.leaf?[node.leaf]:node.stack||[])s.faceList=faceList(s,groups.get(s.item));
   visit(node.less);visit(node.more);
  })(tree);
 }

 /* ---------- 绘制 ---------- */
 const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
 const mix=(c,to,t)=>c.map((v,i)=>v+(to[i]-v)*t);
 const css=c=>'rgb('+c.map(Math.round).join(',')+')';
 const paints=new Map();
 function fill(item,face,selected){
  const key=item.id+'|'+face.n.map(v=>v.toFixed(1))+'|'+(face.cap?1:0)+'|'+(selected?1:0);
  if(paints.has(key))return paints.get(key);
  let c=rgb(selected?'#45c8f2':STATUS[item.status].color);
  const tint=selected?0:TINT[item.id]||0;
  c=tint>0?mix(c,[255,255,255],tint):mix(c,[20,24,34],-tint);
  const [x,y,z]=face.n,light=z>.3?1:z<-.3?.45:.62+.2*Math.abs(x);
  c=mix([14,20,30],c,light);
  if(face.cap)c=mix(c,[255,255,255],.45);
  const value=css(c);paints.set(key,value);return value;
 }
 let visibleFaces=[];
 // 正视图的深度方向与轴测相反，这里统一成“小的在前”
 const facing=project=>mode==='iso'?project:q=>{const p=project(q);p[2]=-p[2];return p;};
 function draw(source,path){
  const project=facing(source);
  rebuild();
  screenConcreteFaces=[];screenConcreteEdges=null;visibleFaces=[];
  const origin=project([0,0,0])[2],slope=[0,1,2].map(k=>{const p=[0,0,0];p[k]=1000;return project(p)[2]-origin;});
  const chosen=selectedConcrete?.parts?new Set(selectedConcrete.parts):null;
  const light=document.documentElement.dataset.theme==='light';
  ctx.save();ctx.globalAlpha=1;ctx.lineJoin='round';ctx.lineCap='round';
  const paintSolid=solid=>{
   const selected=!!chosen?.has(solid.part);
   for(const face of solid.faceList){
    if(face.n[0]*slope[0]+face.n[1]*slope[1]+face.n[2]*slope[2]>=-1e-6)continue;
    const points=face.points.map(q=>project(q)),color=fill(solid.item,face,selected);
    const entry={box:solid.part.box,points,part:solid.part,face,x0:Math.min(...points.map(p=>p[0])),x1:Math.max(...points.map(p=>p[0])),y0:Math.min(...points.map(p=>p[1])),y1:Math.max(...points.map(p=>p[1]))};
    screenConcreteFaces.push(entry);visibleFaces.push(entry);
    ctx.fillStyle=ctx.strokeStyle=color;ctx.lineWidth=.8;
    ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill();ctx.stroke();
    if(face.edges.length){
     ctx.strokeStyle=selected?'#eafaff':light?'#22303c':'#0c1622';ctx.lineWidth=selected?1.8:face.cap?1.5:1;
     for(const [a,b] of face.edges){path([project(a),project(b)]);ctx.stroke();}
    }
   }
  };
  (function walk(node){
   if(!node)return;
   if(node.leaf)return paintSolid(node.leaf);
   if(node.stack)return node.stack.forEach(paintSolid);
   if(node.k===undefined)return;
   const [far,near]=slope[node.k]>0?[node.more,node.less]:[node.less,node.more];
   walk(far);walk(near);
  })(tree);
  // 选中的构件被挡住时，用亮色透出轮廓
  if(chosen){
   const veil=light?'rgba(20,132,186,.30)':'rgba(69,200,242,.30)';
   (function walk(node){
    if(!node)return;
    for(const solid of node.leaf?[node.leaf]:node.stack||[])if(chosen.has(solid.part))for(const face of solid.faceList){
     if(face.n[0]*slope[0]+face.n[1]*slope[1]+face.n[2]*slope[2]>=-1e-6)continue;
     ctx.fillStyle=veil;ctx.beginPath();face.points.forEach((q,i)=>{const p=project(q);i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.closePath();ctx.fill();
     ctx.strokeStyle=light?'#0b6a93':'#9be9ff';ctx.lineWidth=1.5;
     for(const [a,b] of face.edges){path([project(a),project(b)]);ctx.stroke();}
    }
    walk(node.less);walk(node.more);
   })(tree);
  }
  ctx.restore();
 }
 function hit(x,y){
  let best=null,nearest=Infinity;
  for(const f of visibleFaces){
   if(x<f.x0||x>f.x1||y<f.y0||y>f.y1)continue;
   const depth=polygonDepthAt(f.points,x,y);
   if(depth!==null&&depth<nearest){nearest=depth;best=f.box;}
  }
  return best;
 }

 /* ---------- 名称与标高 ---------- */
 const font=(size,weight=600)=>weight+' '+size+'px "Microsoft YaHei","PingFang SC",system-ui,sans-serif';
 const shortName=part=>L(part.en,part.zh).split(' · ')[0].replace(/（.*?）|\s*\(.*?\)/g,'');
 const metres=z=>(z>0?'+':z<0?'−':'±')+(Math.abs(z)/1000).toFixed(3);
 function tone(){
  const light=document.documentElement.dataset.theme==='light';
  return light?{bg:'rgba(255,255,255,.93)',text:'#12243a',level:'#8a3a00',line:'#3a4b5b'}:{bg:'rgba(10,20,32,.88)',text:'#f2f7fb',level:'#ffd98a',line:'#c6d8e4'};
 }
 function labels(w,h,taken){
  const small=w<700,size=small?10:12,colors=tone(),placed=taken,byPart=new Map();
  for(const f of visibleFaces){if(!byPart.has(f.part))byPart.set(f.part,[]);byPart.get(f.part).push(f);}
  const area=f=>(f.x1-f.x0)*(f.y1-f.y0);
  const top=small?8:62,bottom=h-8;
  ctx.save();ctx.textBaseline='middle';ctx.textAlign='left';
  const attempt=(part,force)=>{
   const faces=byPart.get(part);if(!faces)return false;
   const name=shortName(part),level=L(part.lvEn??part.item.lvEn,part.lvZh??part.item.lvZh);
   ctx.font=font(size);const wn=ctx.measureText(name).width;
   ctx.font=font(size-1,500);const wl=level?ctx.measureText(level).width+6:0;
   const bw=wn+wl+15,bh=size+8;
   for(const face of faces.sort((a,b)=>area(b)-area(a)).slice(0,5)){
    const n=face.points.length,anchor=[0,1,2].map(k=>face.points.reduce((s,p)=>s+p[k],0)/n);
    const [ax,ay,az]=anchor;
    if(ax<4||ax>w-4||ay<top||ay>bottom)continue;
    if(!force&&visibleFaces.some(f=>f!==face&&ax>=f.x0&&ax<=f.x1&&ay>=f.y0&&ay<=f.y1&&(polygonDepthAt(f.points,ax,ay)??Infinity)<az-2))continue;
    const roomy=face.x1-face.x0>bw*1.5&&face.y1-face.y0>bh*2.2;
    const offsets=[...(roomy?[[0,0]]:[]),[0,-24],[44,-28],[-44,-28],[0,26],[bw/2+18,0],[-bw/2-18,0],[60,-58],[-60,-58],[0,-56],[60,40],[-60,40]];
    for(const [dx,dy] of offsets){
     const x=ax+dx-bw/2,y=ay+dy-bh/2,box=[x,y,x+bw,y+bh];
     if(box[0]<4||box[2]>w-4||box[1]<top||box[3]>bottom)continue;
     if(placed.some(p=>box[0]<p[2]+3&&box[2]>p[0]-3&&box[1]<p[3]+2&&box[3]>p[1]-2))continue;
     placed.push(box);
     ctx.strokeStyle=colors.line;ctx.lineWidth=1;
     if(dx||dy){ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(ax+dx,ay+dy);ctx.stroke();ctx.beginPath();ctx.arc(ax,ay,2.3,0,7);ctx.fillStyle=colors.line;ctx.fill();}
     ctx.fillStyle=colors.bg;ctx.beginPath();ctx.rect(x,y,bw,bh);ctx.fill();
     ctx.fillStyle=STATUS[part.item.status].color;ctx.fillRect(x,y,4,bh);
     ctx.fillStyle=colors.text;ctx.font=font(size);ctx.fillText(name,x+9,y+bh/2+.5);
     if(level){ctx.fillStyle=colors.level;ctx.font=font(size-1,500);ctx.fillText(level,x+9+wn+6,y+bh/2+.5);}
     return true;
    }
   }
   return false;
  };
  const done=new Set(),order=[...items].sort((a,b)=>rank(a)-rank(b));
  if(selectedConcrete?.parts)for(const part of selectedConcrete.parts.slice(0,1))if(attempt(part,true))done.add(part);
  for(const item of order)for(const part of item.id==='plinth'?item.parts:item.parts.filter(p=>byPart.has(p))){
   if(done.has(part))continue;
   if(attempt(part)){done.add(part);if(item.id!=='plinth')break;}
  }
  // 同类构件默认只标两个，放大后再多标，避免挤成一片
  const limit=zoom<1.3?(small?1:2):zoom<2.6?4:99;
  for(const item of order){
   let n=item.parts.filter(p=>done.has(p)).length;
   for(const part of item.parts)if(n<limit&&!done.has(part)&&attempt(part)){done.add(part);n++;}
  }
  ctx.restore();
 }
 const RANK=['roof','para','S1','GB1','W1','screed','plinth','pit','cable','drain','sense','fuel','ramp','ac','colC2','colC3','RB2A','RB1','RB2','RB1A','RB3','F2','F3','F1','stub'];
 const rank=item=>RANK.indexOf(item.id);
 function ruler(project,w,h){
  if(['top','bottom'].includes(mode))return [];
  const small=w<700,size=small?10:11.5,colors=tone(),topZ=state.low?state.level:8050;
  let corner=null;
  for(const x of [-1900,12400])for(const y of [-1500,14100]){const p=project([x,y,0]);if(!corner||p[0]<corner.p[0])corner={x,y,p};}
  const at=z=>project([corner.x,corner.y,z]);
  const rows=data.levels.filter(([z])=>z<=topZ).map(([z,zh,en])=>({z,text:small?metres(z):metres(z)+' '+L(en,zh)}));
  if(state.low)rows.push({z:state.level,text:small?metres(state.level):metres(state.level)+' '+L('Cut plane','剖切面'),cut:true});
  rows.sort((a,b)=>b.z-a.z);
  const gap=size+3.5;
  ctx.save();ctx.font=font(size,500);ctx.textBaseline='middle';
  const textWidth=Math.max(...rows.map(r=>ctx.measureText(r.text).width));
  rows.forEach(r=>{r.p=at(r.z);r.y=r.p[1];});
  if(Math.abs(rows[0].p[1]-rows[rows.length-1].p[1])<30){ctx.restore();return [];}
  for(let pass=0;pass<40;pass++)for(let i=1;i<rows.length;i++){
   const lack=gap-(rows[i].y-rows[i-1].y);if(lack>0){rows[i-1].y-=lack/2;rows[i].y+=lack/2;}
  }
  const staff=rows[0].p[0],left=staff-24-textWidth>=2,tx=left?staff-22:staff+22;
  ctx.textAlign=left?'right':'left';ctx.strokeStyle=colors.line;ctx.lineWidth=1.4;
  ctx.beginPath();ctx.moveTo(...rows[0].p.slice(0,2));ctx.lineTo(...rows[rows.length-1].p.slice(0,2));ctx.stroke();
  const taken=[];
  for(const r of rows){
   const sign=left?-1:1;
   ctx.strokeStyle=r.cut?'#67cdf0':colors.line;ctx.lineWidth=r.cut?1.6:1;
   ctx.beginPath();ctx.moveTo(staff-sign*4,r.p[1]);ctx.lineTo(staff+sign*5,r.p[1]);ctx.lineTo(staff+sign*15,r.y);ctx.lineTo(staff+sign*19,r.y);ctx.stroke();
   const width=ctx.measureText(r.text).width,x0=left?tx-width:tx;
   ctx.fillStyle=colors.bg;ctx.fillRect(x0-2,r.y-gap/2+.5,width+4,gap-1);
   ctx.fillStyle=r.cut?(document.documentElement.dataset.theme==='light'?'#0b6a93':'#8fe0ff'):colors.text;ctx.fillText(r.text,tx,r.y+.5);
   taken.push([x0-2,r.y-gap/2,x0+width+2,r.y+gap/2]);
  }
  ctx.restore();return taken;
 }
 function annotate(source,w,h){
  const project=facing(source);
  const taken=[...gridBubbles];
  const legend=byId('concreteLegend'),view=canvas.getBoundingClientRect();
  if(legend?.offsetWidth){const r=legend.getBoundingClientRect();taken.push([r.left-view.left,r.top-view.top,r.right-view.left,r.bottom-view.top]);}
  if(state.ruler)taken.push(...ruler(project,w,h));
  if(state.labels)labels(w,h,taken);
 }

 /* ---------- 菜单、清单、工程量 ---------- */
 const fmt=v=>v.toFixed(1),el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 const totals=()=>{
  const sum={};let all=0;
  for(const key of Object.keys(STATUS))sum[key]={vol:0,count:0};
  for(const item of items){sum[item.status].vol+=item.vol;sum[item.status].count+=item.count;all+=item.vol;}
  return {sum,all};
 };
 const redraw=()=>{measureFrame=null;schedule();};
 function reframe(){
  const [lo,hi]=active()?[full.lo,[full.hi[0],full.hi[1],state.low?Math.max(state.level,0):full.hi[2]]]:REBAR.bounds;
  modelBounds=[[...lo],[...hi]];
  const centre=active()?lo.map((v,k)=>(v+hi[k])/2):REBAR.center;
  centre.forEach((v,k)=>modelOrbitCenter[k]=v);
 }
 function menu(){
  const nav=byId('sceneMenu');nav.setAttribute('aria-label',L('What to show','显示内容'));
  const tabs=el('div','scene-tabs'),sub=el('div','scene-sub');
  const add=(host,text,on,act)=>{const b=el('button','',text);b.type='button';b.setAttribute('aria-pressed',String(on));b.onclick=act;host.append(b);};
  add(tabs,L('Rebar','钢筋'),!active(),()=>set({scene:'rebar'}));
  add(tabs,L('Concrete outline','混凝土轮廓'),active(),()=>set({scene:'concrete'}));
  if(active()){
   add(sub,L('Whole building','全部混凝土'),!state.low,()=>set({low:false}));
   add(sub,L('Below '+metres(state.level)+' m',metres(state.level).replace(/00$/,'')+' m 以下'),state.low,()=>set({low:true}));
  }else for(const [id,en,zh] of [['all','All','全部'],['GB','Ground beams','地梁 GB1'],['S','Slab','底板 S1'],['W','Wall','墙 W1']])
   add(sub,L(en,zh),state.scope===id,()=>set({scope:id}));
  nav.replaceChildren(tabs,sub);
 }
 function legend(){
  const {sum,all}=totals(),box=byId('concreteLegend');
  box.replaceChildren(...Object.entries(STATUS).map(([key,s])=>{
   const row=el('div'),i=el('i');i.style.background=s.color;
   row.append(i,el('span','',L(s.en,s.zh)),el('b','',fmt(sum[key].vol)+' m³'),el('span','',Math.round(sum[key].vol/all*100)+'%'));return row;
  }));
  if(window.innerWidth<=700){byId('concreteSummary').textContent=L('Concrete '+fmt(all)+' m³ in total','混凝土共 '+fmt(all)+' m³');return;}
  byId('concreteSummary').textContent=L('Concrete '+fmt(all)+' m³ · cast '+fmt(sum.done.vol)+' · preparing '+fmt(sum.doing.vol)+' · not done '+fmt(sum.todo.vol)+' m³',
   '混凝土共 '+fmt(all)+' m³ · 已浇筑 '+fmt(sum.done.vol)+' · 正在准备 '+fmt(sum.doing.vol)+' · 未做 '+fmt(sum.todo.vol)+' m³');
 }
 const check=(on,act,label)=>{const c=el('input');c.type='checkbox';c.checked=on;c.onchange=()=>act(c.checked);if(label)c.setAttribute('aria-label',label);return c;};
 const toggle=(set,key,on)=>{on?set.delete(key):set.add(key);refresh();};
 function panel(){
  const host=byId('concretePanel'),{sum,all}=totals(),top=host.closest('aside').scrollTop;
  const nodes=[el('h2','',L('Progress and quantities','进度与工程量'))];
  for(const [key,s] of Object.entries(STATUS)){
   const row=el('label','status-row'),i=el('i','sw');i.style.background=s.color;
   row.append(check(!state.offStatus.has(key),on=>toggle(state.offStatus,key,on),L('Show ','显示')+L(s.en,s.zh)),i,el('span','',L(s.en+' · '+sum[key].count,s.zh+' '+sum[key].count+' 件')),el('b','',fmt(sum[key].vol)+' m³'),el('span','',Math.round(sum[key].vol/all*100)+'%'));
   nodes.push(row);
  }
  nodes.push(el('p','note',L('Total '+fmt(all)+' m³. Status as reported on 23-Dec-2026.','合计 '+fmt(all)+' m³。进度按 12-23 现场情况填写。')));
  nodes.push(el('h3','',L('Horizontal cut','水平剖切')));
  const line=el('div','cut-line'),range=el('input'),out=el('output','',metres(state.level));
  range.type='range';range.min=-1800;range.max=8000;range.step=50;range.value=state.level;range.setAttribute('aria-label',L('Cut level','剖切标高'));
  range.oninput=()=>{state.level=Number(range.value);state.low=true;out.textContent=metres(state.level);cutBox.checked=true;reframeKeep();menu();redraw();};
  const cutBox=check(state.low,on=>set({low:on}),L('Show only below the cut','只看剖切面以下'));
  line.append(cutBox,range,out);nodes.push(line,el('p','note',L('Tick to show only the concrete below this level. Drag to change it.','勾选后只显示这个标高以下的混凝土，拖动可改标高。')));
  const opts=el('div','opts');
  for(const [key,en,zh] of [['labels','Names','名称标注'],['ruler','Levels','标高标尺']]){const l=el('label');l.append(check(state[key],on=>{state[key]=on;redraw();}),L(en,zh));opts.append(l);}
  const g=el('label');g.append(check(flags.grid,on=>{flags.grid=on;const box=byId('toggle-grid');if(box)box.checked=on;redraw();}),L('Grid axes','轴线'));opts.append(g);nodes.push(opts);
  for(const [cat,en,zh] of GROUPS){
   const list=items.filter(i=>i.cat===cat);
   nodes.push(el('h3','',L(en,zh)+' · '+fmt(list.reduce((s,i)=>s+i.vol,0))+' m³'));
   for(const item of list){
    const row=el('div','member-row'),i=el('i','sw'),name=el('button');name.type='button';i.style.background=STATUS[item.status].color;
    name.append(L(item.en,item.zh),el('small','',[item.count+' '+L(item.unitEn,item.unit),L(item.sizeEn,item.size),L(STATUS[item.status].en,STATUS[item.status].zh),item.bbs?L('BBS issued','料单已出'):L('no BBS','料单未出')].filter(Boolean).join(' · ')));
    name.onclick=()=>{if(selectedConcrete===item.box)clearSelection();else{state.off.delete(item.id);state.offStatus.delete(item.status);selectConcrete(item.box);if(touchPanel==='layers')setTouchPanel('');}refresh();};
    row.classList.toggle('on',selectedConcrete?.item===item);
    row.append(check(!state.off.has(item.id),on=>toggle(state.off,item.id,on),L('Show ','显示')+L(item.en,item.zh)),i,name,el('b','',item.vol.toFixed(2)));nodes.push(row);
   }
  }
  nodes.push(el('h3','',L('Not modelled','没有建进模型的')));
  for(const text of [
   L('No structural drawing yet: diesel tank base, tank canopy column bases, ladder base, ramp side walls.','没有结构图：柴油罐基础、罐棚柱基础、爬梯基础、坡道挡墙。'),
   L('To be detailed by ourselves: canopies, mid-door beams, lintels.','我们自己补做法：雨篷、门上中间梁、过梁。'),
   L('Not concrete, or outside the building: block walls above +0.500, steel monorail, roof falls screed, external pits.','不是混凝土或在室外：+0.500 以上砌块墙、单轨吊钢梁、屋面找坡层、室外井坑。'),
   L('Volumes exclude blinding and GLSM backfill. Rebar of ground beams, slab and wall: 9.213 t.','体积不含垫层和 GLSM 换填。地梁、底板、墙的钢筋共 9.213 t。')])nodes.push(el('p','note',text));
  host.replaceChildren(...nodes);host.closest('aside').scrollTop=top;
 }
 function details(){
  const box=selectedConcrete,badge=byId('selectionCount');if(!box)return;
  setOrbitTarget([]);
  const item=box.item,s=STATUS[item.status],vol=box.parts.reduce((t,p)=>t+p.vol,0);
  const span=[0,1,2].map(k=>box.hi[k]-box.lo[k]),size=box.parts.length===1&&item.id!=='W1'?'X '+mm.format(span[0])+' × Y '+mm.format(span[1])+' × Z '+mm.format(span[2])+' mm':L(item.sizeEn,item.size);
  const lines=[L(s.en,s.zh)+' · '+(box.parts.length>1?item.count+' '+L(item.unitEn,item.unit)+' · ':'')+vol.toFixed(2)+' m³',
   L('Level ','标高 ')+metres(box.lo[2])+L(' to ',' 到 ')+metres(box.hi[2])+' m'];
  badge.replaceChildren();badge.classList.remove('is-expanded');badge.hidden=false;
  const main=el('div','selection-main'),text=el('span','selection-summary',box.label),actions=el('div','selection-actions');
  text.setAttribute('role','status');text.style.setProperty('--selection-color',s.color);
  actions.append(selectionClearButton());main.append(text,actions);badge.append(main);
  for(const line of lines){const small=el('small','',line);small.style.display='block';badge.append(small);}
  const nodes=[el('strong','',box.label)];
  for(const line of [...lines,size,item.bbs?L('BBS issued','钢筋料单已出'):L('No BBS yet','钢筋料单未出'),L(item.noteEn,item.noteZh),item.ref])if(line)nodes.push(el('p','note',line));
  picked.replaceChildren(...nodes);
 }
 function refresh(){
  document.body.dataset.scene=state.scene;menu();legend();panel();redraw();
 }
 function reframeKeep(){const old=[...modelOrbitCenter];reframe();if(orbitPivot===modelOrbitCenter||old.every((v,k)=>orbitPivot[k]===v))orbitPivot=modelOrbitCenter;}
 function set(next){
  const before=state.scene+state.low;
  Object.assign(state,next);
  clearSelection();
  if(before!==state.scene+state.low){
   if(before.slice(0,-5)!==state.scene&&!before.startsWith(state.scene)){cutState.enabled=false;byId('cutEnabled').checked=false;explode.value=0;}
   reframe();
   flags.concrete=active()||byId('toggle-concrete').checked;
   setView(mode==='iso'?'iso':mode);
  }
  refresh();
 }
 const PREFIX={GB:key=>key.startsWith('GB'),S:key=>key.startsWith('S'),W:key=>key.startsWith('W')};
 const inScope=mark=>state.scope==='all'||PREFIX[state.scope](mark)||selectionMarks().has(mark);
 function start(){
  const query=new URLSearchParams(location.search);
  for(const node of [byId('cutEnabled').closest('.section'),picked])node.classList.add('scene-keep');
  new MutationObserver(()=>{refresh();if(active()&&selectedConcrete)details();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang','data-theme']});
  focusField.addEventListener('change',redraw);
  reframe();orbitPivot=modelOrbitCenter;
  if(query.get('scene')==='concrete')set({scene:'concrete',low:query.get('cut')==='1'});
  else if(['GB','S','W'].includes(query.get('part')))set({scope:query.get('part')});
  else refresh();
 }
 return {active,inScope,draw,hit,annotate,details,panel,start,state,items};
})();

