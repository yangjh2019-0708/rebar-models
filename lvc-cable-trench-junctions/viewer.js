
'use strict';
const cfg=window.VIEWER_CONFIG;
const features=cfg.features;
const recordCount=r=>features.setQuantities?r.totalCount:r.count;
const cutState={enabled:false,axis:1,position:cfg.cutY,thickness:150,side:'slice'};
const viewNames={front:'前视 · 沿 +Y',back:'后视 · 沿 −Y',left:'左视 · 沿 +X',right:'右视 · 沿 −X',bottom:'仰视 · 沿 +Z'};
let savedSections=[];
function selectionMarks(){return multiMarks.size?new Set(multiMarks):new Set(matchingMarks(markField.value));}
function selectionBars(){
 return [...selectionMarks()].flatMap(mark=>markIndex.get(mark)||[]);
}

const variant=Number(new URLSearchParams(location.search).get('variant'))||0;
const side=String(variant),sign=1,phases={[cfg.phase]:true};
const model={marks:{},faces:[],plates:[],deleted:{},meta:{count:0,length_m:0,tonnes:0}};
let edgeX=0,depth=0;
for(const [i,part] of junctions.entries()){
 if(variant && variant!==i+1)continue;
 const translate=([x,y,z])=>[x+edgeX,y,z];
 for(const [key,item] of Object.entries(part.marks)){
  for(const piece of item.pieces)piece.points=piece.points.map(translate);
  model.marks[key]=item;
  model.meta.count+=recordCount(item.record);
  model.meta.length_m+=recordCount(item.record)*item.record.length/1000;
  model.meta.tonnes+=item.weight;
 }
 for(const field of ['faces','plates'])model[field].push(...part[field].map(f=>f.map(translate)));
 Object.assign(model.deleted,part.deleted);
 depth=Math.max(depth,part.depth);
 edgeX+=part.width+800;
}
model.marks=Object.fromEntries(Object.entries(model.marks).sort((a,b)=>a[1].record.row-b[1].record.row));
model.meta.marks=Object.keys(model.marks).length;
model.top=edgeX-800;model.end=depth;
const midX=model.top/2,sectionX=cfg.sectionX,boxBounds=[cfg.boundsX??[0,model.top],cfg.boundsY??[0,depth],cfg.boundsZ];
const groups=[{id:'concrete',name:'混凝土',color:'#a1b8cf'}];
const palette=['#48cde0','#b49af6','#6fd0b8','#ef9452','#ffd95a','#fb9d96'];
for(const v of Object.values(model.marks))if(!groups.some(g=>g.id===v.id))groups.push({id:v.id,name:v.label,color:palette[(groups.length-1)%palette.length]});
const specs=model.marks;
const seriesPrefixes=cfg.series??[...new Set(Object.keys(specs).filter(k=>/[A-Z]$/.test(k)).map(k=>k.slice(0,-1)))];
const series=new Map(), seriesOf=new Map();
for(const prefix of seriesPrefixes){
 const allowed=features.wideSeries?/^[A-Z]{1,2}$/:/^[A-Z]$/;
 const members=Object.keys(specs).filter(mark=>mark.startsWith(prefix)&&allowed.test(mark.slice(prefix.length)));
 members.sort(features.wideSeries?(a,b)=>a.length-b.length||(a<b?-1:1):undefined);
 if(!members.length)continue;
 const suffixes=members.map(mark=>mark.slice(prefix.length));
 const contiguous=features.alwaysSeriesRange||suffixes.every((letter,i)=>(letter.length>1||letter.charCodeAt(0)===suffixes[0].charCodeAt(0)+i));
 const suffix=contiguous&&suffixes.length>1?suffixes[0]+'–'+suffixes.at(-1):suffixes.join(', ');
 series.set(prefix,{members,label:prefix+' ('+suffix+')'});
 for(const mark of members)seriesOf.set(mark,prefix);
}
const selectionLabel=mark=>series.get(mark)?.label??mark;
const groupedMarks=marks=>[...new Set(marks.map(mark=>seriesOf.get(mark)??mark))];
function dimensionRange(values){
 const low=Math.min(...values),high=Math.max(...values);
 return low===high?mm.format(low):mm.format(low)+'–'+mm.format(high);
}
function seriesDimensions(group){
 return specs[group.members[0]].record.dims.map((value,i)=>
  dimensionRange(group.members.map(mark=>specs[mark].record.dims[i])));
}
function locateMark(mark){
 if(viewerNavigation){viewerNavigation.select([mark],{showAll:true});return;}
 const members=matchingMarks(mark);
 if(!markAllowedInSolo(mark))setLayers(()=>true);
 for(const member of members){
  const id=specs[member].id;
  flags[id]=true;
  document.getElementById('toggle-'+id).checked=true;
  hiddenMarks.delete(member);
 }
 updateHiddenControl();
 applySelection(new Set([mark]));
}

const activeSpec=mark=>specs[mark];
const len=(a,b)=>Math.hypot(...b.map((v,i)=>v-a[i]));

function matchingMarks(mark){
 return series.get(mark)?.members??(markIndex.has(mark)?[mark]:[]);
}
function auditStatus(mark){
 const group=markIndex.get(mark)||[];
 if(!group.some(bar=>bar.warning))return {text:''};
 return {text:'有位置、保护层或净距提示。'};
}
function auditRefresh(){
 const list=document.getElementById('auditList');
 list.replaceChildren();
 const heading=document.createElement('p');
 heading.className='note important';
 heading.textContent='编号 '+Object.keys(specs).length+' · 模型 '+bars.length+' 根';
 list.append(heading);
 for(const mark of groupedMarks(Object.keys(specs))){
  const seriesGroup=series.get(mark);
  if(seriesGroup){
   const row=document.createElement('div');
   row.className='audit-row';
   row.dataset.series=mark;
   const select=document.createElement('button');
   select.textContent=seriesGroup.label;
   select.onclick=()=>locateMark(mark);
   const details=document.createElement('details');
   const summary=document.createElement('summary');
   summary.textContent='分项编号';
   details.append(summary,seriesMembers(seriesGroup));
   row.append(select,details);
   list.append(row);
   continue;
  }
  const spec=specs[mark];
  const bbs=spec.record;
  const row=document.createElement('div');
  row.className='audit-row';
  const button=document.createElement('button');
  button.textContent=mark;
  button.onclick=()=>{
   if(!markAllowedInSolo(mark))setLayers(()=>true);
   if(!flags[spec.id]){
    flags[spec.id]=true;
    document.getElementById('toggle-'+spec.id).checked=true;
   }
   hiddenMarks.delete(mark);
   updateHiddenControl();
   applySelection(new Set([mark]));
  };
  const info=document.createElement('div');
  info.className='note';
  info.textContent='BBS '+bbs.count+' × '+bbs.members+' = '+bbs.totalCount+' · 模型 '+spec.pieces.length+' 根';
  const sizes=document.createElement('div');
  sizes.className='note';
  sizes.textContent='BBS 外包 '+bbs.dims.map((value,i)=>mm.format(value)).join(' / ')+' mm';
  const length=document.createElement('div');
  length.className='note';
  length.textContent='模型中心线长度 '+mm.format(spec.centerlineLength)+' mm';
  row.append(button,info,sizes,length);
  list.append(row);
 }
 for(const [mark,bbs] of Object.entries(model.deleted)){
  const row=document.createElement('div');
  row.className='audit-row';
  const label=document.createElement('strong');
  label.textContent=mark;
  const status=document.createElement('div');
  status.className='note';
  status.textContent=recordCount(bbs)+' 根 · 已取消';
  row.append(label,status);
  list.append(row);
 }
}
function sectionProfile(project,path,k,position){
 ctx.lineWidth=1.3;
 ctx.strokeStyle='#8ee5ff82';
 const tolerance=1e-7;
 for(const face of faces){
  const dist=face.map(p=>p[k]-position);
  if(dist.every(d=>Math.abs(d)<tolerance)){
   path([...face,face[0]].map(p=>project(p)));
   ctx.stroke();
   continue;
  }
  const hits=[];
  const addHit=p=>{if(!hits.some(q=>len(p,q)<tolerance))hits.push(p);};
  for(let i=0;i<face.length;i++){
   const j=(i+1)%face.length;
   const a=face[i], b=face[j], da=dist[i], db=dist[j];
   if(Math.abs(da)<tolerance)addHit(a);
   if(da*db<0)addHit(a.map((v,axis)=>v+(b[axis]-v)*da/(da-db)));
  }
  if(hits.length>1){
   path(hits.map(p=>project(p)));
   ctx.stroke();
  }
 }
}
function drawCutConcrete(project,path){
 if(cutState.side==='slice'){sectionProfile(project,path,cutState.axis,cutState.position);return;}
 ctx.lineWidth=1.05;ctx.strokeStyle='#a7c3d686';
 for(const edge of edges)for(let i=1;i<edge.length;i++){
  const p=clipSegment(edge[i-1],edge[i]);if(!p)continue;
  path(p.map(q=>project(q)));ctx.stroke();
 }
 sectionProfile(project,path,cutState.axis,cutState.position);
}
const minBarGap=1;
const sub3=(a,b)=>a.map((v,i)=>v-b[i]);
const dot3=(a,b)=>a.reduce((sum,v,i)=>sum+v*b[i],0);
let clearanceReview;
function build(){
 bars=[];markIndex.clear();
 faces=model.faces.concat(document.getElementById("plates").checked?model.plates:[]);
 edges=concreteEdges();
 for(const [mark,spec] of Object.entries(specs)){
  const rec=spec.record;
  const group=spec.pieces.map((piece,i)=>({
   phase:piece.phase,id:spec.id,mark,diameter:rec.diameter,points:piece.points,bendRadius:rec.bendRadius,piece:i+1,
   ref:[rec.row,rec.length],warning:piece.cover_warning?'保护层或边界异常，见审计报告':'',minCover:piece.min_cover
  }));
  markIndex.set(mark,group);
  bars.push(...group);
 }
 document.getElementById('clearanceStatus').textContent='保护层按结构图与料表复核。';
 document.getElementById('summary').textContent=model.meta.marks+' 组 · '+model.meta.count+' 根 · '+model.meta.length_m.toFixed(3)+' m · '+model.meta.tonnes.toFixed(3)+' t';
 refreshMarks();auditRefresh();syncMeasurementControls();schedule();
}

