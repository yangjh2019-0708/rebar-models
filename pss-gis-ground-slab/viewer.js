"use strict";

// GIS slab rendering and BBS presentation for the shared trench controls.
const gisLayers = {B1:"#ffbc79", B2:"#48cde0", T1:"#f487b1", T2:"#94b6ff"};
const gisMarks = new Map(model.marks.map(row => [row.mark, row]));
const axes = model.axes;
const bays = Array.from({length:5}, (_,i) => ({id:"bay"+i, box:[axes[i+1],2500,axes[i+2],14050]}));
bays.push({id:"west", box:[-300,3300,4200,15550]}, {id:"east", box:[18450,3200,27050,15550]},
          {id:"north", box:[-300,14800,27050,16894]});
let bounds = model.extent, measuredLabels = [];
const dimensionColors = {get measured(){return window.RebarPresentation?.light?"#a31027":"#ff7777";}, get other(){return window.RebarPresentation?.light?"#854700":"#ffc166";}};
let dimensionLayout;
let isoFitAngles;
const gisFaces = [
 ...[0,250].flatMap(z => model.concrete.map(ring => ring.map(([x,y]) => [x,y,z]))),
 ...model.boundary.map(([a,b]) => [[...a,0],[...b,0],[...b,250],[...a,250]])
];
const gisEdges = model.boundary.flatMap(([a,b])=>[[[...a,250],[...b,250]],[[...a,0],[...b,0]],[[...a,0],[...a,250]]]);

function gisSpecs() {
 const records = Object.fromEntries(model.marks.map((row,i) => [row.mark, {
  record:{dims:[row.A,row.B,row.C].filter(value=>value!==null), length:row.len,
          count:row.n,members:2,totalCount:row.n*2,diameter:model.diameter_mm,row:i+1},
  pieces:[]
 }]));
 for (const bar of model.bars) records[bar.mark].pieces.push(bar);
 return records;
}

function dimensionsVisible() {
 return document.getElementById("dimensions").checked && !cutState.enabled && ["top","iso"].includes(mode);
}

function sceneDrawingArea(w,h) {
 const canvasBox=canvas.getBoundingClientRect();
 const viewport=canvas.closest('.model-viewport');
 const view=(viewport.offsetHeight?viewport:canvas.closest('.scene')).getBoundingClientRect();
 const dock=document.querySelector(".touch-dock").getBoundingClientRect();
 const toolbar=document.querySelector(".toolbar").getBoundingClientRect();
 const status=document.querySelector(".status").getBoundingClientRect();
 const legend=document.getElementById("dimensionLegend");
 const canvasTop=canvasBox.top;
 const sideDock=dock.height>100 && dock.top<view.top+view.height/2;
 legend.hidden=!dimensionsVisible();
 const top=toolbar.height && toolbar.top<view.top+view.height/2 ? Math.max(view.top+5,toolbar.bottom+4) : view.top+5;
 legend.style.top=(top-view.top)+"px";
 return {left:view.left-canvasBox.left+4,right:(sideDock?dock.left-6:view.right-4)-canvasBox.left,
  top:top-canvasTop+legend.offsetHeight+3,bottom:Math.min(view.bottom,status.top)-canvasTop-3};
}

function gisProjection(w,h,transform) {
 const area=sceneDrawingArea(w,h);
 const margin=bounds===model.extent?410:0;
 // The slab has broad unannotated margins. Use the measurement extent on
 // compact screens to keep the dimension field legible at the initial fit.
 const compactFit=bounds===model.extent && dimensionsVisible() && (w<460 || h<340);
 // Keep the fit fixed while orbiting so the selected pivot stays on screen.
 const fit=mode==="iso"?basis(...isoFitAngles,modelOrbitCenter,[0,0,0]):transform;
 const corners=compactFit
  ?model.dimensions.flatMap(m=>[fit([m.x1,m.y1,250]),fit([m.x2,m.y2,250])])
  :[bounds[0]-margin,bounds[2]+margin].flatMap(x =>
   [bounds[1]-margin,bounds[3]+margin].flatMap(y => [0,1200].map(z => fit([x,y,z]))));
 const x=corners.map(p=>p[0]), y=corners.map(p=>p[1]);
 const left=Math.min(...x), right=Math.max(...x), top=Math.min(...y), bottom=Math.max(...y);
 const centerX=(area.left+area.right)/2,centerY=(area.top+area.bottom)/2;
 const verticalPadding=compactFit && mode==="iso"?38:12;
 const scale=Math.min(Math.max(1,area.right-area.left-(compactFit?32:14))/Math.max(1,right-left),
  Math.max(1,area.bottom-area.top-(compactFit?verticalPadding:12))/Math.max(1,bottom-top))*zoom;
 const [ox,oy]=[centerX+panX-(left+right)/2*scale,centerY+panY-(top+bottom)/2*scale];
 return {scale,ox,oy,area,project:(q,shift=0)=>{
  const [x,y,z]=transform([q[0],q[1],q[2]+shift]);
  return [ox+x*scale,oy+y*scale,z];
 }};
}

