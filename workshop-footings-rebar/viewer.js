'use strict';
const $=id=>document.getElementById(id);
const canvas=$('view'),ctx=canvas.getContext('2d',{alpha:true});
const LL={
 title:['Workshop · Footing & column reinforcement','车间 · 承台与柱钢筋模型'],language:['Language','语言'],tools:['Model tools','模型工具'],done:['Done','完成'],fit:['Fit view','适配视图'],locate:['Locate in model','模型定位'],member:['Member','构件'],mark:['Bar Mark','钢筋编号'],mode:['Display','显示方式'],layers:['Layers','图层'],showAll:['Show all','全选'],showNone:['Clear all','全部取消'],selected:['Selection','已选对象'],clear:['Clear','清除'],hideSel:['Hide selected','隐藏所选'],restore:['Restore hidden','恢复隐藏'],color:['Group colour','组颜色'],section:['Custom section','自定义剖切'],axis:['Normal axis','法向轴'],sliceMode:['Extent','剖切范围'],position:['Position, mm','位置 mm'],thickness:['Thickness, mm','厚度 mm'],applyCut:['Face section','正对并锁定剖面'],exitCut:['Exit section','退出剖切'],name:['Section name','剖面名称'],save:['Save section','保存剖面'],delete:['Delete','删除'],measure:['Measure','测量'],checks:['Drawing review','图纸核对'],help:['Controls','操作说明'],touch:['Touch tool','单指操作'],allMembers:['Whole workshop','整个车间'],allMarks:['All bar marks','全部编号'],highlight:['Highlight selection','选中高亮'],solo:['Selection only','只看选中'],concrete:['Concrete outline','混凝土轮廓'],grid:['Grid axes','轴网'],Bottom:['Footing bottom bars','承台底筋'],Top:['Footing top bars','承台面筋'],Starters:['Column starters','柱插筋'],Ties:['Column links','柱箍筋'],Chairs:['Chairs','马凳筋'],isolate:['Solo','单看'],iso:['Isometric','三维轴测'],top:['Plan','俯视'],front:['Front','前视'],back:['Rear','后视'],left:['Left','左视'],right:['Right','右视'],bottom:['Underside','仰视'],custom:['Section • locked','剖面 · 已锁定'],slice:['Slice','切片'],lower:['Keep ≤ position','保留 ≤ 位置'],upper:['Keep ≥ position','保留 ≥ 位置'],saved:['Saved sections','已存剖面'],off:['Off','关闭'],linear:['Linear','线性距离'],aligned:['Aligned distance','对齐距离'],angle:['Angle','角度'],normal:['Orbit / pan','旋转 / 平移'],frame:['Box select','框选'],frameAdd:['Box select · add','框选 · 加选'],frameDel:['Box select · remove','框选 · 减选'],empty:['Select a bar, a concrete face or an edge.','点击钢筋、混凝土面或边线查看。'],footing:['Footing','承台'],column:['Column','柱'],modelled:['in model','已建模'],scheduled:['BBS qty','BBS 根数'],length:['BBS length','单根下料长度'],shape:['Shape','形状'],segments:['BBS dimensions','BBS 分段尺寸'],selectedCount:['selected','项已选'],localCount:['In this member','当前构件内'],outside:['No geometry for this selection.','所选编号当前无几何。'],showMember:['Focus this member','定位此构件'],allHidden:['All model layers are hidden.','全部图层已隐藏。'],noCut:['No bars intersect this slice.','此剖位未切到钢筋。'],loading:['Loading workshop…','正在载入车间模型…'],failure:['Model data could not be loaded. Reload to retry.','模型数据加载失败，请刷新重试。'],snap:['Tap two points. A square indicates a snap.','依次点取两点，方框表示已吸附。'],angleHint:['Tap a point, the vertex, then the last point.','依次点取第一点、顶点和第三点。'],orthoOnly:['Choose a plan, elevation or section to measure.','切换到平面、立面或剖面后可测量。'],review:['BBS-1207 · R01','BBS-1207 · R01'],footings:['footings','座承台'],columns:['columns','根柱'],bars:['bars','根钢筋'],fileBbs:['BBS','BBS 料表'],fileDraw:['Drawing','结构图'],fileReview:['Review notes','审图记录'],sectionName:['Section','剖面'],reviewOnly:['For review','供复核'],noLength:['Pending','待确认'],whole:['Whole workshop','整个车间'],helpText:['Desktop: click to select. Left-drag right for a window or left for crossing selection. Ctrl adds and Shift removes. Middle-drag pans; Shift + middle-drag orbits about the picked member. Scroll to zoom. Esc clears. Right-click a bar to hide or recolour its mark. On touch screens drag to rotate, use two fingers to zoom and pan, or switch to box selection. In a locked section, drag pans. Saved sections last for this visit.','电脑端点击选择，左键向右拖为窗选，向左拖为交叉选择，Ctrl 加选、Shift 减选。中键平移，Shift 加中键绕点击位置旋转，滚轮缩放，Esc 清选。右击钢筋可隐藏该组或改色。触屏单指旋转，双指缩放和平移，也可切换单指框选。锁定剖面内拖动只平移，保存的剖面在本次打开期间有效。'],hold:['Review note','复核事项'],marks:['Marks','编号'],axisTitle:['Grid','轴'],resetShow:['Reset hidden members and marks','恢复隐藏的编号与构件']
};
const views=['iso','top','front','back','left','right','bottom'];
const palette={grid:'#59718b',concrete:'#9bb7c8',Bottom:'#72c4ed',Top:'#ecab71',Starters:'#84dcbb',Ties:'#cf9ce8',Chairs:'#e4d582'};
const state={lang:'en',mode:'iso',yaw:.54,pitch:.56,scale:1,pan:[0,0],pivot:[0,0,0],owner:'',focus:'highlight',selected:new Set(),hidden:new Set(),colours:new Map(),visible:new Set(Object.keys(palette)),cut:null,saved:[],measurement:[],measure:'off',hover:null};
let data,marks,owners,barByMark,boxes,extents,frameBounds,screen=[],faces=[],selectionBox=null,drag=null,pending=false,unitScale=1,height=0,width=0;
const text=k=>(LL[k]||[k,k])[state.lang==='en'?0:1];
const fmt=n=>Number.isFinite(n)?n.toLocaleString('en',{maximumFractionDigits:1}):'—';
const xyz=['X','Y','Z'];
const infoText=(en,zh)=>state.lang==='en'?en:zh;
const opt=(value,label)=>new Option(label,value);
function options(id,values,selected){$(id).replaceChildren(...values.map(v=>Array.isArray(v)?opt(...v):opt(v,text(v))));$(id).value=selected??values[0];}
function labelAll(){
 document.documentElement.lang=state.lang==='en'?'en':'zh-CN';
 for(const el of document.querySelectorAll('[data-t]'))el.textContent=text(el.dataset.t);
 for(const el of document.querySelectorAll('[data-en]'))el.textContent=state.lang==='en'?el.dataset.en:el.dataset.cn;
 for(const attr of ['aria-label','title','placeholder'])for(const el of document.querySelectorAll('[data-'+attr+'-en]'))el.setAttribute(attr,el.getAttribute('data-'+attr+'-'+(state.lang==='en'?'en':'cn')));
 document.title=text('title')+' · '+$('modelVersion').textContent;
 $('help').textContent=text('helpText');$('view').setAttribute('aria-label',text('title'));
 if(!data){$('message').textContent=text('loading');return;}
 options('variant',[['',text('allMembers')],...boxes.map(o=>[o.id,o.id+' · '+o.type])],state.owner);
 $('subtitle').textContent=text('review')+'  /  '+data.feet.length+' '+text('footings')+'  ·  '+data.columns.length+' '+text('columns')+'  ·  '+data.bars.length.toLocaleString('en')+' '+text('bars');
 for(const [key,id] of [['bbs','bbsLink'],['review','reviewLink']]){const a=$(id);a.hidden=!data.docs?.[key];if(data.docs?.[key])a.href=data.docs[key];}
 $('variant').setAttribute('aria-label',text('member'));
 const issues=$('issues');issues.replaceChildren();for(const i of data.issues||[]){const p=document.createElement('p'),strong=document.createElement('strong');strong.textContent=i.id+'  ';p.append(strong,document.createTextNode(state.lang==='en'?i.en:i.zh));issues.append(p);}
 refreshStandardUI();buildLayers();savedList();readout();card();schedule();
}
function buildLayers(){
 $('layers').replaceChildren();for(const [key,col] of Object.entries(palette)){if(key==='concrete')continue;
  const row=document.createElement('div'),label=document.createElement('label'),input=document.createElement('input'),dot=document.createElement('i'),button=document.createElement('button');row.className='layer';row.dataset.layer=key;input.type='checkbox';input.checked=state.visible.has(key);dot.className='swatch';button.className='solo';button.setAttribute('aria-pressed',String(state.visible.size===1+Number(state.visible.has('concrete'))&&state.visible.has(key)));dot.style.background=col;
  input.onchange=()=>{if(input.checked)state.visible.add(key);else state.visible.delete(key);buildLayers();schedule();};label.append(input,dot,document.createTextNode(text(key)));button.textContent=text('isolate');button.onclick=()=>toggleSolo(key);row.append(label,button);$('layers').append(row);
 }
}
function bounds(points){
 const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];for(const p of points){for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],p[i]);hi[i]=Math.max(hi[i],p[i]);}}
 return [lo,hi];
}
function corners(b){const [a,c]=b;return [[a[0],a[1],a[2]],[c[0],a[1],a[2]],[c[0],c[1],a[2]],[a[0],c[1],a[2]],[a[0],a[1],c[2]],[c[0],a[1],c[2]],[c[0],c[1],c[2]],[a[0],c[1],c[2]]];}
const mid=b=>b[0].map((v,i)=>(v+b[1][i])*.5);
const edges=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
const surfaces=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]];
function basis(){
 const c=Math.cos(state.yaw),s=Math.sin(state.yaw),p=Math.cos(state.pitch),t=Math.sin(state.pitch);
 const mode=state.cut?['right','front','top'][state.cut.axis]:state.mode;
 if(mode==='top')return [[1,0,0],[0,-1,0],[0,0,1]];
 if(mode==='bottom')return [[1,0,0],[0,1,0],[0,0,-1]];
 if(mode==='front')return [[1,0,0],[0,0,-1],[0,-1,0]];
 if(mode==='back')return [[-1,0,0],[0,0,-1],[0,1,0]];
 if(mode==='right')return [[0,1,0],[0,0,-1],[1,0,0]];
 if(mode==='left')return [[0,-1,0],[0,0,-1],[-1,0,0]];
 return [[c,-s,0],[-s*t,-c*t,-p],[-s*p,-c*p,t]];
}
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function projectFn(){
 const b=basis(),k=state.scale,ox=width/2+state.pan[0]-dot(state.pivot,b[0])*k,oy=height/2+state.pan[1]-dot(state.pivot,b[1])*k;
 return p=>[dot(p,b[0])*k+ox,dot(p,b[1])*k+oy,dot(p,b[2])];
}
function focusBounds(){
 if(!state.owner)return extents;const member=owners.get(state.owner),pts=corners(member.bounds);
 for(const bar of data.bars)if(related(bar.owner,state.owner))pts.push(...bar.points);return bounds(pts);
}
function refit(b=focusBounds()){
 if(!width||!height)return;
 state.pivot=mid(b);state.pan=[0,0];const axes=basis(),p=corners(b);const xy=axes.slice(0,2).map(ax=>{const z=p.map(q=>dot(q,ax));return Math.max(...z)-Math.min(...z);});
 const margin=width<570?24:70;state.scale=Math.min((width-margin*2)/Math.max(1,xy[0]),(height-margin*2)/Math.max(1,xy[1]));
 state.scale=Math.max(.001,state.scale);unitScale=state.scale;state.pan[1]=9;schedule();
}
function setPivot(q){
 const old=projectFn()(q);state.pivot=q.slice();state.pan=[old[0]-width/2,old[1]-height/2];
}
function related(test,selected){if(!selected)return true;if(test===selected)return true;const a=owners.get(test),b=owners.get(selected);if(!a||!b)return false;
 if(a.kind===b.kind)return false;
 const foot=a.kind==='footing'?a:b,col=a.kind==='column'?a:b;if(col.foot)return foot.id===col.foot;
 return Math.abs(col.x-foot.x)+col.w/2<=foot.w/2+.01&&Math.abs(col.y-foot.y)+col.l/2<=foot.l/2+.01;
}
function zoomAt(f,loc,to=loc){const old=state.scale;state.scale=Math.min(7,Math.max(.0005,old*f));const r=state.scale/old;
 state.pan=[to[0]-width/2-(loc[0]-width/2-state.pan[0])*r,to[1]-height/2-(loc[1]-height/2-state.pan[1])*r];schedule();
}
function clipInterval(){if(!state.cut)return null;const {axis,pos,thick,side}=state.cut;return [axis,side==='upper'?pos:side==='lower'?-Infinity:pos-thick/2,side==='lower'?pos:side==='upper'?Infinity:pos+thick/2];}
function clipLine(a,b,clip){
 if(!clip)return [a,b];const [k,lo,hi]=clip,da=b[k]-a[k];if(Math.abs(da)<1e-8)return a[k]>=lo-1e-6&&a[k]<=hi+1e-6?[a,b]:null;
 const l=(lo-a[k])/da,h=(hi-a[k])/da,from=Math.max(0,Math.min(l,h)),to=Math.min(1,Math.max(l,h));if(from>to+1e-8)return null;
 const pt=t=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1]),a[2]+t*(b[2]-a[2])];return [pt(from),pt(to)];
}
function clippedBox(box,clip){const b=box.map(p=>p.slice());if(!clip)return b;const [k,l,h]=clip;b[0][k]=Math.max(l,b[0][k]);b[1][k]=Math.min(h,b[1][k]);return b[0][k]<=b[1][k]?b:null;}
function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;render();});}
function strokeLine(a,b){ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();}
function grid(proj){
 if(!state.visible.has('grid'))return;const [lo,hi]=frameBounds,z=extents[0][2]-65;
 const badge=(p,label)=>{if(p[0]<11||p[1]<48||p[0]>width-11||p[1]>height-25)return;ctx.beginPath();ctx.arc(p[0],p[1],9,0,Math.PI*2);ctx.fillStyle=(window.RebarPresentation?.paint("#102131")??"#102131");ctx.fill();ctx.strokeStyle=(window.RebarPresentation?.paint("#8ca4b8")??"#8ca4b8");ctx.stroke();ctx.fillStyle=(window.RebarPresentation?.paint("#dbe9f2")??"#dbe9f2");ctx.font='11px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,p[0],p[1]);};
 const rows=[...data.grids.x.map(g=>({k:0,g})),...data.grids.y.map(g=>({k:1,g}))];const used=[];
 for(const {k,g} of rows){if(state.cut&&state.cut.axis===k)continue;let a=[lo[0]-400,lo[1]-400,z],b=[hi[0]+400,hi[1]+400,z];a[k]=b[k]=g.at;
  if(state.cut&&state.cut.axis<2)a[state.cut.axis]=b[state.cut.axis]=state.cut.pos;
  if(state.cut?.axis===2)a[2]=b[2]=state.cut.pos;
  const A=proj(a),B=proj(b),dx=B[0]-A[0],dy=B[1]-A[1],mag=Math.hypot(dx,dy);ctx.lineWidth=.7;ctx.strokeStyle=(window.RebarPresentation?.paint("#506b82")??"#506b82");ctx.setLineDash([8,4,2,4]);
  if(mag<3){const t=proj([a[0],a[1],extents[1][2]+500]);strokeLine(A,t);ctx.setLineDash([]);badge(t,g.label);continue;}
  const v=[dx/mag,dy/mag];let shift=15;let center;for(let i=0;i<8;i++){center=[A[0]-v[0]*shift,A[1]-v[1]*shift];if(used.every(u=>Math.hypot(center[0]-u[0],center[1]-u[1])>=20))break;shift+=21;}
  used.push(center);strokeLine(center,B);ctx.setLineDash([]);badge(center,g.label);
 }
 ctx.setLineDash([]);ctx.textAlign='left';ctx.textBaseline='alphabetic';
}
function axes(){
 window.RebarPresentation?.drawGizmo(ctx,canvas,width,height,basis());
}
function render(){
 if(!data||!width||!height)return;const explosion=Number($('explode').value),warnings=$('showWarnings').checked;const ratio=window.RebarPresentation?.pixelRatio()??Math.min(window.devicePixelRatio||1,2);
 if(canvas.width!==Math.round(width*ratio)||canvas.height!==Math.round(height*ratio)){canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);}
 ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,width,height);screen=[];faces=[];
 const proj=projectFn(),clip=clipInterval(),sel=state.selected,only=state.focus==='solo'&&sel.size;
 grid(proj);const drawnBoxes=[];
 if(state.visible.has('concrete'))for(const o of boxes){
  if(!related(o.id,state.owner)||state.hidden.has(o.id)||(only&&!sel.has(o.id)))continue;
  const filtered=clippedBox(o.bounds,clip);if(!filtered)continue;const pts=corners(filtered).map(proj);drawnBoxes.push({o,pts});
  for(const ids of surfaces){const points=ids.map(i=>pts[i]);faces.push({id:o.id,pts:points,depth:points.reduce((t,q)=>t+q[2],0)/4});}
 }
 faces.sort((a,b)=>a.depth-b.depth);
 for(const face of faces){ctx.fillStyle=sel.has(face.id)?'#bceaf222':(sel.size?'#8fb1cc07':'#8fb1cc0d');ctx.beginPath();face.pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill();}
 for(const {o,pts} of drawnBoxes){
  ctx.strokeStyle=sel.has(o.id)?'#fff0a4':o.hold?'#c5a47899':'#a8bdce80';ctx.lineWidth=sel.has(o.id)?1.8:.85;ctx.beginPath();
  for(const [i,j] of edges){const a=pts[i],b=pts[j];ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);screen.push({id:o.id,a,b,owner:o.id,concrete:true});}ctx.stroke();
 }
 const buckets=new Map();let barCount=0,index=0;
 const lod=window.RebarPresentation?.stride(state.owner?500:data.bars.length)??1;
 for(const bar of data.bars){const m=marks.get(bar.mark);if(!m||!related(bar.owner,state.owner)||(!sel.has(bar.mark)&&(!state.visible.has(m.group)||state.hidden.has(bar.mark)||state.hidden.has(bar.owner))))continue;
  const on=sel.has(bar.mark)||sel.has(bar.owner);if((only&&!on)||(!on&&lod>1&&index++%lod))continue;
  const alert=warnings&&flagMark(bar);const colour=sel.size?(on?(viewerNavigation?.color(bar.mark)||'#fff09e'):'#5b727f24'):(alert?'#fc866d':state.colours.get(m.mark)||palette[m.group]||'#d3dbe2');const stroke=Math.max(on?Math.min(2.5,Math.max(1.35,state.scale*65)):.7,m.dia*state.scale*(on?1.2:1));
  const key=colour+'|'+stroke;let batch=buckets.get(key);if(!batch){batch={colour,stroke,path:new Path2D(),dots:new Path2D(),on};buckets.set(key,batch);}
  for(let i=1;i<bar.points.length;i++){const part=clipLine(bar.points[i-1],bar.points[i],clip);if(!part)continue;
   const dz=explosion*({Bottom:-6,Top:6,Starters:2,Ties:4,Chairs:0}[m.group]||0);const a=proj([part[0][0],part[0][1],part[0][2]+dz]),b=proj([part[1][0],part[1][1],part[1][2]+dz]);const margin=stroke+4;if(Math.max(a[0],b[0]) < -margin || Math.min(a[0],b[0])>width+margin||Math.max(a[1],b[1])< -margin||Math.min(a[1],b[1])>height+margin)continue;
   if(Math.hypot(a[0]-b[0],a[1]-b[1])<.2){batch.dots.moveTo(a[0]+stroke/2,a[1]);batch.dots.arc(a[0],a[1],stroke/2,0,Math.PI*2);}
   else{batch.path.moveTo(a[0],a[1]);batch.path.lineTo(b[0],b[1]);}
   screen.push({id:bar.mark,owner:bar.owner,bar,a,b,concrete:false,stroke});barCount++;
  }
 }
 ctx.lineCap=ctx.lineJoin='round';
 for(const batch of [...buckets.values()].sort((a,b)=>Number(a.on)-Number(b.on))){ctx.strokeStyle=ctx.fillStyle=window.RebarPresentation?.ink(batch.colour,batch.on)??batch.colour;ctx.lineWidth=batch.stroke;ctx.stroke(batch.path);ctx.fill(batch.dots);}
 ctx.lineCap='butt';axes();paintMeasure();
 if(selectionBox){const [a,b]=selectionBox,c=b[0]<a[0];ctx.setLineDash(c?[4,4]:[]);ctx.fillStyle=c?'#3ac98d26':'#589fff26';ctx.strokeStyle=c?'#70e0ae':'#80bfff';ctx.lineWidth=1;ctx.fillRect(a[0],a[1],b[0]-a[0],b[1]-a[1]);ctx.strokeRect(a[0],a[1],b[0]-a[0],b[1]-a[1]);ctx.setLineDash([]);}
 $('message').textContent=!state.visible.size?text('allHidden'):state.cut&&!barCount?text('noCut'):'';
 const snapLength=Math.pow(10,Math.floor(Math.log10(80/state.scale)));const ideal=80/(snapLength*state.scale);const scaleBar=(ideal>=5?5:ideal>=2?2:1)*snapLength;
 $('scaleLabel').textContent=fmt(scaleBar)+' mm';$('scaleLabel').style.width=(scaleBar*state.scale)+'px';$('sceneLabel').textContent=(state.cut?text('custom')+' · '+xyz[state.cut.axis]+' = '+fmt(state.cut.pos)+' mm':text(state.mode))+'  /  '+(state.owner||text('whole'));
}
function dist2(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;const t=l?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l)):0;return {t,q:[a[0]+t*dx,a[1]+t*dy],d:Math.hypot(a[0]+t*dx-p[0],a[1]+t*dy-p[1])};}
function inPolygon(p,vs){let on=false;for(let i=0,j=vs.length-1;i<vs.length;j=i++){const a=vs[i],b=vs[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])on=!on;}return on;}
function hit(p){
 let best=Infinity,chosen;for(const s of screen){const distance=dist2(p,s.a,s.b).d;const tol=Math.max(5,(s.stroke||1)/2+3);const cost=distance+(s.concrete?1.2:0);
 if(distance<tol&&cost<=best){best=cost;chosen=s;}}
 if(chosen)return chosen;for(let i=faces.length-1;i>=0;i--)if(inPolygon(p,faces[i].pts))return {id:faces[i].id,owner:faces[i].id,concrete:true};
 return null;
}
function polyClip(a,b,lo,hi){let t0=0,t1=1;for(let k=0;k<2;k++){const d=b[k]-a[k];if(!d){if(a[k]<lo[k]||a[k]>hi[k])return false;}else{const p=(lo[k]-a[k])/d,q=(hi[k]-a[k])/d;t0=Math.max(t0,Math.min(p,q));t1=Math.min(t1,Math.max(p,q));if(t0>t1)return false;}}return true;}
function windowHits(a,b){
 const lo=[Math.min(a[0],b[0]),Math.min(a[1],b[1])],hi=[Math.max(a[0],b[0]),Math.max(a[1],b[1])],cross=b[0]<a[0],seen=new Map();
 const inside=p=>p[0]>=lo[0]&&p[0]<=hi[0]&&p[1]>=lo[1]&&p[1]<=hi[1];
 for(const seg of screen){const key=seg.bar||seg.owner;let s=seen.get(key);if(!s){s={id:seg.id,inside:true,cross:false};seen.set(key,s);}s.inside&&=inside(seg.a)&&inside(seg.b);s.cross||=polyClip(seg.a,seg.b,lo,hi);}
 return [...new Set([...seen.values()].filter(v=>cross?v.cross:v.inside).map(v=>v.id))];
}
function choose(ids,action='replace',owner){
 if(action==='replace')state.selected.clear();for(const id of ids)if(action==='remove')state.selected.delete(id);else state.selected.add(id);
 $('barMark').value=state.selected.size===1&&marks.has([...state.selected][0])?[...state.selected][0]:'';
 const obj=owner&&owners.get(owner);if(obj)setPivot(mid(obj.bounds));else if(ids.length===1){const m=marks.get(ids[0]),bar=m&&barByMark.get(m.mark)?.find(b=>related(b.owner,state.owner));if(bar)setPivot(mid(bounds(bar.points)));}
 card();schedule();
}
function openOwner(id){
 state.owner=id;$('markSearch').value='';$('variant').value=id;state.selected.clear();$('barMark').value='';const k=+($('cutAxis').value);const pos=mid(focusBounds())[k];setAxis(pos);if(state.cut){state.cut.pos=Math.round(pos);state.measurement=[];state.hover=null;readout();}refreshStandardUI();card();refit();closePanel();
}
function card(){
 const el=$('picked'),badge=$('selectionCount');el.replaceChildren();badge.replaceChildren();const keys=[...state.selected];badge.hidden=!keys.length;badge.classList.toggle('is-expanded',detailOpen);
 syncMarkSelection();
 const main=document.createElement('div'),mini=document.createElement('span'),actions=document.createElement('div'),more=document.createElement('button'),clear=document.createElement('button');main.className='selection-main';mini.className='selection-summary';actions.className='selection-actions';more.className='selection-toggle';clear.className='selection-clear';more.textContent=detailOpen?infoText('Collapse','收起'):infoText('Dimensions','尺寸');clear.textContent=infoText('Clear selection','取消选择');clear.onclick=()=>choose([]);more.onclick=()=>{detailOpen=!detailOpen;card();};actions.append(more,clear);main.append(mini,actions);badge.append(main);
 $('hideBarGroup').disabled=!keys.length;$('restoreHidden').disabled=!state.hidden.size;
 if(!keys.length){const p=document.createElement('p');p.className='note';p.textContent=text('empty');el.append(p);return;}
 if(keys.length>1){const p=document.createElement('p');p.textContent=keys.length+' '+text('selectedCount')+' · '+keys.join(', ');el.append(p);mini.textContent=keys.length+' '+text('selectedCount');return;}
 const key=keys[0],o=owners.get(key),m=marks.get(key);const strong=document.createElement('strong');strong.textContent=key;el.append(strong);const line=(s,muted=false)=>{const p=document.createElement('p');if(muted)p.className='note';p.textContent=s;el.append(p);};
 if(o){line(text(o.kind)+' '+o.type+' · '+fmt(o.w)+' × '+fmt(o.l)+' mm');line('Z '+fmt(o.bottom)+' → '+fmt(o.top)+' mm');if(o.hold)line(text('hold')+' · '+o.hold,true);mini.textContent=key+' · '+o.type;
 const b=document.createElement('button');b.textContent=text('showMember');b.onclick=()=>openOwner(o.id);el.append(b);return;}
 if(!m)return;
 const n=barByMark.get(key)?.length||0;line('T'+m.dia+' · '+text(m.group));line(text('scheduled')+' '+fmt(m.qty)+'  /  '+text('modelled')+' '+fmt(n));
 line(text('length')+'  '+(Number.isFinite(m.length)?fmt(m.length)+' mm':text('noLength')));
 if(state.owner)line(text('localCount')+' '+fmt((barByMark.get(key)||[]).filter(b=>related(b.owner,state.owner)).length),true);
 if(m.segments?.length)line(text('segments')+'  '+m.segments.map((s,i)=>String.fromCharCode(65+i)+' '+(typeof s==='number'?fmt(s):String(s))).join('  /  ')+' mm',true);
 if(m.shape)line(text('shape')+'  '+m.shape,true);if(m.status){const known={'典型剖面试排':'Trial from typical section','R05 面筋端部待确认':'R05 · Top bar ends to be confirmed','R05 施工马凳试排':'R05 · Trial construction chair','R03/R04 70D 错接试排':'R03/R04 · Trial staggered 70D lap','R04/R06 箍筋复核':'R04/R06 · Link arrangement under review'};line(typeof m.status==='object'?(m.status[state.lang]||''):(state.lang==='en'?known[m.status]||m.status:m.status),true);}if(!n)line(text('outside'),true);
 appendBarPopup(badge,m,mini);
}
function savedList(){options('savedCuts',[['',text('saved')],...state.saved.map((s,i)=>[String(i),s.name])],'');}
function readout(){
 if(!data)return;const lock=(state.mode==='iso'&&!state.cut)||Number($('explode').value)>0;const mode=state.measure,p=state.measurement;const need=mode==='angle'?3:2;
 $('measureMode').disabled=lock;$('measureClear').disabled=lock;$('openMeasure').disabled=lock;touchScene.dataset.measuring=String(!lock&&mode!=='off');$('openMeasure').setAttribute('aria-pressed',String(touchPanel==='measure'||mode!=='off'));
 if(lock){$('measureResult').textContent='';$('openMeasure').title=text('orthoOnly');return;}
 if(mode==='off'){$('measureResult').textContent='';return;}
 if(p.length<need){$('measureResult').textContent=text(mode==='angle'?'angleHint':'snap');return;}
 const dx=p[1][0]-p[0][0],dy=p[1][1]-p[0][1];
 if(mode==='angle'){const sx=p[2][0]-p[1][0],sy=p[2][1]-p[1][1],d=Math.hypot(dx,dy)*Math.hypot(sx,sy);$('measureResult').textContent=d?fmt(Math.acos(Math.max(-1,Math.min(1,(-dx*sx-dy*sy)/d)))*180/Math.PI)+'°':'—';}
 else $('measureResult').textContent=fmt(mode==='aligned'?Math.hypot(dx,dy):Math.max(Math.abs(dx),Math.abs(dy)))+' mm';
}
function snap(p){
 let best=11,chosen=null;for(const seg of screen){for(const q of [seg.a,seg.b]){const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<best){best=d;chosen=q;}}}
 if(!chosen){for(const seg of screen){const {d,q}=dist2(p,seg.a,seg.b);if(d<best){best=d;chosen=q;}}}return chosen;
}
function measurePick(p){
 if(state.measurement.length===(state.measure==='angle'?3:2))state.measurement=[];
 const q=snap(p)||p;const axes=basis();state.measurement.push([dot(state.pivot,axes[0])+(q[0]-width/2-state.pan[0])/state.scale,dot(state.pivot,axes[1])+(q[1]-height/2-state.pan[1])/state.scale]);readout();schedule();
}
function paintMeasure(){
 if(state.measure==='off')return;const b=basis(),to=p=>[(p[0]-dot(b[0],state.pivot))*state.scale+width/2+state.pan[0],(p[1]-dot(b[1],state.pivot))*state.scale+height/2+state.pan[1]];
 const nums=state.measurement.map(to);ctx.strokeStyle=ctx.fillStyle=(window.RebarPresentation?.paint("#ffe285")??"#ffe285");ctx.lineWidth=2;ctx.beginPath();
 nums.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke();
 nums.forEach(p=>{ctx.beginPath();ctx.arc(p[0],p[1],3,0,2*Math.PI);ctx.fill();});
 if(nums.length>1){ctx.font='bold 13px system-ui';ctx.fillText($('measureResult').textContent,nums[1][0]+6,nums[1][1]-8);}
 if(state.hover){const q=snap(state.hover);if(q)ctx.strokeRect(q[0]-4,q[1]-4,8,8);}
}
const pointers=new Map();
const localPoint=e=>{const r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];};
function pinch(){const [a,b]=pointers.values();return b?{p:[(a[0]+b[0])/2,(a[1]+b[1])/2],d:Math.hypot(b[0]-a[0],b[1]-a[1])}:null;}
function orbit(dx,dy){if(state.mode!=='iso'||state.cut){state.pan[0]+=dx;state.pan[1]+=dy;return;}state.yaw-=dx*.008;state.pitch=Math.min(1.56,Math.max(-1.56,state.pitch+dy*.007));}
function showMenu(p){
 const hitItem=hit(p);if(!hitItem){choose([]);$('barContextMenu').hidden=true;return;}choose([hitItem.id],'replace',hitItem.owner);
 $('contextMark').textContent=hitItem.id;const rect=canvas.getBoundingClientRect();$('barContextMenu').hidden=false;$('barContextMenu').style.left=(rect.left+Math.max(0,Math.min(width-190,p[0])))+'px';$('barContextMenu').style.top=(rect.top+Math.max(0,Math.min(height-135,p[1])))+'px';$('barColor').disabled=!marks.has(hitItem.id);$('barColor').value=state.colours.get(hitItem.id)||palette[marks.get(hitItem.id)?.group]||'#9bb7c8';
}
function hideSelected(){
 for(const id of state.selected)state.hidden.add(id);choose([]);$('barContextMenu').hidden=true;schedule();
}
function pointerStart(e){
 if(!data||pointers.size>=2)return;e.preventDefault();canvas.setPointerCapture(e.pointerId);canvas.focus({preventScroll:true});$('barContextMenu').hidden=true;
 const at=localPoint(e);pointers.set(e.pointerId,at);if(pointers.size>1){selectionBox=null;drag=null;return;}
 const isTouch=e.pointerType==='touch',t=touchPanel==='frame'?({replace:'frame',add:'frameAdd',remove:'frameDel'}[frameMode]):'normal';if(touchPanel==='views'||touchPanel==='layers')closePanel();
 let kind=isTouch?(state.measure!=='off'?'measure':t!=='normal'?'box':'touch'):e.button===1?(e.shiftKey?'orbit':'pan'):e.button===2?'context':state.measure!=='off'?'measure':'box';
 let action=isTouch?(t==='frameAdd'?'add':t==='frameDel'?'remove':'replace'):e.ctrlKey?'add':e.shiftKey?'remove':'replace';
 drag={start:at,kind,action,moved:false,canPick:true};if(kind==='pan'||kind==='orbit')canvas.style.cursor='grabbing';
}
function pointerMove(e){
 const at=localPoint(e),old=pointers.get(e.pointerId);if(!old){if(state.measure!=='off'){state.hover=at;schedule();}return;}
 const before=pinch();pointers.set(e.pointerId,at);if(before){const after=pinch();zoomAt(after.d/Math.max(1,before.d),before.p,after.p);return;}
 if(!drag)return;const dx=at[0]-old[0],dy=at[1]-old[1];drag.moved||=Math.hypot(at[0]-drag.start[0],at[1]-drag.start[1])>=4;
 if(drag.kind==='pan'){state.pan[0]+=dx;state.pan[1]+=dy;}else if(drag.kind==='orbit'||(drag.kind==='touch'&&drag.moved))orbit(dx,dy);else if(drag.kind==='box'&&drag.moved)selectionBox=[drag.start,at];else if(drag.kind==='measure')state.hover=at;schedule();
}
function pointerEnd(e,allow){
 if(!pointers.delete(e.pointerId))return;const at=localPoint(e);if(allow&&drag?.canPick){
  if(drag.kind==='box'&&drag.moved)choose(windowHits(drag.start,at),drag.action);
  else if(!drag.moved&&drag.kind==='context')showMenu(at);
  else if(!drag.moved&&drag.kind==='measure')measurePick(at);
  else if(!drag.moved&&(drag.kind==='touch'||drag.kind==='box')){const entry=hit(at);choose(entry?[entry.id]:[],drag.action,entry?.owner);}
 }
 selectionBox=null;const left=pointers.values().next().value;drag=left?{start:left,kind:'touch',moved:true,canPick:false}:null;state.hover=null;canvas.style.cursor='';schedule();
}
const touchScene=document.querySelector('.scene'),reviewMain=document.querySelector('main');
const panelButtons={views:$('openViews'),layers:$('openLayers'),frame:$('openFrame'),measure:$('openMeasure')};
let touchPanel='',frameMode='replace',quickSection='',detailOpen=false;
function setTouchPanel(panel){
 touchPanel=panel;touchScene.dataset.panel=panel;
 reviewMain.toggleAttribute('data-drawer-open',panel==='layers');
 $('framePanel').hidden=panel!=='frame';
 for(const [name,button] of Object.entries(panelButtons)){
  button.setAttribute('aria-expanded',String(name===panel));
  button.setAttribute('aria-pressed',String(name===panel||(name==='measure'&&state.measure!=='off')));
 }
}
function closePanel(){setTouchPanel('');}
function initialOrientation(){
 const portrait=width<570&&height>width;
 state.yaw=portrait?1.44:.54;state.pitch=portrait?.92:.56;
}
function syncView(){
 const active=state.cut?quickSection:state.mode;
 for(const b of document.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed',String(b.dataset.view===active));
 $('direction').value=state.cut?'':state.mode;$('cutEnabled').checked=!!state.cut;
 if(state.cut){const {axis,pos,thick,side}=state.cut;$('cutInfo').textContent=xyz[axis]+' = '+fmt(pos)+' mm · '+(side==='slice'?text('thickness')+' '+fmt(thick):text(side));}
 if(touchPanel==='views')closePanel();
}
function restoreCurrent(){
 if(!state.cut&&state.mode==='iso')initialOrientation();state.measurement=[];state.hover=null;
 refit();syncView();readout();schedule();
}
function setView(mode){
 if(mode==='a'||mode==='b'){
  const axis=mode==='a'?1:0;
  $('cutAxis').value=String(axis);$('cutThickness').value=150;$('cutSide').value='slice';$('explode').value=0;quickSection=mode;
  const pos=mid(focusBounds())[axis],positions=axis===1?data.grids.y:data.grids.x;
  const anchor=state.owner?pos:positions.reduce((a,b)=>Math.abs(a.at-pos)<Math.abs(b.at-pos)?a:b).at;
  setAxis(anchor);applyCut(true,true);return;
 }
 state.cut=null;quickSection='';state.mode=mode||'iso';if(mode==='iso'){state.measure='off';$('measureMode').value='';}restoreCurrent();
}
function setAxis(pos){
 const k=+$('cutAxis').value,lo=Math.floor(extents[0][k]),hi=Math.ceil(extents[1][k]);
 for(const id of ['cutPosition','cutSlider']){const el=$(id);el.min=lo;el.max=hi;if(pos!==undefined)el.value=String(Math.round(pos));}
}
function applyCut(fit=true,quick=false){
 const axis=+$('cutAxis').value,raw=Number($('cutPosition').value),thick=Math.max(0,Number($('cutThickness').value));
 if(!Number.isFinite(raw)||!Number.isFinite(thick))return;const pos=Math.max(+($('cutSlider').min),Math.min(+($('cutSlider').max),raw));
 const side={slice:'slice',less:'lower',more:'upper'}[$('cutSide').value];
 state.cut={axis,pos,thick,side};if(!quick)quickSection='';$('cutPosition').value=pos;$('cutSlider').value=pos;
 $('explode').value=0;state.measurement=[];state.hover=null;syncView();if(fit)refit();readout();schedule();
}
function clearCut(){
 if(!state.cut)return;const face=['right','front','top'][state.cut.axis];state.cut=null;quickSection='';state.mode=face;syncView();readout();schedule();
}
function clearMeasurement(){state.measurement=[];state.hover=null;readout();schedule();}
function finishMeasure(){state.measure='off';$('measureMode').value='';clearMeasurement();closePanel();}
function flagMark(bar){return /\bR\d+/.test(marks.get(bar.mark)?.status||'')||Boolean(owners.get(bar.owner)?.hold);}
function bind(){
 bindStandardUI();
 $('language').onchange=()=>{state.lang=$('language').value;labelAll();};
 for(const [name,button] of Object.entries(panelButtons))button.onclick=()=>{if(name==='measure'&&button.disabled)return;setTouchPanel(touchPanel===name?'':name);};
 for(const b of document.querySelectorAll('[data-frame-mode]'))b.onclick=()=>{frameMode=b.dataset.frameMode;for(const node of document.querySelectorAll('[data-frame-mode]'))node.setAttribute('aria-pressed',String(node===b));};
 $('finishFrame').onclick=$('closeLayers').onclick=closePanel;$('finishMeasure').onclick=finishMeasure;
 for(const b of document.querySelectorAll('[data-view]'))b.onclick=()=>setView(b.dataset.view);
 $('direction').onchange=e=>setView(e.target.value);$('reset').onclick=()=>{choose([]);$('explode').value=0;restoreCurrent();};
 $('zoomIn').onclick=()=>zoomAt(1.25,[width/2,height/2]);$('zoomOut').onclick=()=>zoomAt(.8,[width/2,height/2]);$('variant').onchange=e=>openOwner(e.target.value);
 $('focusMode').onchange=e=>{state.focus=e.target.value==='only'?'solo':'highlight';schedule();};
 $('clearSelection').onclick=()=>choose([]);$('hideBarGroup').onclick=hideSelected;$('restoreHidden').onclick=()=>{state.hidden.clear();card();schedule();};
 $('barColor').oninput=e=>{for(const id of state.selected)if(marks.has(id))state.colours.set(id,e.target.value);schedule();};
 $('barColor').onchange=()=>{$('barContextMenu').hidden=true;choose([]);};$('resetBarColor').onclick=()=>{for(const id of state.selected)state.colours.delete(id);$('barContextMenu').hidden=true;choose([]);};
 $('fixedConcrete').onchange=e=>{if(e.target.checked)state.visible.add('concrete');else state.visible.delete('concrete');buildLayers();schedule();};
 $('layersAll').onclick=()=>{state.visible=new Set(Object.keys(palette).filter(k=>k!=='concrete'||state.visible.has(k)));buildLayers();schedule();};$('layersNone').onclick=invertLayers;
 $('explode').oninput=()=>{if(+($('explode').value)){state.measure='off';$('measureMode').value='';}clearMeasurement();};
 $('showWarnings').onchange=schedule;
 $('cutEnabled').onchange=e=>{if(e.target.checked)applyCut(true);else clearCut();};
 $('cutAxis').onchange=()=>{setAxis(mid(focusBounds())[+$('cutAxis').value]);if(state.cut)applyCut(true);};$('cutSide').onchange=()=>{if(state.cut)applyCut(false);};
 $('cutSlider').oninput=e=>{$('cutPosition').value=e.target.value;applyCut(!state.cut);};$('cutPosition').oninput=()=>{if($('cutPosition').value!=='')applyCut(!state.cut);};$('cutThickness').oninput=()=>{if(state.cut)applyCut(false);};
 $('cutFace').onclick=()=>{applyCut(true);closePanel();};$('cutClear').onclick=clearCut;
 $('cutSave').onclick=()=>{if(!state.cut)applyCut();const name=$('cutName').value.trim()||xyz[state.cut.axis]+'='+state.cut.pos;state.saved.push({name,cut:{...state.cut},owner:state.owner});savedList();$('savedCuts').value=String(state.saved.length-1);};
 $('savedCuts').onchange=e=>{if(e.target.value==='')return;const s=state.saved[+e.target.value];openOwner(s.owner);$('cutAxis').value=s.cut.axis;$('cutSide').value={slice:'slice',lower:'less',upper:'more'}[s.cut.side];$('cutThickness').value=s.cut.thick;setAxis(s.cut.pos);applyCut();closePanel();};
 $('cutDelete').onclick=()=>{if($('savedCuts').value==='')return;state.saved.splice(Number($('savedCuts').value),1);savedList();};
 $('measureMode').onchange=e=>{state.measure=e.target.value||'off';clearMeasurement();if(state.measure!=='off')closePanel();};$('measureClear').onclick=clearMeasurement;
 canvas.onpointerdown=pointerStart;canvas.onpointermove=pointerMove;canvas.onpointerup=e=>pointerEnd(e,true);canvas.onpointercancel=canvas.onlostpointercapture=e=>pointerEnd(e,false);canvas.onpointerleave=()=>{state.hover=null;schedule();};canvas.oncontextmenu=e=>e.preventDefault();
 canvas.addEventListener('auxclick',e=>{if(e.button===1)e.preventDefault();});canvas.addEventListener('wheel',e=>{e.preventDefault();if(data)zoomAt(Math.exp(-e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?height:1)*.0015),localPoint(e));},{passive:false});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('barContextMenu').hidden)$('barContextMenu').hidden=true;else if(touchPanel)closePanel();else if(state.measure!=='off')finishMeasure();else choose([]);schedule();}
  if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
  if(e.key==='Home'){e.preventDefault();restoreCurrent();return;}if(e.target!==canvas)return;
  if(e.key==='+'||e.key==='=')zoomAt(1.15,[width/2,height/2]);else if(e.key==='-')zoomAt(.87,[width/2,height/2]);else if(e.key.startsWith('Arrow')){e.preventDefault();orbit(e.key==='ArrowLeft'?-15:e.key==='ArrowRight'?15:0,e.key==='ArrowUp'?-15:e.key==='ArrowDown'?15:0);schedule();}
 });
 const resize=()=>{const b=canvas.getBoundingClientRect();const ratio=width&&height?Math.min(b.width/width,b.height/height):1;width=b.width;height=b.height;if(data&&frameBounds){state.scale*=ratio;state.pan=state.pan.map(v=>v*ratio);}schedule();};
 new ResizeObserver(resize).observe(canvas);resize();
}
async function start(){
 labelAll();try{
  const d=workshopModel;if(!Array.isArray(d.feet)||!d.feet.length||!Array.isArray(d.bars)||!Array.isArray(d.marks))throw Error('Invalid geometry');
  state.lang=new URLSearchParams(location.search).get('lang')==='zh'?'zh':'en';$('language').value=state.lang;
  data=d;boxes=[...d.feet.map(o=>({...o,kind:'footing'})),...d.columns.map(o=>({...o,kind:'column'}))];
  for(const o of boxes)o.bounds=[[o.x-o.w/2,o.y-o.l/2,o.bottom],[o.x+o.w/2,o.y+o.l/2,o.top]];
  owners=new Map(boxes.map(o=>[o.id,o]));marks=new Map(d.marks.map(m=>[m.mark,m]));barByMark=new Map;
  const world=boxes.flatMap(o=>o.bounds);for(const b of d.bars){if(!barByMark.has(b.mark))barByMark.set(b.mark,[]);barByMark.get(b.mark).push(b);for(const p of b.points)world.push(p);}
  extents=bounds(world);frameBounds=bounds(boxes.flatMap(o=>o.bounds));bind();initialOrientation();setAxis(mid(extents)[+$('cutAxis').value]);labelAll();refit();$('message').textContent='';
 }catch(error){console.error(error);$('message').textContent=text('failure');}
}
// Shared trench-style controls for the existing member and bar renderers.
const barMarkField = document.querySelector('#barMark,#steelMark');
function variantBars(mark) {
 return (barByMark.get(mark) || []).filter(bar => related(bar.owner, state.owner));
}