function clipSegment(a,b){
 if(!cutState.enabled)return [a,b];
 const {axis:k,position:c,thickness:t,side}=cutState;
 const low=side==='less'?-Infinity:side==='more'?c:c-t/2;
 const high=side==='more'?Infinity:side==='less'?c:c+t/2;
 const d=b[k]-a[k];
 if(Math.abs(d)<1e-9)return a[k]>=low&&a[k]<=high?[a,b]:null;
 const u=(low-a[k])/d,v=(high-a[k])/d;
 const lo=Math.max(0,Math.min(u,v)),hi=Math.min(1,Math.max(u,v));
 if(lo>hi)return null;
 return [lo,hi].map(t=>a.map((x,i)=>x+(b[i]-x)*t));
}
function initReviewUI(){
 const el=id=>document.getElementById(id);
 const limits=()=>boxBounds[cutState.axis];
 function sync(){
  const [a,b]=limits();cutState.position=Math.max(a,Math.min(b,Number(cutState.position)||0));
  for(const id of ['cutPosition','cutSlider']){el(id).min=a;el(id).max=b;el(id).value=cutState.position;}
  el('cutEnabled').checked=cutState.enabled;el('cutAxis').value=String(cutState.axis);el('cutSide').value=cutState.side;el('cutThickness').value=cutState.thickness;
  el('cutInfo').textContent='法向 '+['X','Y','Z'][cutState.axis]+'，位置 '+cutState.position+' mm；'+(cutState.side==='slice'?'薄层厚 '+cutState.thickness+' mm':'保留半空间')+'。剖切图仅在本次打开期间保留；不是已审核施工详图。';schedule();
 }
 el('cutEnabled').onchange=()=>{cutState.enabled=el('cutEnabled').checked;sync();};
 el('cutAxis').onchange=()=>{cutState.axis=Number(el('cutAxis').value);cutState.position=[sectionX,cfg.cutY,cfg.cutZ][cutState.axis];sync();};
 for(const id of ['cutPosition','cutSlider'])el(id).oninput=()=>{cutState.position=Number(el(id).value);cutState.enabled=true;sync();};
 el('cutThickness').oninput=()=>{cutState.thickness=Math.max(1,Math.min(12600,Number(el('cutThickness').value)||1));sync();};
 el('cutSide').onchange=()=>{cutState.side=el('cutSide').value;sync();};
 el('cutFace').onclick=()=>{cutState.enabled=true;explode.value=0;setView(['right','front','top'][cutState.axis]);sync();};
 el('cutClear').onclick=()=>{cutState.enabled=false;sync();};
 el('direction').onchange=()=>setView(el('direction').value);
 function choices(){el('savedCuts').replaceChildren(option('','选择已保存剖切图'),...savedSections.map((s,i)=>option(String(i),s.name)));}
 el('cutSave').onclick=()=>{savedSections.push({...cutState,enabled:true,name:el('cutName').value.trim()||['X','Y','Z'][cutState.axis]+'='+cutState.position});choices();el('savedCuts').value=String(savedSections.length-1);};
 el('savedCuts').onchange=()=>{const s=savedSections[Number(el('savedCuts').value)];if(el('savedCuts').value===''||!s)return;Object.assign(cutState,{enabled:true,axis:s.axis,position:s.position,thickness:s.thickness,side:s.side});setView(['right','front','top'][cutState.axis]);explode.value=0;sync();};
 el('cutDelete').onclick=()=>{if(el('savedCuts').value==='')return;savedSections.splice(Number(el('savedCuts').value),1);choices();};
 choices();sync();
}


const canvas=document.getElementById('view'), ctx=canvas.getContext('2d');
const touchScene=document.querySelector('.scene');
const reviewMain=document.querySelector('main');
const compactLayout=matchMedia('(max-width: 1050px)');
const panelButtons={
 views:document.getElementById('openViews'),
 layers:document.getElementById('openLayers'),
 frame:document.getElementById('openFrame'),
 measure:document.getElementById('openMeasure')
};
let touchPanel='',frameMode='replace';
function setTouchPanel(panel){
 touchPanel=panel;
 touchScene.dataset.panel=panel;
 reviewMain.toggleAttribute('data-drawer-open',panel==='layers');
 document.getElementById('framePanel').hidden=panel!=='frame';
 for(const [name,button] of Object.entries(panelButtons)){
  button.setAttribute('aria-expanded',String(name===panel));
  button.setAttribute('aria-pressed',String(name===panel||(name==='measure'&&!!measureMode.value)));
 }
}
function selectionClearButton(){
 const button=document.createElement('button');
 button.type='button';button.className='selection-clear';button.textContent='取消选择';button.onclick=clearSelection;
 return button;
}
const flags=Object.fromEntries(groups.map(g=>[g.id,true]));
const layers=document.getElementById('layers'), picked=document.getElementById('picked');
const explode=document.getElementById('explode');
const markField=document.getElementById('barMark'), pieceField={value:''}, focusField=document.getElementById('focusMode');
const markIndex=new Map();
let bars=[],edges=[],faces=[],screenBars=[],drawPending=false,solo=null;
const hiddenMarks=new Set(),barColors=new Map(),multiMarks=new Set();
function concreteEdges(){
 if(features.plateEdges)return junctions[0].edges.concat(document.getElementById('plates').checked?junctions[0].plateEdges:[]);
 return faces.map(f=>f.concat([f[0]]));
}
const modelOrbitCenter=[cfg.orbitX??midX,cfg.orbitY??depth/2,cfg.orbitZ];
let orbitPivot=modelOrbitCenter,orbitOffset=[0,0,0];
let yaw=-0.42,pitch=0.56,zoom=1,panX=0,panY=0,mode='iso';
function segmentDistance(a,b,c,d){
 const u=sub3(b,a),v=sub3(d,c),w=sub3(a,c);
 const uu=dot3(u,u),vv=dot3(v,v),uv=dot3(u,v),uw=dot3(u,w),vw=dot3(v,w);
 const clamp=t=>Math.max(0,Math.min(1,t));
 const candidates=[[0,clamp(vw/(vv||1))],[1,clamp((vw+uv)/(vv||1))],[clamp(-uw/(uu||1)),0],[clamp((uv-uw)/(uu||1)),1]];
 const det=uu*vv-uv*uv;
 if(det>1e-10*uu*vv){
  const t=(uv*vw-vv*uw)/det, q=(uu*vw-uv*uw)/det;
  if(t>=0&&t<=1&&q>=0&&q<=1)candidates.push([t,q]);
 }
 return Math.min(...candidates.map(([t,q])=>Math.hypot(...w.map((x,i)=>x+t*u[i]-q*v[i]))));
}
function barSegments(points){
 return points.slice(1).map((b,i)=>{
  const a=points[i];
  return {a,b,min:a.map((v,k)=>Math.min(v,b[k])),max:a.map((v,k)=>Math.max(v,b[k]))};
 });
}
function clearanceGap(a,b){
 const radii=(a.diameter+b.diameter)/2, limit=radii+minBarGap;
 let gap=Infinity;
 for(const x of a.segments)for(const y of b.segments){
  if(x.min.some((n,k)=>n>y.max[k]+limit||y.min[k]>x.max[k]+limit))continue;
  gap=Math.min(gap,segmentDistance(x.a,x.b,y.a,y.b)-radii);
 }
 return gap;
}
const order=Object.fromEntries(groups.map((g,i)=>[g.id,i]));
const move=Object.fromEntries(groups.map((g,i)=>[g.id,i-5]));
function basis(){
 if(['front','back','left','right','bottom'].includes(mode))return q=>{
  const x=q[0]-midX,y=q[1]-depth/2,z=q[2]+cfg.viewOffsetZ;
  if(mode==='front')return [x,-z,-y];if(mode==='back')return [-x,-z,y];
  if(mode==='left')return [-y,-z,-x];if(mode==='right')return [y,-z,x];return [x,y,-z];
 };
 if(mode==='top')return q=>[q[0]-midX,depth/2-q[1],-q[2]];
 if(mode==='a')return q=>[q[0]-midX,-(q[2]+cfg.viewOffsetZ),-q[1]];
 if(mode==='b')return q=>[q[1]-depth/2,-(q[2]+cfg.viewOffsetZ),-q[0]];
 const c=Math.cos(yaw),s=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 return ([x,y,z])=>{
  x-=orbitPivot[0];y-=orbitPivot[1];z-=orbitPivot[2];
  const u=c*x-s*y,v=s*x+c*y;
  return [u+orbitOffset[0],-cp*z-sp*v+orbitOffset[1],cp*v-sp*z+orbitOffset[2]];
 };
}
function schedule(){
 if(!drawPending){drawPending=true;requestAnimationFrame(()=>{drawPending=false;draw();});}
}
const measureMode=document.getElementById('measureMode');
const measureResult=document.getElementById('measureResult');
let measureHover=null;
let measureFrame=null, measurePoints=[], measureGeometry=null;
const measureCount={linear:2,aligned:2,angle:3};
function clearMeasurement(){
 measurePoints=[];measureGeometry=null;measureResult.textContent='';schedule();
}
function measurementEnabled(){return mode!=='iso'&&!Number(explode.value);}
function syncMeasurementControls(){
 const enabled=measurementEnabled();measureMode.disabled=!enabled;
 document.getElementById('measureClear').disabled=!enabled;
 measureMode.title=enabled?'在当前画面平面取点测量，自动吸附':'三维视角或分层展开时不可测量';
 if(!enabled){measureMode.value='';measurePoints=[];measureGeometry=null;measureHover=null;measureResult.textContent='';}
 const active=!!measureMode.value;
 touchScene.dataset.measuring=String(active);
 panelButtons.measure.disabled=!enabled;
 panelButtons.measure.title=enabled?'平面测量':'请先切换到剖面或正投影视图';
 panelButtons.measure.setAttribute('aria-pressed',String(active||touchPanel==='measure'));
 if(!enabled&&touchPanel==='measure')setTouchPanel('');
}
measureMode.onchange=()=>{
 clearMeasurement();syncMeasurementControls();
 if(touchPanel==='measure'&&measureMode.value)setTouchPanel('');
 schedule();
};