function gisUnderlay(project) {
 if (!document.getElementById('grey').checked || cutState.enabled || ['a','b'].includes(mode)) return;
 if (mode!=="top") {
  const [x,y,X,Y]=model.extent, corners=[[x,y],[X,y],[X,Y],[x,Y]];
  for (const [i,a] of corners.entries()) {
   const b=corners[(i+1)%4];
   const points=[[...a,0],[...b,0],[...b,250],[...a,250]].map(p=>project(p));
   if(points[1][0]>points[0][0])polygon(points,i%2?"#70757c":"#7f858b","#616973");
  }
 }
 fillPlan(model.grey,250,project,"#92959a");
}

function gisOutline(project,path) {
 ctx.lineWidth=.8;
 if(mode!=="top")for(const [a,b] of model.boundary){
  const points=[[...a,0],[...b,0],[...b,250],[...a,250]].map(p=>project(p));
  if(points[1][0]>points[0][0])polygon(points,"#9db4cb66","#17293f");
 }
 outlineFaces=model.concrete.map(ring=>ring.map(([x,y])=>project([x,y,250])));
 ctx.strokeStyle=(window.RebarPresentation?.paint("#adc1d6")??"#adc1d6");
 for(const edge of model.boundary){
  path(edge.map(p=>project([...p,250])));
  ctx.stroke();
 }
}

function gisOverlay(project,w,h,area) {
 if(!cutState.enabled && !["a","b"].includes(mode)){
  if(flags.concrete){
 const opacity=Number(document.getElementById("opacity").value)/100*(selectionMarks().size?.5:1);
   fillPlan(model.concrete,250,project,"rgba(202,221,237,"+opacity+")");
   if(!outlineSelected){
    ctx.beginPath();
    for (const edge of model.boundary) trace(edge.map(p=>project([...p,250])));
    ctx.lineWidth=1.2;ctx.strokeStyle=(window.RebarPresentation?.paint("#172337")??"#172337");ctx.stroke();
   }
  }
  if(document.getElementById("grey").checked)drawColumns(project);
  if(document.getElementById("axes").checked)drawGridBubbles(project,w,h);
 }
 const c=canvas.getBoundingClientRect(), container=canvas.closest('.model-viewport');
 const view=(container.offsetHeight?container:canvas.closest('.scene')).getBoundingClientRect();
 drawAxes(project,view.right-c.left,view.bottom-c.top);
 measuredLabels=[];
 // Reflow the labels at the destination instead of solving their placement
 // on every animation frame.
 if(dimensionsVisible()&&window.RebarPresentation&&!window.RebarPresentation.moving&&!viewerNavigation?.isMoving()){
  ctx.save();
  if(selectionMarks().size&&!window.RebarPresentation?.light)ctx.globalAlpha=.38;
  drawDimensions(project,area);
  ctx.restore();
 }
}

function trace(points) {
 ctx.moveTo(points[0][0], points[0][1]);
 for (const p of points.slice(1)) ctx.lineTo(p[0], p[1]);
}

function fillPlan(faces, z, project, fill) {
 ctx.beginPath();
 for (const ring of faces) {
  trace(ring.map(([x,y]) => project([x,y,z])));
  ctx.closePath();
 }
 ctx.fillStyle = fill;
 ctx.fill();
}

function polygon(points, fill, stroke) {
 ctx.beginPath(); trace(points); ctx.closePath();
 ctx.fillStyle = fill; ctx.fill();
 if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
}