function displayDimensions(mark, points) {
 if (mark.segments?.length) return {values: mark.segments, source: 'existing BBS'};
 return {values: points.slice(1).map((point, i) => Math.round(Math.hypot(
  ...point.map((v, axis) => v - points[i][axis])) + mark.dia)), source: 'model'};
}

function syncMarkSelection() {
 const [key] = state.selected;
 barMarkField.value = state.selected.size === 1 && marks.has(key) ? key : '';
}

function locateBarMark(key) {
 if(viewerNavigation){viewerNavigation.select(key?[key]:[],{showAll:true});return;}
 const mark = marks.get(key);
 if (!mark || !variantBars(key).length) {
  choose([]);
  return;
 }
 state.visible.add(mark.group);
 state.hidden.delete(key);
 for (const bar of variantBars(key)) state.hidden.delete(bar.owner);
 buildLayers();
 choose([key]);
 closePanel();
}

function filterBarMarks() {
 const query = window.RebarMarkTree ? '' : $('markSearch').value.trim().toLowerCase();
 const rows = data.marks.filter(mark => variantBars(mark.mark).length &&
  mark.mark.toLowerCase().includes(query));
 const selected = [...state.selected].find(key => marks.has(key));
 barMarkField.replaceChildren(opt('', text('allMarks')),
  ...rows.map(mark => opt(mark.mark, mark.mark + ' · ' +
   (mark.name?.[state.lang === 'en' ? 0 : 1] ?? 'T' + mark.dia))));
 if (rows.some(mark => mark.mark === selected)) barMarkField.value = selected;
 return rows;
}