document.getElementById('measureClear').onclick=clearMeasurement;
function measurement(kind,points){
 const [a,b,c]=points;const distance=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
 if(kind==='linear'||kind==='aligned')return {value:distance(a,b),line:[a,b]};
 if(kind==='angle'){
  if(distance(a,b)<1e-6||distance(b,c)<1e-6)return null;
  const t=Math.atan2(a[1]-b[1],a[0]-b[0]),u=Math.atan2(c[1]-b[1],c[0]-b[0]);
  const sweep=Math.atan2(Math.sin(u-t),Math.cos(u-t));
  return {value:Math.abs(sweep)*180/Math.PI,unit:'°',line:points,center:b,rad:Math.min(distance(a,b),distance(b,c))*.28,start:t,sweep};
 }
 return null;
}
function snapMeasure(x,y,frame){
 let px=x,py=y,best=11;
 {
  const lines=[...(features.arc?barSnaps:screenBars),...frame.concrete];
  for(const {a,b,ends} of lines)for(const q of ends||[a,b]){
   const d=Math.hypot(x-q[0],y-q[1]);if(d<best){best=d;[px,py]=q;}
  }
  if(best===11)for(const {a,b} of lines){
   const dx=b[0]-a[0],dy=b[1]-a[1],norm=dx*dx+dy*dy;
   const t=norm?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/norm)):0;
   const q=[a[0]+dx*t,a[1]+dy*t],d=Math.hypot(x-q[0],y-q[1]);
   if(d<best){best=d;[px,py]=q;}
  }
 }
 return best<11?[px,py]:null;
}
function measureAt(x,y){
 const frame=measureFrame,kind=measureMode.value;
 if(!frame?.valid||!measurementEnabled()||!measureCount[kind])return;
 if(measurePoints.length===measureCount[kind]){measurePoints=[];measureGeometry=null;}
 const [px,py]=snapMeasure(x,y,frame)||[x,y];
 measurePoints.push([(px-frame.x)/frame.scale,(py-frame.y)/frame.scale]);
 if(measurePoints.length===measureCount[kind]){
  measureGeometry=measurement(kind,measurePoints);
  measureResult.textContent=measureGeometry?mm.format(measureGeometry.value)+(measureGeometry.unit||' mm'):'取点无法确定尺寸，请重新取点。';
 }else measureResult.textContent='已取 '+measurePoints.length+' 点，请取下一点。';
 schedule();
}
function paintMeasurement(frame){
 syncMeasurementControls();
 canvas.style.cursor=measureMode.value&&frame.valid?'crosshair':'';
 if(!measureMode.value)return;
 if(!frame.valid){measureResult.textContent='请切换到正投影视图，并关闭分层展开。';return;}
 if(!measureResult.textContent)measureResult.textContent=measureMode.value==='angle'?'依次点第一条边、角顶点、第二条边。':'在当前画面取两个点，测量两点间平面距离；方框表示已吸附。';
 const screen=([x,y])=>[frame.x+x*frame.scale,frame.y+y*frame.scale];
 ctx.save();ctx.strokeStyle=ctx.fillStyle=(window.RebarPresentation?.paint("#ffe27a")??"#ffe27a");ctx.lineWidth=2;
 if(measureGeometry?.line){
  const [first,...rest]=measureGeometry.line.map(screen);
  ctx.beginPath();ctx.moveTo(...first);for(const q of rest)ctx.lineTo(...q);ctx.stroke();
 }
 if(measureGeometry?.center){
  const {center,rad,start,sweep}=measureGeometry;
  ctx.beginPath();ctx.arc(...screen(center),rad*frame.scale,start,start+sweep,sweep<0);ctx.stroke();
 }
 if(measureHover&&(!pointers.size||drag?.kind==='touch-measure')){
  const hit=snapMeasure(...measureHover,frame);
  if(hit)ctx.strokeRect(hit[0]-5,hit[1]-5,10,10);
 }
 for(const q of measurePoints){ctx.beginPath();ctx.arc(...screen(q),4,0,2*Math.PI);ctx.fill();}
 ctx.restore();
}