function drawGridBubbles(project, w, h) {
 ctx.lineWidth = 1;
 ctx.font = "600 10px system-ui";
 ctx.textAlign = "center"; ctx.textBaseline = "middle";
 const bubbles = [];
 function axis(a,b,label,spread=false) {
  const p = project(a), q = project(b);
  if (spread && Math.hypot(q[0]-p[0],q[1]-p[1]) > 1) {
   const length = Math.hypot(q[0]-p[0],q[1]-p[1]);
   const dx = (q[0]-p[0])/length, dy = (q[1]-p[1])/length;
   for (const [tip, sign] of [[p,-1],[q,1]]) {
    for (let i=0; i<18 && bubbles.some(([x,y]) => Math.hypot(x-tip[0],y-tip[1]) < 19); i++) {
     const x = tip[0]+sign*dx, y = tip[1]+sign*dy;
     if (x < 10 || x > w-10 || y < 10 || y > h-10) break;
     tip[0] = x; tip[1] = y;
    }
   }
  }
  ctx.setLineDash([4,5]); ctx.strokeStyle = (window.RebarPresentation?.paint("#b6c9df76")??"#b6c9df76"); ctx.beginPath(); trace([p,q]); ctx.stroke();
  ctx.setLineDash([]);
  for (const [x,y] of [p,q]) {
   if (x < 10 || x > w-10 || y < 10 || y > h-10) continue;
   bubbles.push([x,y]);
   ctx.beginPath(); ctx.arc(x,y,9,0,2*Math.PI);
   ctx.fillStyle = (window.RebarPresentation?.paint("#182b40")??"#182b40"); ctx.fill(); ctx.strokeStyle = (window.RebarPresentation?.paint("#a9bdcf")??"#a9bdcf"); ctx.stroke();
   ctx.fillStyle = "#fff"; ctx.fillText(label,x,y);
  }
 }
 for (const [i,x] of axes.entries()) axis([x,-820,250],[x,17208,250],String(i+4));
 axis([-620,0,250],[27370,0,250],"A",true);
 axis([-620,16400,250],[27370,16400,250],"B",true);
}

function labelBox(x,y,width,height,ux=1,uy=0) {
 const w=width/2, h=height/2;
 return {x,y,w,h,ux,uy,rx:Math.abs(ux)*w+Math.abs(uy)*h,ry:Math.abs(uy)*w+Math.abs(ux)*h};
}

function labelsOverlap(a,b) {
 const x=b.x-a.x,y=b.y-a.y;
 if(Math.abs(x)>=a.rx+b.rx || Math.abs(y)>=a.ry+b.ry) return false;
 // Separate rectangles along either rectangle's text axis or normal.
 for(const [u,v] of [[a.ux,a.uy],[-a.uy,a.ux],[b.ux,b.uy],[-b.uy,b.ux]]){
  const radius=p=>Math.abs(p.ux*u+p.uy*v)*p.w+Math.abs(p.ux*v-p.uy*u)*p.h;
  if(Math.abs(x*u+y*v)>=radius(a)+radius(b))return false;
 }
 return true;
}

function dimensionCandidates(line,area,obstacles,fontSize) {
 const {a,b,length,width,ux,uy}=line;
 const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
 const step=area.bottom-area.top<300?3:4;
 // Limit candidate slides to the portion of the line near the viewport.
 const center=[(area.left+area.right)/2,(area.top+area.bottom)/2];
 const along=(center[0]-mx)*ux+(center[1]-my)*uy;
 const reach=Math.hypot(area.right-area.left,area.bottom-area.top)/2+40;
 const lo=Math.max(-length/2-12,along-reach),hi=Math.min(length/2+12,along+reach);
 const slides=[];
 for(let n=Math.ceil(lo/step)*step;n<=hi;n+=step)slides.push(n);
 const offsets=[fontSize*.8,-fontSize*.8,0,fontSize*1.45,-fontSize*1.45,22,-22,28,-28];
 const candidates=[];
 for(const n of offsets)for(const slide of slides){
  const box=labelBox(mx+ux*slide-uy*n,my+uy*slide+ux*n,width,fontSize+2,ux,uy);
  if(box.x-box.rx<area.left || box.x+box.rx>area.right ||
     box.y-box.ry<area.top || box.y+box.ry>area.bottom ||
     obstacles.some(p=>labelsOverlap(box,p)))continue;
  const along=Math.max(-length/2,Math.min(length/2,slide));
  box.anchor=[mx+ux*along,my+uy*along];
  // Prefer a small normal gap and keep the text near the dimension midpoint.
  box.cost=Math.abs(slide)*.55+Math.abs(Math.abs(n)-fontSize*.8)+(n<0?.3:0)+(n===0?2:0);
  candidates.push(box);
 }
 return candidates.sort((a,b)=>a.cost-b.cost);
}