function refreshStandardUI() {
 filterBarMarks();
 let count = 0, length = 0, weight = 0, groups = 0;
 const list = $('auditList');
 list.replaceChildren();
 for (const mark of data.marks) {
  const bars = variantBars(mark.mark);
  if (!bars.length) continue;
  groups++;
  count += bars.length;
  length += mark.length * bars.length;
  weight += (mark.ton == null ? mark.length * mark.dia ** 2 / 162.2 / 1e6
   : mark.ton / mark.qty) * bars.length;
  const row = document.createElement('div');
  row.className = 'audit-row';
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = mark.mark;
  button.onclick = () => {
   $('markSearch').value = '';
   filterBarMarks();
   locateBarMark(mark.mark);
  };
  const dims = displayDimensions(mark, bars[0].points);
  const source = dims.source === 'model' ? ' · ' + infoText('model', '模型') : '';
  row.append(button, document.createTextNode(
   ' · T' + mark.dia + ' · ' + fmt(bars.length) + ' × ' + fmt(mark.length) + ' mm' +
   ' · ' + dims.values.map(fmt).join(' / ') + ' mm' + source));
  list.append(row);
 }
 $('summary').textContent = groups + infoText(' groups · ', ' 组 · ') + fmt(count) +
  infoText(' bars · ', ' 根 · ') + (length / 1000).toFixed(3) + ' m · ' + weight.toFixed(3) + ' t';
 $('variant').setAttribute('aria-label', text('member'));
}