let outlineSelected=false,outlineSegments=[],outlineFaces=[];
function navigationFrame(w,h){
 const unit=['b','left','right'].includes(mode)?Math.min((w-50)/(cfg.viewWidth??(depth+cfg.widthPadding)),(h-120)/cfg.viewHeight):Math.min((w-45)/(model.top+1900),(h-115)/(mode==='iso'?depth+cfg.isoPadding:depth+700));
 const scale=unit*zoom, transform=basis();
 const project=(q,shift=0)=>{
  const t=transform([q[0],q[1],q[2]+shift]);
  return [w/2+panX+t[0]*scale,h*.52+panY+t[1]*scale,t[2]];
 };
 return {scale,project};
}
function draw(){
 outlineSegments=[];outlineFaces=[];
 const w=canvas.clientWidth,h=canvas.clientHeight;
 if(w===0||h===0)return;
 const dpr=window.RebarPresentation?.pixelRatio()??Math.min(devicePixelRatio||1,2);
 if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
 }
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
 ctx.globalAlpha=selectionMarks().size?.52:1;
 const {scale,project}=navigationFrame(w,h);
 const viewKey=[mode,cutState.enabled,cutState.axis,cutState.position,cutState.thickness,cutState.side,explode.value].join('|');
 if(measureFrame&&measureFrame.key!==viewKey)clearMeasurement();
 const frame={key:viewKey,valid:mode!=='iso'&&!Number(explode.value)&&scale>0,scale,x:w/2+panX,y:h*.52+panY,concrete:[]};
 const path=(pts)=>{
  ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(const q of pts.slice(1))ctx.lineTo(q[0],q[1]);
 };
 const concretePath=pts=>{
  for(let i=1;i<pts.length;i++)outlineSegments.push([pts[i-1],pts[i]]);
  if(measureMode.value&&frame.valid)for(let i=1;i<pts.length;i++)frame.concrete.push({a:pts[i-1],b:pts[i]});
  path(pts);
 };
 if(flags.concrete&&!cutState.enabled){
  ctx.lineWidth=1;
  ctx.strokeStyle=(window.RebarPresentation?.paint("#b0c8ddae")??"#b0c8ddae");
  if(mode==='a'||mode==='b'){
   sectionProfile(project,concretePath,mode==='a'?1:0,mode==='a'?cfg.sectionY:sectionX);
  }else{
  for(const f of faces){
   const face=f.map(q=>project(q));outlineFaces.push(face);path(face);ctx.closePath();ctx.fillStyle=model.plates.includes(f)?'#bcdcea36':'#9ebdda12';ctx.fill();
  }
  ctx.strokeStyle=(window.RebarPresentation?.paint("#b0c8dd80")??"#b0c8dd80");
  for(const edge of edges){concretePath(edge.map(q=>project(q)));ctx.stroke();}
  ctx.strokeStyle=(window.RebarPresentation?.paint("#d9a96b")??"#d9a96b");
  }
 }
 if(flags.concrete&&cutState.enabled)drawCutConcrete(project,concretePath);
 if(outlineSelected&&flags.concrete){ctx.beginPath();ctx.strokeStyle=(window.RebarPresentation?.paint("#fff09e")??"#fff09e");ctx.lineWidth=2;for(const [a,b] of outlineSegments){ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);}ctx.stroke();}
 ctx.globalAlpha=1;
 screenBars=[];if(features.arc)barSnaps.length=0;
 const sectionAxis=cutState.enabled?cutState.axis:mode==='a'?1:mode==='b'?0:null;
 const sectionAt=cutState.enabled?cutState.position:mode==='a'?cfg.sectionY:sectionX;
 const planeFacing=sectionAxis!==null&&(
  sectionAxis===0&&['left','right','b'].includes(mode)||
  sectionAxis===1&&['front','back','a'].includes(mode)||
  sectionAxis===2&&['top','bottom'].includes(mode));
 const focus=selectionMarks();
 const presentationFrame=window.RebarPresentation;
 const stride=presentationFrame?.stride(bars.length)??1;
 const separation=Number(explode.value)*12;
 const warn=document.getElementById('showWarnings').checked;
 let index=0;
 for(const bar of bars){
  if(phases[bar.phase]===false)continue;
  if(stride>1&&index++%stride&&!focus.has(bar.mark))continue;
  if(!focus.has(bar.mark)&&(!flags[bar.id]||hiddenMarks.has(bar.mark)))continue;
  if((focus.size||outlineSelected)&&!focus.has(bar.mark)&&focusField.value==='only')continue;
  const shift=separation*move[bar.id];
  if(features.arc&&barOutside(bar,q=>project(q,shift),scale,w,h))continue;
  const line=features.arc?barLine(bar,scale):bar.points,ink=features.arc?line.ink:line;
  if(features.arc&&measureMode.value)barSnap(bar,line,q=>project(q,shift),cutState.enabled&&clipSegment,sectionAxis,sectionAt,planeFacing);
  const pts=sectionAxis===null?ink.map(q=>project(q,shift)):null;
  for(let i=1;i<line.length;i++){
   const from=line[i-1],to=line[i];
   const clipped=pts?null:clipSegment(from,to);
   if(!cutState.enabled&&(mode==='a'||mode==='b')){
    const delta=to[sectionAxis]-from[sectionAxis];
    if(Math.abs(delta)<1e-8){
     if(Math.abs(from[sectionAxis]-sectionAt)>bar.diameter/2)continue;
    }else{
     const t=(sectionAt-from[sectionAxis])/delta;
     if(t<0||t>1)continue;
     const q=project(from.map((v,k)=>v+(to[k]-v)*t),shift);
     screenBars.push({bar,a:q,b:q,depth:q[2],sectionRadius:bar.diameter*scale/2});
     continue;
    }
   }
   if(!pts&&!clipped)continue;
   const inked=pts?null:features.arc?clipSegment(ink[i-1],ink[i]):clipped,a=pts?pts[i-1]:inked&&project(inked[0],shift),b=pts?pts[i]:inked&&project(inked[1],shift);
   if(planeFacing){
    const delta=to[sectionAxis]-from[sectionAxis];
    const t=delta?(sectionAt-from[sectionAxis])/delta:-1;
    if(t>=0&&t<=1){
     const q=project(from.map((v,k)=>v+(to[k]-v)*t),shift);
     screenBars.push({bar,a:q,b:q,depth:q[2],sectionRadius:bar.diameter*scale/2});
    }
    if(a&&Math.hypot(b[0]-a[0],b[1]-a[1])<1e-6)continue;
   }
   if(!a||(features.arc&&ink[i-1]===ink[i]))continue;
   const margin=Math.max(8,bar.diameter*scale+4);
   if(Math.max(a[0],b[0])<-margin||Math.min(a[0],b[0])>w+margin||Math.max(a[1],b[1])<-margin||Math.min(a[1],b[1])>h+margin)continue;
   screenBars.push({bar,a,b,depth:(a[2]+b[2])/2,half:features.arc?bar.diameter*scale/2:0});
  }
 }
 screenBars.sort((a,b)=>Number(focus.has(a.bar.mark))-Number(focus.has(b.bar.mark))||b.depth-a.depth);
 ctx.lineCap='round';
 const batches=stride>1?new Map():null;
 for(const {bar,a,b,sectionRadius} of screenBars){
  const highlighted=focus.has(bar.mark);
  const muted=focus.size&&!highlighted;
  if(features.arc&&highlighted)barFaintEnd(ctx);
  ctx.globalAlpha=muted?.14:1;
  const color=viewerNavigation?.color(bar.mark)||(muted?'#a5afbc':warn&&bar.warning?'#ff665f':(barColors.get(bar.mark)||groups[order[bar.id]].color));
  ctx.strokeStyle=presentationFrame?.ink(color,highlighted)??color;ctx.lineWidth=features.arc?Math.max(mode==='iso'?.8:0,bar.diameter*scale):
   mode==='iso'?Math.max(1.05,Math.min(4,bar.diameter*scale*.92)):bar.diameter*scale;
  if(highlighted&&!sectionRadius)ctx.lineWidth=features.arc?Math.max(ctx.lineWidth,1.35):
   Math.max(ctx.lineWidth*1.2,Math.min(2.5,Math.max(1.35,scale*65)));
  if(sectionRadius){
   // Keep the filled disk to scale. A light outline makes small sections visible at overview zoom.
   ctx.fillStyle=ctx.strokeStyle;ctx.beginPath();ctx.arc(a[0],a[1],sectionRadius,0,2*Math.PI);ctx.fill();
   ctx.globalAlpha*=.55;ctx.lineWidth=Math.min(2,sectionRadius*1.5);ctx.stroke();
  }
  else if(features.arc&&muted&&!batches)barFaint(ctx,bar,a,b);
  else if(batches&&!highlighted){
    const key=color+'|'+ctx.lineWidth+'|'+ctx.globalAlpha;
    let batch=batches.get(key);
    if(!batch){
     batch={path:new Path2D(),color:ctx.strokeStyle,width:ctx.lineWidth,alpha:ctx.globalAlpha};
     batches.set(key,batch);
    }
    batch.path.moveTo(a[0],a[1]);batch.path.lineTo(b[0],b[1]);
   }else{
    if(batches&&batches.size)presentationFrame.flush(ctx,batches);
    ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
   }
 }
 if(batches?.size)presentationFrame.flush(ctx,batches);
 if(features.arc)barFaintEnd(ctx);
 ctx.globalAlpha=1;
 measureFrame=frame;paintMeasurement(frame);
   const label=document.getElementById('sceneLabel');
 const prefix=mode==='a'?'Y = '+cfg.sectionY+' mm':mode==='b'?''+'X = '+sectionX+' mm':mode==='top'?cfg.topLabel:cfg.isoLabel;
 const statusText=(viewNames[mode]||prefix)+(cutState.enabled?' · 剖切 '+['X','Y','Z'][cutState.axis]+'='+cutState.position+' mm':'')+(Number(explode.value)?' · 分层展开，非实际标高':'');
 if(label.dataset.rawStatus!==statusText){label.dataset.rawStatus=statusText;label.textContent=statusText;}
 drawAxes(project,w,h);
 paintSelectionWindow();
 
}
function drawAxes(project,w,h){
 window.RebarPresentation?.drawGizmo(ctx,canvas,w,h,basis());
}
function option(value,label){
 const o=document.createElement('option');o.value=value;o.textContent=label;return o;
}
function refreshMarks(){
 const ordered=[...markIndex.keys()];
 markField.replaceChildren(option('','全部编号'),...groupedMarks(ordered).flatMap(mark=>{
   const group=series.get(mark);
   if(!group)return [option(mark,mark)];
   const options=document.createElement('optgroup');
   options.label=group.label;
   options.append(...group.members.map(member=>option(member,member)));
   return [option(mark,group.label),options];
  }));
 multiMarks.clear();
 markField.value='';
 refreshPieces();
 updateSoloButtons();
}
function refreshPieces(){pieceField.value='';}
const mm=new Intl.NumberFormat('zh-CN',{maximumFractionDigits:1});
function dimensions(bar){
 return bar.points.slice(1).map((p,i)=>Math.hypot(...p.map((v,axis)=>v-bar.points[i][axis])));
}
function seriesMembers(group){
 const list=document.createElement('ul');
 list.className='series-members';
 const varying=seriesDimensions(group).map((value,i)=>value.includes('–')?i:-1).filter(i=>i>=0);
 for(const mark of group.members){
  const row=document.createElement('li');
  const button=document.createElement('button');
  button.textContent=mark;
  button.onclick=()=>locateMark(mark);
  const dims=specs[mark].record.dims;
  const sizes=document.createElement('span');
  sizes.textContent=varying.map(i=>'ABCDE'[i]+' '+mm.format(dims[i])).join(' / ')+(varying.length?' mm':'');
  row.append(button,sizes);
  list.append(row);
 }
 return list;
}
// Shape card display only: stretch short legs and hooks so they read at card size.
// Labels keep the real BBS values; the 3D model and the schedule are unchanged.
function cardStretch(xy,points,W,H,dims){
 const n=xy.length;if(n<2)return xy;
 // Labels follow the BBS order; turn the drawing round when the model runs the other way.
 if(dims&&dims.length===n-1&&points&&points.length===n){
  const m=points.slice(1).map((p,i)=>Math.hypot(...p.map((v,k)=>v-points[i][k])));
  const err=d=>d.reduce((t,x,i)=>t+Math.abs(Math.log(Math.max(1,m[i])/Math.max(1,+x||1))),0);
  if(err([...dims].reverse())<err(dims)*.7-.05){xy.reverse();points=[...points].reverse();}
 }
 if(n<3)return xy;
 const pts=points&&points.length===n?points:null;
 const v3=i=>pts[i+1].map((v,k)=>v-pts[i][k]);
 const mm=pts?xy.slice(1).map((_,i)=>Math.hypot(...v3(i))):null;
 const turn=(i,j)=>{const a=v3(i),b=v3(j),la=Math.hypot(...a),lb=Math.hypot(...b);
  return la&&lb?Math.acos(Math.max(-1,Math.min(1,(a[0]*b[0]+a[1]*b[1]+a[2]*b[2])/la/lb)))*180/Math.PI:0;};
 // Pieces of a bend drawn as a polyline arc stay as they are.
 const arc=i=>!!pts&&i>0&&i<n-2&&mm[i]<80&&turn(i-1,i)<60&&turn(i,i+1)<60;
 const seg=xy.slice(1).map((q,i)=>[q[0]-xy[i][0],q[1]-xy[i][1]]);
 // A leg pointing straight out of the card plane is drawn on a 45° oblique.
 if(pts){const span=[0,1,2].map(k=>Math.max(...pts.map(p=>p[k]))-Math.min(...pts.map(p=>p[k]))),w=span.indexOf(Math.min(...span));
  seg.forEach((d,i)=>{if(Math.hypot(d[0],d[1])<.01&&mm[i]>1){const g=Math.sign(v3(i)[w])||1;seg[i]=[.01*Math.SQRT1_2*g,-.01*Math.SQRT1_2*g];}});}
 const len=seg.map(s=>Math.hypot(s[0],s[1]));
 const box=a=>{const x=a.map(q=>q[0]),y=a.map(q=>q[1]);return [Math.min(...x),Math.max(...x),Math.min(...y),Math.max(...y)];};
 const b0=box(xy),cx=(b0[0]+b0[1])/2,cy=(b0[2]+b0[3])/2;
 const Wl=Math.max(W,b0[1]-b0[0]),Hl=Math.max(H,b0[3]-b0[2]);
 const want=22;
 if(!len.some((l,i)=>l>.005&&l<want&&!arc(i)))return xy;
 let out=xy,s=1,m=want;
 for(let k=0;k<4;k++){
  out=[[0,0]];
  seg.forEach((d,i)=>{const l=len[i],f=l>.005&&l<m&&!arc(i)?m/l:1,p=out[i];out.push([p[0]+d[0]*f,p[1]+d[1]*f]);});
  const b=box(out);s=Math.min(1,Wl/Math.max(1e-6,b[1]-b[0]),Hl/Math.max(1e-6,b[3]-b[2]));
  if(m*s>=want-2||m>=40)break;
  m=Math.min(40,want/s);
 }
 const b=box(out),ox=(b[0]+b[1])/2,oy=(b[2]+b[3])/2;
 out.forEach((q,i)=>{xy[i]=[cx+(q[0]-ox)*s,cy+(q[1]-oy)*s];});
 return xy;
}
function drawSelectionShape(badge,bar,seriesGroup){
 const lengths=dimensions(bar);
 const record=specs[bar.mark].record;
 const outside=record.dims;
 const english=document.documentElement.lang==='en';
 const labels=seriesGroup?seriesDimensions(seriesGroup):outside.map(d=>mm.format(d));
 const points=bar.points;
 const limits=axis=>[Math.min(...points.map(p=>p[axis])),Math.max(...points.map(p=>p[axis]))];
 const spans=[0,1,2].map(axis=>{const [a,b]=limits(axis);return b-a;});
 const [u,v]=[0,1,2].sort((a,b)=>spans[b]-spans[a]).slice(0,2).sort((a,b)=>a-b);
 const scale=Math.min(146/Math.max(1,spans[u]),80/Math.max(1,spans[v]));
 const mid=axis=>limits(axis).reduce((a,b)=>a+b)/2;
 const xy=points.map(p=>[(p[u]-mid(u))*scale,-(p[v]-mid(v))*scale]);
 cardStretch(xy,points,146,80,outside);
 const make=(tag,attrs)=>{const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,val] of Object.entries(attrs))el.setAttribute(k,val);return el;};
 const svg=make('svg',{role:'img','aria-label':english?'Bar shape and BBS outside dimensions in millimetres':'钢筋形状及 BBS 外包尺寸，单位毫米'});
 // Measure with the same font even when the mobile popup is collapsed.
 svg.style.cssText='position:fixed;visibility:hidden;pointer-events:none';
 document.body.append(svg);
 const barLine=make('polyline',{points:xy.map(q=>q.join(',')).join(' '),fill:'none',stroke:'#8ee5ff','stroke-width':2.5,'stroke-linejoin':'round'});
 svg.append(barLine);
 const boxes=[];
 const overlaps=(a,b)=>a.x<b.x+b.width+5&&a.x+a.width+5>b.x&&a.y<b.y+b.height+5&&a.y+a.height+5>b.y;
 labels.forEach((value,i)=>{
  const [a,b]=[xy[i],xy[i+1]];
  const vertical=Math.abs(b[1]-a[1])>Math.abs(b[0]-a[0]);
  const x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;
  const label=make('text',{'text-anchor':'middle',fill:'#f2f7ff','font-family':'system-ui','font-weight':700,'font-size':14,stroke:'#101c2b','stroke-width':3,'paint-order':'stroke'});
  label.textContent=value;
  svg.append(label);
  const measured=label.getBBox();
  const direction=(vertical?x:y)>0?1:-1;
  const offset=(vertical?measured.width:measured.height)/2+8;
  let dx=0,dy=0,box;
  for(let lane=0;;lane++){
   const distance=direction*(offset+lane*18);
   dx=x+(vertical?distance:0);
   dy=y+(vertical?0:distance);
   box={x:dx+measured.x,y:dy-measured.height/2,width:measured.width,height:measured.height};
   if(!boxes.some(other=>overlaps(box,other)))break;
  }
  label.setAttribute('x',dx);
  label.setAttribute('y',dy-measured.y-measured.height/2);
  if(Math.abs(dx-x)+Math.abs(dy-y)>offset+1||Math.hypot(b[0]-a[0],b[1]-a[1])<24){
   svg.insertBefore(make('line',{x1:x,y1:y,x2:dx,y2:dy,stroke:'#8295aa','stroke-width':.7}),barLine);
  }
  boxes.push(box);
 });
 const bounds=svg.getBBox();
 const padding=6;
 svg.setAttribute('viewBox',[bounds.x-padding,bounds.y-padding,bounds.width+2*padding,bounds.height+2*padding].join(' '));
 svg.setAttribute('width',bounds.width+2*padding);
 svg.setAttribute('height',bounds.height+2*padding);
 svg.removeAttribute('style');
 const summary=document.createElement('small');
 summary.className='selection-bbs';
 const length=seriesGroup?dimensionRange(seriesGroup.members.map(mark=>specs[mark].record.length)):mm.format(record.length);
 summary.textContent=(english?'BBS outside · ':'BBS 外包 · ')+labels.join(' / ')+' mm · '+(english?'Bar length ':'单根长 ')+length+' mm';
 const centerline=document.createElement('small');
 centerline.className='selection-centerline';
 centerline.textContent=(english?'Model centerline · ':'模型中心线 · ')+lengths.map(d=>mm.format(d)).join(' / ')+' mm · '+mm.format((features.recordCenterline?specs[bar.mark]?.centerlineLength:null)??lengths.reduce((a,b)=>a+b,0))+' mm';
 badge.append(window.BBSShape?.draw(bar.mark,{members:seriesGroup?.members,english:document.documentElement.lang==='en',replace:svg})||svg,summary);
 badge.append(centerline);
 if(seriesGroup)badge.append(seriesMembers(seriesGroup));
}
function setOrbitTarget(group){
 const points=group.length?group.flatMap(b=>b.points):bars.flatMap(b=>b.points).concat(edges.flat());
 const target=points.length?[0,1,2].map(k=>(Math.min(...points.map(p=>p[k]))+Math.max(...points.map(p=>p[k])))/2):modelOrbitCenter;
 if(mode==='iso'){const projected=basis()(target);orbitPivot=target;orbitOffset=projected;}else{orbitPivot=target;orbitOffset=[0,0,0];}
}
function showPick(bar){
 const countBadge=document.getElementById("selectionCount");
 const selectedGroup=bar?selectionBars():[];
 setOrbitTarget(selectedGroup);
 const seriesGroup=series.get(markField.value);
 const specs=[...new Set(selectedGroup.map(b=>"T"+b.diameter))].join(" / ");
 countBadge.replaceChildren();
 countBadge.classList.remove('is-expanded','is-series');
 countBadge.hidden=!selectedGroup.length;
 if(selectedGroup.length){
  const main=document.createElement('div');
  main.className='selection-main';
  const summary=document.createElement('span');
  summary.className='selection-summary';
  summary.setAttribute('role','status');
  summary.textContent=selectionLabel(markField.value)+" · "+specs+" · 共 "+selectedGroup.length+" 根";
  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.className='selection-toggle';
  toggle.textContent=document.documentElement.lang==='en'?'Dimensions':'尺寸';
  toggle.setAttribute('aria-controls','selectionShape');
  toggle.setAttribute('aria-expanded','false');
  toggle.onclick=()=>{
   const expanded=countBadge.classList.toggle('is-expanded');
   toggle.setAttribute('aria-expanded',String(expanded));
   toggle.textContent=document.documentElement.lang==='en'?(expanded?'Collapse':'Dimensions'):(expanded?'收起':'尺寸');
  };
  const shape=document.createElement('div');
  shape.id='selectionShape';
  shape.className='selection-shape';
  const actions=document.createElement('div');
  actions.className='selection-actions';
  actions.append(toggle,selectionClearButton());
  main.append(summary,actions);
  countBadge.append(main,shape);
  drawSelectionShape(shape,bar,seriesGroup);
 }
 if(!bar){picked.textContent='选择 Bar Mark，或点击模型中的单根钢筋。';schedule();return;}
 if(seriesGroup){
  countBadge.classList.add('is-series');
  const title=document.createElement('strong');
  title.textContent=seriesGroup.label;
  picked.replaceChildren(title,seriesMembers(seriesGroup));
  schedule();
  return;
 }
 const group=markIndex.get(bar.mark);
 const heading=document.createElement('strong');
 heading.textContent=bar.mark+' · '+groups[order[bar.id]].name;
 const details=document.createElement('p');details.className='note';
 const allPieces=pieceField.value==='';
 const length=ds=>ds.reduce((a,b)=>a+b,0);
 const arcLength=b=>(features.recordCenterline?activeSpec(b.mark)?.centerlineLength:null)??length(dimensions(b));
 const lengths=group.map(arcLength);
 const min=Math.min(...lengths),max=Math.max(...lengths);
 const range=(a,b)=>Math.abs(a-b)<0.05?mm.format(a):mm.format(a)+'–'+mm.format(b);
 const axis={mergedU:0,B2:1,T1:0,T2:1,links:0,wallH:2}[bar.id];
 let spacing='';
 if(group.length>1&&axis!==undefined){
  const pos=group.map(b=>b.points[0][axis]).sort((a,b)=>a-b);
  const steps=pos.slice(1).map((x,i)=>x-pos[i]);
  if(steps.every(x=>x>0.01))spacing=' · 模型间距 '+range(Math.min(...steps),Math.max(...steps))+' mm';
 }
 details.textContent='Ø'+bar.diameter+' · 模型 '+group.length+cfg.countLabel+spacing+'。'+
  (allPieces?'模型中心线长度 '+range(min,max)+' mm。':'第 '+bar.piece+' 根中心线长度 '+mm.format(arcLength(bar))+' mm。');
 const segments=document.createElement('p');segments.className='note';
 segments.textContent=(allPieces?'第 '+bar.piece+' 根各直段（首尾含折段）':'各直段（首尾含折段）')+' '+dimensions(bar).map(d=>mm.format(d)).join(' / ')+' mm。';
 const outside=document.createElement('p');outside.className='note';
 if(bar.id==='mergedU')outside.textContent=barBbsDimensions(bar);
 const review=document.createElement('p');review.className='note important';
 if(bar.ref){
  const ref=bar.ref?'BBS 第 '+bar.ref[0]+' 行，单根 '+mm.format(bar.ref[1])+' mm。':'';
  review.textContent=ref;
 }
 const elevations=document.createElement('p');elevations.className='note';elevations.textContent='各折点中心 Z：'+bar.points.map(p=>mm.format(p[2])).join(' / ')+' mm。';picked.replaceChildren(heading,details,outside,segments,elevations,review);schedule();
}
function inspectSelection(){
 const group=selectionBars();
 if(!group.length&&markField.value){showPick(null);picked.textContent=markField.value+'：'+auditStatus(markField.value).text;schedule();return;}
 showPick(group[Number(pieceField.value||1)-1]??null);
 if(activeSpec(markField.value)){const status=auditStatus(markField.value).text;if(status){const info=document.createElement('p');info.className='note important';info.textContent=status;picked.append(info);}}
}
document.getElementById('markSearch').addEventListener('input',event=>{
 const query=event.target.value.trim().toUpperCase();
 for(const option of markField.options)option.hidden=!!option.value&&!option.value.toUpperCase().includes(query);
 for(const row of document.querySelectorAll('#auditList .audit-row'))
  row.hidden=!row.firstElementChild?.textContent.toUpperCase().includes(query)
   && ![...row.querySelectorAll('button')].some(button=>button.textContent.toUpperCase().includes(query));
});
markField.onchange=()=>{multiMarks.clear();refreshPieces();inspectSelection();};
pieceField.onchange=inspectSelection;
focusField.onchange=schedule;
function markAllowedInSolo(mark){
 return !solo||!mark||matchingMarks(mark).some(modelMark=>(markIndex.get(modelMark)||[]).some(bar=>bar.id===solo));
}
function updateSoloButtons(){
 for(const item of markField.options)item.disabled=!markAllowedInSolo(item.value);
 for(const g of groups)document.getElementById('solo-'+g.id)?.setAttribute('aria-pressed',String(solo===g.id));
}
function setLayers(predicate,isolated=null){
 solo=isolated;
 for(const {id} of groups){
  if(id==='concrete')continue;
  flags[id]=predicate(id);
  document.getElementById('toggle-'+id).checked=flags[id];
 }
 updateSoloButtons();
 clearSelection();
}
document.getElementById('layersAll').onclick=()=>setLayers(()=>true);
document.getElementById('layersInvert').onclick=()=>setLayers(id=>!flags[id]);
document.getElementById('layersNone').onclick=()=>setLayers(()=>false);
function applySolo(id){
 setLayers(layer=>layer===id,id);
 if(touchPanel==='layers')setTouchPanel('');
}
document.getElementById('toggle-concrete').addEventListener('change',e=>{flags.concrete=e.target.checked;if(!flags.concrete&&outlineSelected)applySelection(selectionMarks());schedule();});
for(const g of groups){
 if(g.id==='concrete')continue;
 const row=document.createElement('div');row.className='layer';
 const label=document.createElement('label');
 const input=document.createElement('input');input.type='checkbox';input.checked=true;input.id='toggle-'+g.id;
 const swatch=document.createElement('span');swatch.className='swatch';swatch.style.background=g.color;
 label.append(input,swatch,g.name);row.append(label);
 input.addEventListener('change',()=>{
  flags[g.id]=input.checked;
  solo=null;
  updateSoloButtons();
  const retained=new Set(selectionBars().map(bar=>bar.mark));
  if(retained.size!==selectionMarks().size)applySelection(retained);
  else inspectSelection();
 });
 const button=document.createElement('button');button.type='button';button.className='solo';button.id='solo-'+g.id;button.textContent='单看';
 button.setAttribute('aria-label','单看 '+g.name);button.setAttribute('aria-pressed','false');
 button.addEventListener('click',()=>applySolo(g.id));row.append(button);
 layers.append(row);
}
function setView(next){
 window.RebarPresentation?.endMotion();
 mode=next;zoom=1;panX=0;panY=0;clearMeasurement();syncMeasurementControls();
 if(touchPanel==='views')setTouchPanel('');
 if(next==='iso'){yaw=-.42;pitch=.56;orbitPivot=modelOrbitCenter;orbitOffset=[0,0,0];setOrbitTarget(selectionBars());}
 document.getElementById('direction').value=next;
 for(const button of document.querySelectorAll('[data-view]'))
  button.setAttribute('aria-pressed',String(button.dataset.view===mode));
 schedule();
}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view));
document.getElementById('reset').onclick=()=>{clearSelection();explode.value=0;setView(mode);};