function placeDimensionLabels(lines,area,obstacles,fontSize) {
 const choices=lines.map(line=>({line,options:dimensionCandidates(line,area,obstacles,fontSize)}));
 choices.sort((a,b)=>a.options.length-b.options.length);
 const placed=new Map();
 for(const choice of choices){
  const occupied=[...placed.values()];
  const box=choice.options.find(candidate=>!occupied.some(p=>labelsOverlap(candidate,p)));
  if(box)placed.set(choice.line,box);
 }
 // Move a conflicting label to another candidate on its own dimension.
 // A deterministic tie-breaker lets the search escape alternating placements.
 const viable=choices.filter(choice=>choice.options.length);
 let best=new Map(placed), seed=2463534242;
 const random=()=>{
  seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;
  return (seed>>>0)/4294967296;
 };
 const visits=new Map();
 for(let attempt=0;attempt<420&&best.size<viable.length;attempt++){
  const missing=viable.filter(({line})=>!placed.has(line));
  const {line,options}=missing[Math.floor(random()*missing.length)];
  const occupied=[...placed];
  let next,displaced,score=Infinity;
  for(const box of options){
   const conflicts=occupied.filter(([,p])=>labelsOverlap(box,p));
   const penalty=conflicts.length*40+(visits.get(box)||0)*10+box.cost+random()*6;
   if(penalty>=score)continue;
   next=box;displaced=conflicts;score=penalty;
  }
  for(const [other] of displaced)placed.delete(other);
  placed.set(line,next);
  visits.set(next,(visits.get(next)||0)+1);
  if(placed.size>best.size)best=new Map(placed);
 }
 for(const {line,options} of choices){
  const current=best.get(line);
  if(!current)continue;
  const neighbors=[...best].filter(([other])=>other!==line).map(([,box])=>box);
  const closer=options.find(box=>box.cost<current.cost&&!neighbors.some(p=>labelsOverlap(box,p)));
  if(closer)best.set(line,closer);
 }
 return [...best].map(([line,box])=>({...box,...line}));
}

function drawDimensions(project,area) {
 ctx.save();
 const fontSize=Math.min(16,11+Math.max(0,Math.log2(zoom))*2);
 ctx.font="700 "+fontSize+"px system-ui";
 ctx.textAlign="center";ctx.textBaseline="middle";
 const canvasBox=canvas.getBoundingClientRect();
 const popup=document.getElementById("selectionCount");
 const obstacles=[];
 if(popup.checkVisibility({checkVisibilityCSS:true})){
  const r=popup.getBoundingClientRect();
  obstacles.push(labelBox(r.left-canvasBox.left+r.width/2,r.top-canvasBox.top+r.height/2,r.width+4,r.height+4));
 }
 const [l,t,r,b]=window.RebarPresentation.gizmoBounds(canvasBox.width,canvasBox.height);
 obstacles.push(labelBox((l+r)/2,(t+b)/2,r-l,b-t));
 const key=JSON.stringify([area,obstacles,fontSize,project([0,0,250]),project([1,0,250]),project([0,1,250])]);
 if(dimensionLayout?.key!==key){
  const lines=[];
  for(const dimension of model.dimensions){
   const a=project([dimension.x1,dimension.y1,250]),b=project([dimension.x2,dimension.y2,250]);
   if(Math.max(a[0],b[0])<area.left || Math.min(a[0],b[0])>area.right ||
      Math.max(a[1],b[1])<area.top || Math.min(a[1],b[1])>area.bottom)continue;
   const dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy);
   if(!Number.isFinite(length)||length<.01)continue;
   const sign=dx<-.01 || (Math.abs(dx)<=.01 && dy>0)?-1:1;
   const ux=dx/length*sign,uy=dy/length*sign;
   const color=dimensionColors[dimension.source==="measured"?"measured":"other"];
   const text=String(dimension.value)+(dimension.source==="measured"?"":"*");
   lines.push({a,b,length,ux,uy,dimension,color,text,width:Math.ceil(ctx.measureText(text).width)+3});
  }
  dimensionLayout={key,fontSize,lines,labels:placeDimensionLabels(lines,area,obstacles,fontSize)};
 }
 ctx.beginPath();ctx.rect(area.left,area.top,area.right-area.left,area.bottom-area.top);ctx.clip();
 ctx.lineWidth=1;
 for(const {a,b,ux,uy,color} of dimensionLayout.lines){
  ctx.strokeStyle=color;ctx.beginPath();
  trace([a,b]);
  for(const p of [a,b])trace([[p[0]-uy*3.5,p[1]+ux*3.5],[p[0]+uy*3.5,p[1]-ux*3.5]]);
  ctx.stroke();
 }
 measuredLabels=dimensionLayout.labels;
 for(const {x,y,anchor,color} of measuredLabels){
  ctx.strokeStyle=color;ctx.beginPath();trace([anchor,[x,y]]);ctx.stroke();
 }
 for(const label of measuredLabels){
  const {x,y,w,h,ux,uy,color,text,dimension}=label;
  ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(uy,ux));
  ctx.fillStyle=(window.RebarPresentation?.paint("#172332")??"#172332");ctx.fillRect(-w,-h,w*2,h*2);
  if(picked.dataset.dimension===dimension.id){ctx.strokeStyle=color;ctx.strokeRect(-w,-h,w*2,h*2);}
  ctx.fillStyle=color;ctx.fillText(text,0,-.35);ctx.restore();
 }
 ctx.restore();
}