function bindStandardUI() {
 barMarkField.onchange = () => locateBarMark(barMarkField.value);
 $('markSearch').oninput = filterBarMarks;
 $('markSearch').onkeydown = event => {
  if (event.key !== 'Enter') return;
  const choices = [...barMarkField.options].slice(1);
  const query = event.currentTarget.value.trim().toLowerCase();
  const exact = choices.find(option => option.value.toLowerCase() === query);
  if (exact || choices.length === 1) locateBarMark((exact || choices[0]).value);
 };
}

function invertLayers() {
 state.visible = new Set(Object.keys(palette).filter(key =>
  key === 'concrete' ? state.visible.has(key) : !state.visible.has(key)));
 buildLayers();
 schedule();
}

function toggleSolo(key) {
 const concrete = state.visible.has('concrete');
 const alreadySolo = state.visible.has(key) && state.visible.size === 1 + Number(concrete);
 state.visible = new Set(Object.keys(palette).filter(layer =>
  layer === 'concrete' ? concrete : alreadySolo || layer === key));
 buildLayers();
 schedule();
}

function svgElement(tag, attributes) {
 const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
 for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
 return element;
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
function drawBarShape(points, values, shape) {
 const [lo, hi] = bounds(points);
 const spans = hi.map((value, i) => value - lo[i]);
 const [u, v] = [0, 1, 2].sort((a, b) => spans[b] - spans[a]).slice(0, 2).sort((a, b) => a - b);
 const center = mid([lo, hi]);
 const scale = Math.min(126 / Math.max(1, spans[u]), 104 / Math.max(1, spans[v]));
 // As in the slab viewer, give shallow hooks enough room to show their bends.
 const scaleX = spans[u] ? Math.max(scale, 15 / spans[u]) : scale;
 const scaleY = spans[v] ? Math.max(scale, 15 / spans[v]) : scale;
 const xy = points.map(p => [(p[u] - center[u]) * scaleX, (center[v] - p[v]) * scaleY]);
 cardStretch(xy,points,126,104);
 const svg = svgElement('svg', {role:'img', 'aria-label':infoText(
  'Bar shape with outside dimensions in millimetres', '钢筋形状及外包尺寸，单位毫米')});
 svg.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none';
 document.body.append(svg);
 const stroke = svgElement('polyline', {points:xy.map(p => p.join(',')).join(' '),
  fill:'none', stroke:'#8ee5ff', 'stroke-width':2.5, 'stroke-linejoin':'round'});
 svg.append(stroke);
 const lengths = points.slice(1).map((point, i) => Math.hypot(
  ...point.map((value, axis) => value - points[i][axis])));
 // Links and chairs repeat dimensions on opposite sides. The tank's
 // discretized bends have short edges between the main straight runs.
 const anchors = shape === '52' ? [2, 3, 0] : shape === '98' ? [0, 1, 2]
  : lengths.map((_, i) => i).sort((a, b) => lengths[b] - lengths[a]).slice(0, values.length).sort((a, b) => a - b);
 const boxes = [];
 values.forEach((value, i) => {
  const edge = anchors[i];
  const [a, b] = [xy[edge], xy[edge + 1]];
  const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2;
  const vertical = Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]);
  const label = svgElement('text', {'text-anchor':'middle', fill:'#f2f7ff',
   'font-family':'system-ui', 'font-weight':700, 'font-size':14, stroke:'#101c2b',
   'stroke-width':3, 'paint-order':'stroke'});
  label.textContent = fmt(value);
  svg.append(label);
  const measured = label.getBBox();
  const sign = (vertical ? x : y) > 0 ? 1 : -1;
  const offset = (vertical ? measured.width : measured.height) / 2 + 8;
  let px, py, box;
  for (let lane = 0; ; lane++) {
   const along = (lane % 2 ? -1 : 1) * Math.ceil(lane / 2) * (vertical ? 19 : measured.width + 4);
   const distance = sign * (offset + 18 * Math.floor(lane / 5));
   px = x + (vertical ? distance : along);
   py = y + (vertical ? along : distance);
   box = {x:px + measured.x, y:py - measured.height / 2, w:measured.width, h:measured.height};
   if (!boxes.some(other => box.x < other.x + other.w + 4 && box.x + box.w + 4 > other.x &&
    box.y < other.y + other.h + 4 && box.y + box.h + 4 > other.y)) break;
  }
  label.setAttribute('x', px);
  label.setAttribute('y', py - measured.y - measured.height / 2);
  svg.insertBefore(svgElement('line', {x1:x,y1:y,x2:px,y2:py,stroke:'#8295aa','stroke-width':.7}), stroke);
  boxes.push(box);
 });
 const box = svg.getBBox();
 const pad = 6;
 const width = Math.ceil(box.width + pad * 2), height = Math.ceil(box.height + pad * 2);
 svg.setAttribute('viewBox', [box.x - pad, box.y - pad, width, height].join(' '));
 svg.setAttribute('width', width);
 svg.setAttribute('height', height);
 svg.remove();
 svg.removeAttribute('style');
 return {svg, centerline: lengths.reduce((sum, length) => sum + length, 0)};
}