explode.oninput=()=>{clearMeasurement();syncMeasurementControls();schedule();};
function hitBar(x,y){
 let best=null,bestDist=features.arc?8:9;
 for(const {a,b,bar,half,sectionRadius} of [...screenBars].reverse()){
  if(phases[bar.phase]===false)continue;
  if((!flags[bar.id]||hiddenMarks.has(bar.mark))&&!selectionMarks().has(bar.mark))continue;
  const dx=b[0]-a[0],dy=b[1]-a[1],s=dx*dx+dy*dy;
  const t=s?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/s)):0;
  const distance=Math.hypot(x-(a[0]+t*dx),y-(a[1]+t*dy))-(features.arc?(sectionRadius??half):0);
  if(features.arc&&distance<=0)return bar;
  if(distance<bestDist){bestDist=distance;best=bar;}
 }
 return best;
}
function barBbsDimensions(bar){
 return 'BBS · '+specs[bar.mark].record.dims.map(v=>mm.format(v)).join(' / ')+' mm';
}
const uHover=document.getElementById('uHover');
function showUHover(event,point){
 const bar=hitBar(...point);
 uHover.hidden=bar?.id!=='mergedU';
 if(uHover.hidden)return;
 const english=document.documentElement.lang==='en';
 const record=specs[bar.mark].record;
 const count=features.hoverTotal?record.totalCount:record.count;
 uHover.textContent=bar.mark+' · '+count+(english?cfg.hoverEn:cfg.hoverZh)+' · '+barBbsDimensions(bar);
 uHover.style.left=Math.min(event.clientX+14,innerWidth-uHover.offsetWidth-8)+'px';
 uHover.style.top=Math.max(0,event.clientY-uHover.offsetHeight-12)+'px';
}
function outlineHit(x,y){
 if(!flags.concrete)return false;
 if(outlineSegments.some(([a,b])=>crossesWindow(a,b,[x-4,y-4],[x+4,y+4],0)))return true;
 return outlineFaces.some(face=>{let inside=false;for(let i=0,j=face.length-1;i<face.length;j=i++){const a=face[i],b=face[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside;});
}
function applySelection(marks){
 outlineSelected=marks.delete('@concrete');
 multiMarks.clear();
 markField.value=marks.size===1?[...marks][0]:'';
 if(marks.size>1)for(const mark of marks)multiMarks.add(mark);
 refreshPieces();
 if(marks.size<=1){inspectSelection();if(outlineSelected){const note=document.createElement('p');note.textContent=document.documentElement.lang==='en'?'Concrete outline':'混凝土轮廓';picked.append(note);const badge=document.getElementById('selectionCount');badge.hidden=false;if(!marks.size)badge.replaceChildren(note.cloneNode(true),selectionClearButton());}schedule();return;}
 const group=selectionBars();
 setOrbitTarget(group);
 const badge=document.getElementById('selectionCount');
 badge.classList.remove('is-expanded');
 const summary=document.createElement('div');
 summary.setAttribute('role','status');
 summary.textContent='已选 '+marks.size+' 组 · 共 '+group.length+' 根';
 const row=document.createElement('div');
 row.className='selection-main';
 summary.className='selection-summary';
 row.append(summary,selectionClearButton());
 badge.replaceChildren(row);
 badge.hidden=false;
 picked.textContent=summary.textContent+' · '+[...marks].join(' / ');
 schedule();
}
function selectHits(hits, modifiers){
 const marks=modifiers.ctrlKey||modifiers.shiftKey?selectionMarks():new Set();
 if((modifiers.ctrlKey||modifiers.shiftKey)&&outlineSelected)marks.add('@concrete');
 for(const mark of hits){
  if(modifiers.shiftKey)marks.delete(mark);
  else marks.add(mark);
 }
 applySelection(marks);
}
function clearSelection(){applySelection(new Set());}
function zoomAt(f,from,to=from){
 const ratio=changeZoom(f);
 panX=to[0]-canvas.clientWidth/2-(from[0]-canvas.clientWidth/2-panX)*ratio;
 panY=to[1]-canvas.clientHeight*.52-(from[1]-canvas.clientHeight*.52-panY)*ratio;
}
function selectionWindow(start,end){
 return {lo:[Math.min(start[0],end[0]),Math.min(start[1],end[1])],
         hi:[Math.max(start[0],end[0]),Math.max(start[1],end[1])],
         crossing:end[0]<start[0]};
}
function crossesWindow(a,b,lo,hi,radius){
 let start=0,end=1;
 for(let k=0;k<2;k++){
  const delta=b[k]-a[k], min=lo[k]-radius, max=hi[k]+radius;
  if(!delta){if(a[k]<min||a[k]>max)return false;continue;}
  const t1=(min-a[k])/delta,t2=(max-a[k])/delta;
  start=Math.max(start,Math.min(t1,t2));end=Math.min(end,Math.max(t1,t2));
  if(start>end)return false;
 }
 return true;
}
function windowHits({lo,hi,crossing}){
 const hits=new Set(),outside=new Set();
 for(const {bar,a,b,sectionRadius=0,half=0} of screenBars){
  if(phases[bar.phase]===false)continue;
  if((!flags[bar.id]||hiddenMarks.has(bar.mark))&&!selectionMarks().has(bar.mark))continue;
  if(crossing){
   if(crossesWindow(a,b,lo,hi,sectionRadius||half))hits.add(bar);
  }else if([0,1].every(k=>Math.min(a[k],b[k])-sectionRadius>=lo[k]&&Math.max(a[k],b[k])+sectionRadius<=hi[k])){
   hits.add(bar);
  }else outside.add(bar);
 }
 const result=new Set([...hits].filter(bar=>!outside.has(bar)).map(bar=>bar.mark));
 if(flags.concrete&&outlineSegments.length&&(crossing?outlineSegments.some(([a,b])=>crossesWindow(a,b,lo,hi,0)):outlineSegments.every(seg=>seg.every(pt=>pt[0]>=lo[0]&&pt[0]<=hi[0]&&pt[1]>=lo[1]&&pt[1]<=hi[1]))))result.add('@concrete');return result;
}
function paintSelectionWindow(){
 if(drag?.kind!=='frame'||!drag.moved)return;
 const {lo,hi,crossing}=selectionWindow(drag.start,drag.end);
 const width=hi[0]-lo[0],height=hi[1]-lo[1];
 ctx.save();ctx.lineWidth=1;ctx.lineCap='butt';
 ctx.setLineDash(crossing?[6,4]:[]);
 ctx.strokeStyle=crossing?'#70e0ae':'#80bfff';
 ctx.fillStyle=crossing?'#3ac98d26':'#589fff26';
 ctx.fillRect(...lo,width,height);ctx.strokeRect(...lo,width,height);
 ctx.restore();
}
document.getElementById('clearSelection').onclick=clearSelection;
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  e.preventDefault();
  if(drag?.kind==='frame'){drag=null;delete canvas.dataset.gesture;schedule();}
  else if(touchPanel)setTouchPanel('');
  else if(measureMode.value)finishMeasurement();
  else clearSelection();
 }
});