function hitDimension(x,y) {
 return measuredLabels.find(p=>{
  const dx=x-p.x,dy=y-p.y;
  return Math.abs(dx*p.ux+dy*p.uy)<=p.w && Math.abs(dy*p.ux-dx*p.uy)<=p.h;
 })?.dimension;
}

function renderDimensionDetail(dimension) {
 const en=document.documentElement.lang==="en";
 const name=en?dimension.label_en:dimension.label_zh;
 const suffix=dimension.source==="measured"?"":"*";
 const heading=document.createElement("strong");
 heading.textContent=name+" · "+dimension.value+suffix+" mm";
 const net=document.createElement("p");
 net.className="note";
 net.textContent=(en?"Net length (dimension − 140)":"净长（尺寸 − 140）")+" · "+mm.format(dimension.net)+" mm";
 const marks=document.createElement("div");
 for(const link of dimension.marks){
  const button=document.createElement("button");
  button.type="button";button.textContent=link.mark;
  button.onclick=()=>locateMark(link.mark);
  marks.append(button);
  if(link.net!==dimension.net){
   const note=document.createElement("span");
   note.textContent=(en?"BBS net ":"料表净长 ")+mm.format(link.net)+" mm";
   marks.append(note);
  }
 }
 picked.replaceChildren(heading,net,marks);
}

function showDimension(dimension) {
 clearSelection();
 picked.dataset.dimension=dimension.id;
 renderDimensionDetail(dimension);
 if(document.getElementById("openLayers").checkVisibility())setTouchPanel("layers");
 picked.scrollIntoView({block:"nearest"});
 schedule();
}

const columns = axes.flatMap(x => [-506,15794].map(y => [x-250,y,x+250,y+1100]));
function drawColumns(project) {
 const faces = [];
 for (const [x,y,X,Y] of columns) {
  const base = [[x,y],[X,y],[X,Y],[x,Y]];
  const top = base.map(p => project([...p,1200]));
  const foot = base.map(p => project([...p,250]));
  for (let i=0; i<4; i++) {
   const j = (i+1)%4, [a,b,c,d] = [foot[i],foot[j],top[j],top[i]];
   if ((b[0]-a[0])*(d[1]-a[1]) >= -1e-6) continue;
   faces.push({points:[a,b,c,d], color:i%2 ? "#747981" : "#858a91"});
  }
  faces.push({points:top,color:"#a7aaae"});
 }
 faces.sort((a,b) => b.points.reduce((n,p)=>n+p[2],0)/b.points.length - a.points.reduce((n,p)=>n+p[2],0)/a.points.length);
 ctx.lineWidth = .7;
 for (const face of faces) polygon(face.points,face.color,"#62676e");
}