function appendBarPopup(badge, mark, title) {
 const bars = variantBars(mark.mark);
 title.textContent = mark.mark + ' · T' + mark.dia + ' · ' + fmt(bars.length) + infoText(' bars', ' 根');
 if (!bars.length) return;
 const points = bars[0].points;
 const {values, source} = displayDimensions(mark, points);
 const drawing = drawBarShape(points, values, mark.shape);
 const panel = document.createElement('div');
 panel.className = 'selection-shape';
 const bbs = document.createElement('small');
 bbs.className = 'selection-bbs';
 const prefix = source === 'model' ? infoText('Model outside · ', '模型外包 · ')
  : infoText('BBS outside · ', 'BBS 外包 · ');
 bbs.textContent = prefix + values.map(fmt).join(' / ') + ' mm · ' +
  infoText('Cut length ', '下料长 ') + fmt(mark.length) + ' mm';
 const centerline = document.createElement('small');
 centerline.className = 'selection-centerline';
 centerline.textContent = infoText('Model centreline · ', '模型中心线 · ') + fmt(drawing.centerline) + ' mm';
 panel.append(window.BBSShape?.draw(mark.mark,{english:document.documentElement.lang==='en',replace:drawing.svg}) || drawing.svg, bbs, centerline);
 badge.append(panel);
}