document.getElementById('showWarnings').onchange=schedule;
const barMenu=document.getElementById('barContextMenu');let contextMark=null;
function closeBarMenu(){barMenu.hidden=true;contextMark=null;}
function updateHiddenControl(){const b=document.getElementById('restoreHidden');b.disabled=!hiddenMarks.size;b.textContent=hiddenMarks.size?'恢复隐藏钢筋（'+hiddenMarks.size+'组）':'恢复隐藏钢筋';}
function openBarMenu(e,bar){
 applySelection(new Set([bar.mark]));contextMark=bar.mark;
 document.getElementById('contextMark').textContent=bar.mark;
 document.getElementById('barColor').value=barColors.get(bar.mark)||groups[order[bar.id]].color;
 barMenu.hidden=false;barMenu.style.left=Math.max(8,Math.min(e.clientX,innerWidth-barMenu.offsetWidth-8))+'px';barMenu.style.top=Math.max(8,Math.min(e.clientY,innerHeight-barMenu.offsetHeight-8))+'px';
}
document.getElementById('hideBarGroup').onclick=()=>{if(contextMark)hiddenMarks.add(contextMark);closeBarMenu();clearSelection();updateHiddenControl();schedule();};
document.getElementById('barColor').oninput=e=>{if(contextMark)barColors.set(contextMark,e.target.value);schedule();};
document.getElementById('resetBarColor').onclick=()=>{if(contextMark)barColors.delete(contextMark);closeBarMenu();schedule();};
document.getElementById('restoreHidden').onclick=()=>{hiddenMarks.clear();updateHiddenControl();schedule();};
document.addEventListener('pointerdown',e=>{if(!barMenu.contains(e.target))closeBarMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeBarMenu();});
const pointers=new Map();
let drag=null;
function finishMeasurement(){
 measureMode.value='';measureHover=null;clearMeasurement();syncMeasurementControls();setTouchPanel('');
}
for(const [panel,button] of Object.entries(panelButtons)){
 button.onclick=()=>{
  if(touchPanel===panel){setTouchPanel('');return;}
  if(panel==='frame'&&measureMode.value)finishMeasurement();
  if(panel==='frame')setFrameMode('replace');
  setTouchPanel(panel);
  if(panel==='measure'&&!compactLayout.matches)measureMode.focus();
 };
}
document.getElementById('closeLayers').onclick=()=>{setTouchPanel('');panelButtons.layers.focus();};
document.getElementById('finishFrame').onclick=()=>setTouchPanel('');
document.getElementById('finishMeasure').onclick=finishMeasurement;
const frameModeButtons=document.querySelectorAll('[data-frame-mode]');
function setFrameMode(next){
 frameMode=next;
 for(const option of frameModeButtons)option.setAttribute('aria-pressed',String(option.dataset.frameMode===next));
}
for(const button of frameModeButtons)button.onclick=()=>setFrameMode(button.dataset.frameMode);
compactLayout.addEventListener('change',()=>{
 if(!compactLayout.matches&&['layers','views'].includes(touchPanel))setTouchPanel('');
});
function pinch(){
 const [a,b]=pointers.values();
 if(!b)return null;
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,distance:Math.hypot(a.x-b.x,a.y-b.y)};
}
function canvasPoint(x,y){
 const {left,top}=canvas.getBoundingClientRect();
 return [x-left,y-top];
}
function orbit(dx,dy){
 yaw+=dx*.008;pitch=Math.max(-1.53,Math.min(1.53,pitch+dy*.008));
}
canvas.onpointerdown=e=>{
 const touch=e.pointerType==='touch';
 if(pointers.size>=2||(pointers.size&&(!touch||![...pointers.values()].every(p=>p.touch))))return;
 if(!touch&&![0,1,2].includes(e.button))return;
 if(e.button===1)e.preventDefault();
 canvas.setPointerCapture(e.pointerId);
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,touch});
 const start=canvasPoint(e.clientX,e.clientY);
 if(touchPanel==='views'||touchPanel==='layers')setTouchPanel('');
 const kind=touch?(touchPanel==='frame'?'frame':measureMode.value?'touch-measure':'touch'):
  e.button===1?'pan':e.button===2?'context':measureMode.value?'measure':'frame';
 if(touch&&measureMode.value){measureHover=pointers.size===1?start:null;schedule();}
 drag=pointers.size===1?{kind,start,end:start,moved:false,canPick:true}:null;
 if(!touch)canvas.dataset.gesture=kind==='pan'&&e.shiftKey&&mode==='iso'?'orbit':kind;
};
canvas.onpointermove=e=>{
 const old=pointers.get(e.pointerId);
 const at=canvasPoint(e.clientX,e.clientY);
 if(measureMode.value){measureHover=pointers.size>1?null:at;schedule();}
 if(!old){
  if(e.pointerType==='mouse'&&!measureMode.value&&flags.mergedU)showUHover(e,at);
  else uHover.hidden=true;
  return;
 }
 uHover.hidden=true;
 const before=pinch();
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,touch:old.touch});
 if(before){
  const after=pinch();
  zoomAt(before.distance>2?after.distance/before.distance:1,canvasPoint(before.x,before.y),canvasPoint(after.x,after.y));
 }else if(drag){
  const dx=e.clientX-old.x,dy=e.clientY-old.y;
  drag.end=at;
  drag.moved||=Math.hypot(at[0]-drag.start[0],at[1]-drag.start[1])>=4;
  if(drag.kind==='pan'){
   const rotate=e.shiftKey&&mode==='iso';
   canvas.dataset.gesture=rotate?'orbit':'pan';
   if(rotate){if(!drag.orbiting)setOrbitTarget(selectionBars());orbit(dx,dy);}
   else{panX+=dx;panY+=dy;}
   drag.orbiting=rotate;
  }else if(drag.kind==='touch'&&drag.moved){
   if(mode==='iso'){if(!drag.orbiting)setOrbitTarget(selectionBars());orbit(dx,dy);drag.orbiting=true;}
   else{panX+=dx;panY+=dy;}
  }
 }
 schedule();
};
function endPointer(e,allowPick){
 if(!pointers.delete(e.pointerId))return;
 const at=canvasPoint(e.clientX,e.clientY);
 if(allowPick&&drag?.canPick){
  const moved=drag.moved||Math.hypot(at[0]-drag.start[0],at[1]-drag.start[1])>=4;
  const modifiers=e.pointerType==='touch'&&touchPanel==='frame'?
   {ctrlKey:frameMode==='add',shiftKey:frameMode==='remove'}:e;
  if(drag.kind==='frame'&&moved)selectHits(windowHits(selectionWindow(drag.start,at)),modifiers);
  else if(drag.kind==='touch-measure'&&at.every((v,i)=>v>=0&&v<=[canvas.clientWidth,canvas.clientHeight][i]))measureAt(...at);
  else if(!moved){
   if(drag.kind==='context'){
    const bar=hitBar(...at);
    if(bar)openBarMenu(e,bar);
    else{closeBarMenu();clearSelection();}
   }else if(drag.kind==='measure'||(drag.kind==='touch'&&measureMode.value))measureAt(...at);
   else if(drag.kind==='frame'||drag.kind==='touch'){
    const bar=hitBar(...at);
    selectHits(bar?[bar.mark]:outlineHit(...at)?['@concrete']:[],modifiers);
   }
  }
 }
 if(e.pointerType==='touch')measureHover=null;
 const remaining=pointers.values().next().value;
 if(remaining){
  const start=canvasPoint(remaining.x,remaining.y);
  drag={kind:'touch',start,end:start,moved:false,canPick:false};
 }else drag=null;
 delete canvas.dataset.gesture;
 schedule();
}
canvas.onpointerleave=()=>{uHover.hidden=true;measureHover=null;schedule();};
canvas.onpointerup=e=>endPointer(e,true);
canvas.onpointercancel=canvas.onlostpointercapture=e=>endPointer(e,false);
canvas.oncontextmenu=e=>e.preventDefault();
function changeZoom(f){
 const previous=zoom;
 /*zoom-limit-1212*/let zoomBase=0;try{zoomBase=navigationFrame(canvas.clientWidth,canvas.clientHeight).scale/Math.max(zoom,1e-9);}catch(_){}const zoomHi=Math.max(cfg.zoom.maximumFit,previous,zoomBase>0?cfg.zoom.pixelsPerMm/zoomBase:cfg.zoom.maximumFit),zoomLo=Math.min(cfg.zoom.minimum,previous);zoom=Math.max(zoomLo,Math.min(zoomHi,zoom*f));schedule();
 return zoom/previous;
}
document.getElementById('zoomIn').onclick=()=>changeZoom(1.25);
document.getElementById('zoomOut').onclick=()=>changeZoom(.8);
canvas.addEventListener('mousedown',e=>{if(e.button===1)e.preventDefault();});
canvas.addEventListener('auxclick',e=>{if(e.button===1)e.preventDefault();});
canvas.addEventListener('wheel',e=>{
 e.preventDefault();
 const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?canvas.clientHeight:1);
 zoomAt(Math.exp(-delta*.0015),canvasPoint(e.clientX,e.clientY));
},{passive:false});
canvas.onkeydown=e=>{
 if(e.key==='+'||e.key==='=')changeZoom(1.15);
 else if(e.key==='-')changeZoom(.87);
 else if(e.key==='Home')setView(mode);
 else if(e.key.startsWith('Arrow')){
  if(mode!=='iso'){
   if(e.key==='ArrowLeft')panX-=25;
   if(e.key==='ArrowRight')panX+=25;
   if(e.key==='ArrowUp')panY-=25;
   if(e.key==='ArrowDown')panY+=25;
  }else{
  if(e.key==='ArrowLeft')yaw-=.12;
  if(e.key==='ArrowRight')yaw+=.12;
  if(e.key==='ArrowUp')pitch=Math.min(1.53,pitch+.12);
  if(e.key==='ArrowDown')pitch=Math.max(-1.53,pitch-.12);
  }
 }else return;
 e.preventDefault();schedule();
};
if(typeof ResizeObserver==='function')new ResizeObserver(schedule).observe(canvas);
window.addEventListener('resize',schedule);
initReviewUI();
build();
const selector=document.getElementById('variant');selector.value=side;
selector.onchange=()=>{const url=new URL(location.href);url.searchParams.set('variant',selector.value);url.searchParams.set('lang',document.documentElement.lang==='en'?'en':'zh');location.replace(url);};
document.getElementById('plates').onchange=()=>{faces=model.faces.concat(document.getElementById('plates').checked?model.plates:[]);edges=concreteEdges();schedule();};