/* Adapter for the tank and workshop member canvases. */
let viewerNavigation;
function installMemberNavigation() {
 const snapshot=()=>({mode:state.mode,yaw:state.yaw,pitch:state.pitch,scale:state.scale,
  pivot:state.pivot.slice(),pan:state.pan.slice(),cut:state.cut&&{...state.cut},
  quickSection,explode:$('explode').value});
 const nativeCard=card;
 card=()=>{
  nativeCard();
  viewerNavigation?.sync(true);
 };
 viewerNavigation=RebarNavigator.install({
  canvas,list:$('auditList'),field:barMarkField,search:$('markSearch'),popup:$('selectionCount'),
  layersNoneInverts:true,
  bars:key=>key?variantBars(key):[],members:key=>[key],center:()=>mid(focusBounds()),
  layerOf:bar=>marks.get(bar.mark)?.group,
  schedule:key=>{
   const record=marks.get(key), bars=variantBars(key);
   if(!record || !bars.length)return null;
   return {bars,layer:record.group,count:record.per,members:record.members,
    dims:displayDimensions(record,bars[0].points).values};
  },
  selected:()=>state.selected,select:keys=>choose(keys),
  shape:(el,key)=>{
   const source=document.createElement('div');
   appendBarPopup(source,marks.get(key),document.createElement('span'));
   if(source.firstElementChild)el.append(...source.firstElementChild.childNodes);
  },
  info:bar=>{
   const m=marks.get(bar.mark);
   return {dia:m.dia,length:m.length??0,kg:m.ton!=null&&m.qty?m.ton*1000/m.qty:undefined};
  },
  hit:(x,y)=>{const item=hit([x,y]);return item?.concrete?null:item?.id;},
  closePanel,resize:schedule,
  snapshot,
  restore:old=>{
   const {quickSection:section,explode,...camera}=old;
   Object.assign(state,camera);quickSection=section;$('explode').value=explode;
   syncView();readout();schedule();
  },
  frame:()=>({scale:state.scale,project:projectFn()}),
  prepare:()=>{
   const mode=state.cut?['right','front','top'][state.cut.axis]:state.mode;
   const faces={top:[0,Math.PI/2],front:[0,0],back:[Math.PI,0],left:[Math.PI/2,0],right:[-Math.PI/2,0],bottom:[0,.1]};
   const [yaw,pitch]=faces[mode]||[state.yaw,state.pitch];
   state.mode='iso';state.cut=null;quickSection='';$('explode').value=0;
   state.measure='off';$('measureMode').value='';state.measurement=[];state.hover=null;
   syncView();readout();return {yaw,pitch};
  },
  move:({yaw,pitch,pivot,scale,x,y})=>{
   Object.assign(state,{yaw,pitch,pivot,scale,pan:[x-width/2,y-height/2]});schedule();
  }
 });
 window.viewerNavigation=viewerNavigation;
}

start();
