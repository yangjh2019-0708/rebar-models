
/* Orthographic mark navigation. Each viewer supplies its existing camera and BBS renderer. */
const RebarNavigator = (() => {
 const palette = ['#ffd166','#55d9ff','#fa90c6','#82e8a5','#c4a0ff','#ff9c73','#c4e56a','#7faaff'];
 const phrase = (en, zh) => document.documentElement.lang === 'en' ? en : zh;
 const mm = new Intl.NumberFormat(undefined, {maximumFractionDigits: 1});
 const button = (label, action, className) => {
  const el = document.createElement('button');
  el.type = 'button';
  el.textContent = label;
  el.className = className;
  el.onclick = action;
  return el;
 };
 function envelope(points, project, dimensions = 2) {
  const low = Array(dimensions).fill(Infinity), high = Array(dimensions).fill(-Infinity);
  for (const point of points) {
   const p = project(point);
   for (let i = 0; i < dimensions; i++) {
    low[i] = Math.min(low[i], p[i]);
    high[i] = Math.max(high[i], p[i]);
   }
  }
  return {low, high, span: high.map((v,i) => v-low[i])};
 }
 function freeArea(canvas) {
  const c = canvas.getBoundingClientRect();
  const scene = canvas.closest('.scene').getBoundingClientRect();
  const base = [Math.max(c.left,scene.left)+8, Math.max(c.top,scene.top)+8,
   Math.min(c.right,scene.right)-8, Math.min(c.bottom,scene.bottom)-8];
  const rectangles = [...document.querySelectorAll('header,.toolbar,.status,aside,#selectionCount,.touch-dock,#framePanel,#dimensionLegend,.chrome-legend,#measureResult,.nav-back,[data-gizmo]')]
   .filter(el => el.checkVisibility({checkVisibilityCSS:true}))
   .map(el => {const r=el.getBoundingClientRect(); return [r.left-5,r.top-5,r.right+5,r.bottom+5];});
  const gizmo = canvas.dataset.gizmoBounds?.split(',').map(Number);
  if (gizmo) rectangles.push(gizmo.map((v,i) => v + (i%2 ? c.top : c.left)));
  const obstacles = rectangles.map(([x,y,r,b]) => [Math.max(x,base[0]),Math.max(y,base[1]),
   Math.min(r,base[2]),Math.min(b,base[3])]).filter(([x,y,r,b]) => r-x>1 && b-y>1);
  const xs = [...new Set([base[0],base[2],...obstacles.flatMap(r => [r[0],r[2]])])].sort((a,b)=>a-b);
  const ys = [...new Set([base[1],base[3],...obstacles.flatMap(r => [r[1],r[3]])])].sort((a,b)=>a-b);
  let best = base, area = -1;
  for (let i=0;i<xs.length;i++) for (let j=i+1;j<xs.length;j++) {
   for (let k=0;k<ys.length;k++) for (let l=k+1;l<ys.length;l++) {
    const [x,y,r,b] = [xs[i],ys[k],xs[j],ys[l]];
    const size = (r-x)*(b-y);
    if (size<=area || obstacles.some(o => o[0]<r && o[2]>x && o[1]<b && o[3]>y)) continue;
    best=[x,y,r,b];area=size;
   }
  }
  const [x,y,r,b] = best;
  return {x:x-c.left,y:y-c.top,width:r-x,height:b-y};
 }
 function principal(points) {
  let x=0,y=0,xx=0,yy=0,xy=0;
  for (const [a,b] of points) {x+=a;y+=b;xx+=a*a;yy+=b*b;xy+=a*b;}
  const n=points.length;
  xx=xx/n-(x/n)**2; yy=yy/n-(y/n)**2; xy=xy/n-x*y/n**2;
  const distance=Math.hypot(xx-yy,2*xy);
  return [Math.sqrt(Math.max(0,(xx+yy+distance)/2)), Math.sqrt(Math.max(0,(xx+yy-distance)/2))];
 }
 function orientation(bars, points, pivot, slab, modelCenter) {
  const {span} = envelope(points, p=>p, 3);
  const horizontal = Math.max(span[0],span[1],1), short=Math.min(span[0],span[1]);
  const flat = slab || (short > span[2]*2 && span[2]<horizontal*.18);
  const wallAxis = span[0]<span[1] ? 0 : 1;
  const wall = !flat && horizontal>600 && span[2]>short*2.5 && short<horizontal*.18 && span[2]>250;
  const outside = pivot[wallAxis] >= modelCenter[wallAxis] ? 1 : -1;
  const candidates = [];
  const turn = Math.PI/180;
  const wallFacing = wallAxis===0?(outside>0?270:90):(outside>0?180:0);
  const headings = wall ? [-30,-25,-20,20,25,30].map(angle=>wallFacing+angle)
   : Array.from({length:24},(_,i)=>i*15);
  for (const heading of headings) for (const elevation of flat?[54,66,76]:wall?[23,30,35]:[32,43,55])
   candidates.push([heading*turn,elevation*turn]);
  const step = Math.max(1,Math.ceil(bars.length/110));
  const samples = bars.filter((_,i)=>i%step===0);
  const size = Math.max(...span,1);
  let best, score=-Infinity;
  for (const [yaw,pitch] of candidates) {
   const c=Math.cos(yaw),s=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
   const project = ([x,y,z]) => {
    x-=pivot[0];y-=pivot[1];z-=pivot[2];
    return [c*x-s*y,-sp*(s*x+c*y)-cp*z];
   };
   const occupied = new Set(), projected = [];
   let length=0, visibleBends=0;
   for (const bar of samples) {
    const stride=Math.max(1,Math.floor((bar.points.length-1)/7));
    const path=bar.points.filter((_,i)=>i%stride===0||i===bar.points.length-1).map(project);
    projected.push(...path);
    const signature=path.map(p=>p.map(v=>Math.round(v/(size*.003+2))).join(',')).join('/');
    occupied.add(signature);
    const [along,across]=principal(path);
    visibleBends+=Math.min(1,across/Math.max(1,along)*14);
    length+=path.slice(1).reduce((sum,p,i)=>sum+Math.hypot(p[0]-path[i][0],p[1]-path[i][1]),0);
   }
   const [major,minor] = principal(projected);
   const spread = Math.min(minor/Math.max(1,major)*6,1);
   const preference = wall ? 0 : flat ? .13*Math.sin(pitch) : .12*Math.abs(Math.sin(2*yaw));
   const value=spread*.7+major/size+length/samples.length/size*.2+occupied.size/samples.length*.45+
    visibleBends/samples.length*.35+preference;
   if(value>score){best={yaw,pitch};score=value;}
  }
  return best;
 }
 function locations(bars) {
  if (bars.length<2) return [];
  const entries = bars.map(bar => ({bar, ...envelope(bar.points,p=>p,3)}));
  function split(items) {
   let best;
   for (let axis=0;axis<3;axis++) {
    const sorted=items.slice().sort((a,b)=>a.low[axis]-b.low[axis]);
    let edge=sorted[0].high[axis];
    for (let i=1;i<sorted.length;i++) {
     const gap=sorted[i].low[axis]-edge;
     if(gap>Math.max(850,best?.gap||0))best={gap,sorted,i};
     edge=Math.max(edge,sorted[i].high[axis]);
    }
   }
   return best ? [...split(best.sorted.slice(0,best.i)),...split(best.sorted.slice(best.i))]
    : [items.map(entry=>entry.bar)];
  }
  const clusters=split(entries);
  return clusters.length>1 ? clusters : [];
 }
 function install(adapter, {glass=false}={}) {
  const {canvas,field,search,popup}=adapter;
  let anchor, previous, motion=0, active, clusters=[], cluster=-1, selectedKey='', busy=false;
  let lastFit=null, managed=false, group=null, inks=new Map(), room=0, roomLine=0, roomFor='';
  const chosen = () => {
   const keys = [...adapter.selected()].filter(key=>adapter.bars(key).length);
   return tree ? tree.order(keys.map(tree.canonical)) : keys;
  };
  const rows = () => [...list.querySelectorAll('.audit-row')];
  const rowKey = row => row.dataset.bbsMark || row.dataset.series || row.querySelector('button:not(:disabled)')?.textContent.trim();
  const validRows = () => rows().filter(row=>adapter.bars(rowKey(row)).length && !row.hidden);
  const rowState = new WeakMap();
  const colors = new Map();
  const color = key=>colors.get(key);
  const clearSearch = button('',()=>{search.value='';filter();search.focus();},'nav-search-clear');
  const searchLine = document.createElement('div');
  searchLine.className='nav-search';
  search.before(searchLine);searchLine.append(search,clearSearch);
  const tree = window.RebarMarkTree?.install(adapter, select);
  const list = tree?.list || adapter.list;
  /* series-as-group 2026-12-09: a tapered series is one group */
  const seriesKeys = key => {
   const box = key && list.querySelector('[data-bbs-mark="' + CSS.escape(key) + '"]')?.closest('.tree-series');
   const keys = box ? [...box.querySelectorAll('[data-nav-mark]')].map(row => row.dataset.navMark) : [];
   return keys.length > 1 ? keys : null;
  };
  const back = button('',()=>{
   if (!previous) return;
   interrupt();adapter.restore(previous);previous=null;back.hidden=true;
  },'nav-back');
  back.hidden=true;
  document.querySelector('.scene').append(back);
  function labels() {
   back.textContent=phrase('Back to previous view','返回上一视图');
   clearSearch.textContent=phrase('Clear','清除');
  }
  function filter() {
   const query=search.value.trim().toUpperCase();
   tree?.filter();
   for (const row of rows()) {
    const key=rowKey(row);
    row.hidden=!!query && ![key,...(key ? adapter.members(key) : [])].some(mark=>mark?.toUpperCase().includes(query));
   }
   for (const option of field.options)
    option.hidden=!!option.value&&!!query&&!option.value.toUpperCase().includes(query);
  }
  function sync(scroll=false) {
   if(busy)return;
   tree?.refresh();
   const keys=chosen(), signature=keys.join('\n');
   if(group&&!focusOf(keys))group=null;
   colors.clear();
   keys.forEach((key,i)=>{
    const hue=(i*137.508)%360;
    for(const mark of adapter.members(key))if(!colors.has(mark))colors.set(mark,(group&&inks.get(key))||palette[i]||'hsl('+hue+' 90% 73%)');
   });
   const changed=signature!==selectedKey;
   if(changed){
    managed=false;
    selectedKey=signature;active=keys[0];cluster=-1;
    clusters=keys.length===1?locations(adapter.bars(active)):[];
   }
   labels();
   const exact = new Set(keys);
   const selected=rows().filter(row=>{
    let entry=rowState.get(row);
    if(!entry){
     const key=rowKey(row);
     if(!adapter.bars(key).length)return false;
     row.dataset.navMark=key;
     const label=document.createElement('label');
     label.className='nav-check-target';
     const check=document.createElement('input');check.type='checkbox';check.className='nav-check';
     label.append(check);row.prepend(label);
     entry={key,members:adapter.members(key),check};rowState.set(row,entry);
    }
    const {key,members,check}=entry;
    const on=exact.has(key)||(members.length===1&&colors.has(members[0]));
    check.setAttribute('aria-label',phrase('Select ','选择 ')+key);
    if(check.checked!==on)check.checked=on;
    row.classList.toggle('nav-selected',on);
    if(on)row.style.setProperty('--mark-color',color(members[0]));
    return on;
   });
   filter();
   popup.style.setProperty('--selection-color',keys.length===1?color(adapter.members(keys[0])[0]):'transparent');
   if(scroll){
    const target=selected.find(row=>row.dataset.navMark===anchor&&!row.hidden)||selected.find(row=>!row.hidden);
    if(target)tree?.reveal(target);
    target?.closest('details')?.setAttribute('open','');
    target?.scrollIntoView({block:'nearest',inline:'nearest'});
   }
   if(keys.length) decorate(keys);
   if(changed)document.dispatchEvent(new Event('rebar-selectionchange'));
  }
  /* pick-one 2027-01-02 */
  const focusOf = keys=>group&&keys.length===1&&group.includes(keys[0])?keys[0]:'';
  function pick(key) {
   const now=chosen(), set=group||now;
   if(set.length<2)return;
   const whole=!key||(group&&now[0]===key);
   if(!group)inks=new Map(set.map(mark=>[mark,color(adapter.members(mark)[0])]));
   group=whole?null:set;
   if(key)anchor=key;
   select(whole?set:[key],{jump:false});
  }
  function drop(key) {
   const now=chosen(), left=(group||now).filter(mark=>mark!==key);
   if(group&&left.length>1&&now[0]!==key){group=left;sync();return;}
   group=null;select(left,{jump:false});
  }
  function decorate(marks) {
   const only=focusOf(marks), keys=only?group:marks;
   popup.querySelectorAll('.nav-selection,.nav-location,.nav-active-shape,.nav-selection-heading').forEach(el=>el.remove());
   if(keys.length>1){
    if(only)for(const el of [...popup.children])if(el.classList.contains('selection-shape'))el.remove();
    const summary=document.createElement('div');summary.className='nav-selection';
    const totals={count:0,length:0,kg:0};
    const shape=document.createElement('div');shape.className='selection-shape nav-active-shape';
    const show=key=>{
     if(active===key&&shape.childElementCount)return;
     active=key;shape.replaceChildren();adapter.shape(shape,key);
     for(const name of summary.querySelectorAll('.nav-shape-mark'))
      name.setAttribute('aria-pressed',String(name.dataset.mark===key));
    };
    for(const key of keys){
     const bars=adapter.bars(key), items=bars.map(adapter.info);
     const length=items.reduce((sum,bar)=>sum+bar.length,0);
     totals.length+=length;totals.count+=bars.length;
     totals.kg+=items.reduce((sum,bar)=>sum+(bar.kg??bar.length*bar.dia**2/162200),0);
     const row=document.createElement('div');row.className='nav-mark';
     const swatch=document.createElement('i');swatch.style.background=(only&&inks.get(key))||color(adapter.members(key)[0]);
     if(only&&key!==only)row.style.opacity='.55';
     const lengths=items.map(bar=>bar.length), min=Math.min(...lengths), max=Math.max(...lengths);
     const label=key+' · Ø'+items[0].dia+' · '+bars.length+' · '+mm.format(min)+(max>min?'–'+mm.format(max):'')+' mm';
     const name=button(label,()=>pick(key),'nav-shape-mark');name.dataset.mark=key;
     name.title=key===only?phrase('Click again to show the whole group','再点一次，恢复整组'):phrase('Click to single out this mark','点一下，只看这个编号');
     if(!only&&keys.length<=12){name.onpointerenter=event=>{if(event.pointerType==='mouse')show(key);};name.onfocus=()=>{if(name.matches(':focus-visible'))show(key);};}
     const remove=button('×',()=>drop(key),'nav-remove');
     remove.setAttribute('aria-label',phrase('Remove ','移除 ')+key);
     row.append(swatch,name,remove);summary.append(row);
    }
    const total=document.createElement('small');
    total.textContent=totals.count+phrase(' bars',' 根')+' · '+mm.format(totals.length/1000)+' m · '+
     (totals.kg<1000?mm.format(totals.kg)+' kg':(totals.kg/1000).toFixed(3)+' t');
    summary.append(total);
    const main=popup.querySelector('.selection-main');
    if(main){
     main.querySelector('.selection-summary')?.setAttribute('hidden','');
     const title=document.createElement('span');
     title.className='nav-selection-title';
     title.textContent=keys.length+phrase(' marks',' 个编号');
     const heading=document.createElement('div');
     heading.className='nav-selection-heading';
     heading.append(title);
     if(only){
      const whole=button(phrase('Show all','显示整组'),()=>pick(''),'nav-whole');
      whole.style.cssText='flex:none;min-height:26px;padding:2px 6px;font-size:12px;line-height:1.2;pointer-events:auto';
      heading.append(whole);
     }
     main.prepend(heading);
     if(!main.querySelector('.selection-toggle')){
      const toggle=button(phrase('Dimensions','尺寸'),()=>{
       const expanded=popup.classList.toggle('is-expanded');
       toggle.textContent=expanded?phrase('Collapse','收起'):phrase('Dimensions','尺寸');
      },'selection-toggle');
      main.append(toggle);
     }
    }
    popup.append(summary,shape);
    /* keep the card still: reserve the tallest shape of the group, or the list slides away under the pointer */
    const look=[document.documentElement.lang,popup.clientWidth,popup.className,...keys].join('\n');
    shape.style.boxSizing='border-box';
    if(look!==roomFor){
     roomFor=look;room=0;
     if(keys.length<=12)for(const key of keys){shape.replaceChildren();adapter.shape(shape,key);room=Math.max(room,shape.offsetHeight);}
     shape.replaceChildren();
     roomLine=keys.length<=12&&keys.some(key=>locations(adapter.bars(key)).length)?28:0;
    }
    /* phones hide the drawing: keep the gap for the position row under the weight line instead */
    if(!room)summary.style.marginBottom=(only&&clusters.length?0:roomLine)+'px';
    if(room)shape.style.minHeight=room+(only&&clusters.length?0:roomLine)+'px';
    show(only||active||keys[0]);
   }
   if(clusters.length){
    const line=document.createElement('div');line.className='nav-location';
    const change=step=>{
     cluster=cluster<0?(step>0?0:clusters.length-1):(cluster+step+clusters.length+1)%(clusters.length+1);
     if(cluster===clusters.length)cluster=-1;
     sync();fit(cluster<0?adapter.bars(keys[0]):clusters[cluster]);
    };
    const title=document.createElement('span');
    title.textContent=cluster<0?phrase('All locations','全部位置')+' ('+clusters.length+')':
     phrase('Location ','位置 ')+(cluster+1)+'/'+clusters.length;
    const prev=button('‹',()=>change(-1),'nav-location-step');
    const next=button('›',()=>change(1),'nav-location-step');
    prev.setAttribute('aria-label',phrase('Previous location','上一个位置'));
    next.setAttribute('aria-label',phrase('Next location','下一个位置'));
    line.append(title,prev,next);(only?popup.querySelector('.nav-active-shape'):popup.querySelector('.selection-main'))?.after(line);
   }
  }
  function select(keys,{jump=true,close=true,scroll=true,showAll=false,animate=true}={}) {
   cancel();
   lastFit=null;managed=false;
   const valid=[...new Set(keys.filter(key=>adapter.bars(key).length))];
   const marks=tree?.order(valid) || valid;
   if(jump&&marks.length)rememberView(true);
   busy=true;
   try{adapter.select(marks);}finally{busy=false;}
   if(showAll)cluster=-1;
   sync(scroll);
   if(close&&jump)adapter.closePanel();
   if(jump&&marks.length)fit([...new Set(marks.flatMap(adapter.bars))],animate);
  }
  function interact(key,event,checkbox=false) {
   const keys=chosen(), current=new Set(keys);
   if(event.shiftKey && anchor){
    const order=validRows().map(row=>row.dataset.navMark);
    const a=order.indexOf(anchor), b=order.indexOf(key);
    if(a>=0&&b>=0) for(const mark of order.slice(Math.min(a,b),Math.max(a,b)+1))current.add(mark);
    else current.add(key);
   }else if(checkbox||event.ctrlKey||event.metaKey){
    if(current.has(key))current.delete(key);else current.add(key);
   }else{
    current.clear();if(keys.length!==1||keys[0]!==key)current.add(key);
   }
   if(!event.shiftKey||!anchor)anchor=key;
   select([...current],{close:!checkbox&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey});
  }
  function cancel(){if(motion){cancelAnimationFrame(motion);motion=0;}}
  function interrupt(){cancel();managed=false;}
  function rememberView(replace=false){
   if(replace||!previous){previous=adapter.snapshot();back.hidden=false;}
  }
  function glide(bars,animate){/*jump-b2*/
   if(!bars.length)return true;
   const area=freeArea(canvas);
   if(area.width<=0||area.height<=0)return true;
   const project=adapter.frame().project, points=bars.flatMap(bar=>bar.points);
   const seen=envelope(points.map(p=>project(p)),p=>p);
   const mx=area.width*.04,my=area.height*.04;
   if(seen.low[0]>=area.x+mx&&seen.high[0]<=area.x+area.width-mx&&
      seen.low[1]>=area.y+my&&seen.high[1]<=area.y+area.height-my&&
      Math.max(seen.span[0],seen.span[1])>=Math.min(area.width,area.height)*.08)return true;
   const snap=adapter.snapshot();
   const flat=snap.mode==='iso'&&!(snap.cut&&snap.cut.enabled!==false)&&!Number(snap.explode)&&!snap.quickSection;
   if(flat)return false;
   cancel();rememberView();
   if(animate)document.dispatchEvent(new Event("rebar-viewjump"));
   const dx=area.x+area.width/2-(seen.low[0]+seen.high[0])/2, dy=area.y+area.height/2-(seen.low[1]+seen.high[1])/2;
   const started=performance.now(), duration=!animate||matchMedia('(prefers-reduced-motion: reduce)').matches?0:350;
   const step=now=>{
    const t=duration?Math.min(1,(now-started)/duration):1, e=1-(1-t)**3, next={...snap};
    if(Array.isArray(snap.pan))next.pan=[snap.pan[0]+dx*e,snap.pan[1]+dy*e];
    else{next.panX=snap.panX+dx*e;next.panY=snap.panY+dy*e;}
    adapter.restore(next);
    motion=t<1?requestAnimationFrame(step):0;
   };
   step(started);
   return true;
  }
  function fit(bars, animate=true, forceMode) {/*jump-b*/
   const mode=forceMode||'b';
   if(mode!=='old'&&glide(bars,animate))return;
   if(animate)document.dispatchEvent(new Event("rebar-viewjump"));
   if(!bars.length)return;
   cancel();
   rememberView();
   const started=performance.now(), points=bars.flatMap(bar=>bar.points);
   const box=envelope(points,p=>p,3);
   const pivot=box.low.map((lo,i)=>(lo+box.high[i])/2);
   const initial=adapter.frame(), startPoint=initial.project(pivot);
   let target=mode==='old'?orientation(bars,points,pivot,glass,adapter.center()):null;
   const angle=mode==='old'?adapter.prepare(points):(({yaw,pitch})=>({yaw,pitch}))(adapter.snapshot());
   if(mode!=='old')target={yaw:angle.yaw,pitch:angle.pitch};
   const area=freeArea(canvas);
   if(area.width<=0||area.height<=0)return;
   const targetPoint=[area.x+area.width/2,area.y+area.height/2];
   const endpoint=(yaw,pitch)=>{
    const c=Math.cos(yaw),s=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
    return envelope(points,([x,y,z])=>{
     x-=pivot[0];y-=pivot[1];z-=pivot[2];
     return [c*x-s*y,-sp*(s*x+c*y)-cp*z];
    });
   };
   const end=endpoint(target.yaw,target.pitch);
   const maxScale=Math.min(area.width,area.height)/1750;
   const fitted=Math.min(area.width*.88/Math.max(1,end.span[0]),area.height*.88/Math.max(1,end.span[1]));
   let scale=Math.min(maxScale,fitted);
   if(mode!=='old'){const r=scale/initial.scale;if(r>=.7&&r<=1.4)scale=initial.scale;}
   const shortest=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
   const delta=shortest(angle.yaw,target.yaw);
   const duration=!animate||matchMedia('(prefers-reduced-motion: reduce)').matches?0:(mode==='old'?600:350);
   lastFit={bars,points,area,contextLimit:maxScale<=fitted,started,finished:null};managed=true;
   function tick(now){
    const t=duration?Math.min(1,(now-started)/duration):1;
    const ease=mode==='old'?t*t*(3-2*t):1-(1-t)**3, mix=(a,b)=>a+(b-a)*ease;
    const yaw=angle.yaw+delta*ease,pitch=mix(angle.pitch,target.pitch);
    const k=Math.exp(mix(Math.log(Math.max(.00001,initial.scale)),Math.log(scale)));
    const frame=t===1?end:endpoint(yaw,pitch);
    const center=frame.low.map((v,i)=>(v+frame.high[i])/2);
    adapter.move({yaw,pitch,pivot,scale:k,x:mix(startPoint[0],targetPoint[0]-center[0]*k),
     y:mix(startPoint[1],targetPoint[1]-center[1]*k)});
    if(t<1)motion=requestAnimationFrame(tick);
   else{
    motion=0;lastFit.finished=performance.now();
    requestAnimationFrame(updateFit);
   }
   }
   tick(performance.now());
  }
  {const best=document.getElementById('bestAngle');
   if(best){
    const label=()=>{if(best.dataset.cn)return;const zh=document.documentElement.lang.startsWith('zh');best.textContent=zh?'最佳角度':'Best angle';
     best.title=zh?'把选中的钢筋转到最佳观察角度':'Rotate to the best angle for the selected bars';};
    label();new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    best.addEventListener('click',()=>{const keys=chosen();if(!keys.length)return;
     fit([...new Set(keys.flatMap(key=>adapter.bars(key)))],true,'old');});
   }}
  function updateFit(){
   if(!managed||!lastFit||motion)return;
   const area=freeArea(canvas);
   if(Object.keys(area).some(key=>Math.abs(area[key]-lastFit.area[key])>2))fit(lastFit.bars,false);
  }
  function metrics(){
   if(!lastFit)return null;
   const project=adapter.frame().project;
   const area=freeArea(canvas), points=lastFit.points.map(point=>project(point));
   const rect=envelope(points,p=>p), axes=principal(points);
   const c=canvas.getBoundingClientRect(), p=popup.getBoundingClientRect();
   const popupOverlap=popup.checkVisibility({checkVisibilityCSS:true})?
    points.filter(([x,y])=>x+c.left>=p.left&&x+c.left<=p.right&&y+c.top>=p.top&&y+c.top<=p.bottom).length:0;
   const center=rect.low.map((low,i)=>(low+rect.high[i])/2);
   return {area, center, inside:points.filter(([x,y])=>x>=area.x&&x<=area.x+area.width&&y>=area.y&&y<=area.y+area.height).length/points.length,
    fill:Math.max(rect.span[0]/area.width,rect.span[1]/area.height), axes, points:points.length,popupOverlap,
    contextLimit:lastFit.contextLimit, duration:lastFit.finished===null?null:lastFit.finished-lastFit.started};
  }
  list.addEventListener('click',event=>{
   const row=event.target.closest('[data-nav-mark]');
   if(!row||event.target.closest('.nav-check-target,summary,.series-members'))return;
   if(event.target.closest('button:disabled'))return;
   const group=!event.shiftKey&&!event.ctrlKey&&!event.metaKey&&seriesKeys(row.dataset.navMark);
   if(group){event.preventDefault();event.stopImmediatePropagation();anchor=row.dataset.navMark;select(group);return;}
   event.preventDefault();event.stopImmediatePropagation();interact(row.dataset.navMark,event);
  },true);
  list.addEventListener('change',event=>{
   if(event.target.matches('.nav-check'))interact(event.target.closest('[data-nav-mark]').dataset.navMark,event,true);
  });
  list.addEventListener('keydown',event=>{
   if(!['ArrowUp','ArrowDown'].includes(event.key))return;
   const options=validRows(), row=event.target.closest('[data-nav-mark]');
   const index=Math.max(0,Math.min(options.length-1,options.indexOf(row)+(event.key==='ArrowUp'?-1:1)));
   const next=options[index];if(!next)return;
   event.preventDefault();event.stopPropagation();
   anchor=next.dataset.navMark;select([anchor],{close:false});
   next.querySelector('button')?.focus({preventScroll:true});
  });
  search.addEventListener('input',event=>{event.stopImmediatePropagation();filter();},true);
  search.addEventListener('keydown',event=>{
   if(event.key!=='Enter')return;
   event.preventDefault();event.stopImmediatePropagation();
   const query=search.value.trim().toUpperCase();
   const option=[...field.options].find(o=>o.value&&o.value.toUpperCase()===query);
   const first=option?.value||validRows()[0]?.dataset.navMark;
   if(first)select([anchor=first],{showAll:true});
  },true);
  field.addEventListener('change',event=>{
   event.stopImmediatePropagation();
   const key=field.value;select(key?[anchor=key]:[],{showAll:true});
  },true);
  canvas.addEventListener('dblclick',event=>{
   const box=canvas.getBoundingClientRect(), key=adapter.hit(event.clientX-box.left,event.clientY-box.top);
   if(key){event.preventDefault();select(seriesKeys(key)||[anchor=key],{showAll:true});}
  });
  let seriesDown=null;
  canvas.addEventListener('pointerdown',event=>{
   seriesDown=event.button===0&&!event.ctrlKey&&!event.shiftKey&&!event.metaKey&&!event.altKey?[event.clientX,event.clientY]:null;
  },true);
  canvas.addEventListener('pointerup',event=>{
   const start=seriesDown;seriesDown=null;
   if(!start||Math.hypot(event.clientX-start[0],event.clientY-start[1])>4||document.querySelector('#measureMode')?.value)return;
   const box=canvas.getBoundingClientRect(), group=seriesKeys(adapter.hit(event.clientX-box.left,event.clientY-box.top));
   if(group)setTimeout(()=>{anchor=group[0];select(group,{jump:false,close:false});});
  },true);
  for(const name of ['pointerdown','wheel'])canvas.addEventListener(name,interrupt,{capture:true,passive:true});
  canvas.addEventListener('keydown',interrupt,true);
  document.addEventListener('pointerdown',event=>{
   if(event.target.closest('.toolbar,#cutEnabled,#cutSlider,#cutPosition,#variant'))interrupt();
  },true);
  document.addEventListener('keydown',event=>{
   if(document.querySelector('dialog[open]')||event.key!=='Escape'||(!search.value&&!chosen().length))return;
   event.preventDefault();event.stopImmediatePropagation();
   search.value='';anchor=null;select([],{jump:false});filter();
  },true);
  document.querySelector('#reset')?.addEventListener('click',()=>{
   interrupt();previous=null;back.hidden=true;
  },true);
  const observer=new ResizeObserver(updateFit);
  observer.observe(popup);observer.observe(canvas);
  new MutationObserver(()=>requestAnimationFrame(updateFit)).observe(document.querySelector('main'),{
   attributes:true,attributeFilter:['data-drawer-open']
  });
  new MutationObserver(()=>sync()).observe(adapter.list,{childList:true});
  new MutationObserver(()=>sync()).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  
  sync();
  return {select,sync,color,metrics,scheduleMarks:tree?.scheduleMarks,isMoving:()=>motion!==0,selected:chosen,resolve:key=>{
   const match=[...field.options].find(option=>option.value.toUpperCase()===key.toUpperCase())?.value??key;
   return adapter.bars(match).length?match:null;
  }};
 }
 return {install};
})();

/* Adapter for the trench-derived canvases. Camera coordinates stay native. */
function installCanvasNavigation(glass) {
 const byId=id=>document.getElementById(id);
 const popup=byId('selectionCount');
 const byMark=key=>matchingMarks(key).flatMap(mark=>markIndex.get(mark)||[]);
 const snapshot=()=>({yaw,pitch,zoom,panX,panY,mode,pivot:orbitPivot.slice(),offset:orbitOffset.slice(),
  cut:{...cutState},explode:explode.value,box:glass?bounds:null,angles:glass?isoFitAngles:null});
 const syncView=()=>{
  byId('cutEnabled').checked=cutState.enabled;
  byId('direction').value=glass?(bays.find(bay=>bay.box===bounds)?.id||mode):mode;
  for(const el of document.querySelectorAll('[data-view]'))
   el.setAttribute('aria-pressed',String(el.dataset.view===mode&&(!glass||bounds===model.extent)));
  syncMeasurementControls();
  schedule();
 };
 const oldSelection=applySelection, oldInspect=inspectSelection;
 applySelection=(...args)=>{
  oldSelection(...args);
  viewerNavigation?.sync(true);
 };
 inspectSelection=(...args)=>{
  oldInspect(...args);
  viewerNavigation?.sync();
 };
 let search=byId('markSearch');
 if(!search){
  search=document.createElement('input');search.id='markSearch';search.type='search';
  const label=document.createElement('label');
  label.htmlFor=search.id;label.textContent='Search mark';
  (document.querySelector('label[for="barMark"]')||markField).before(label,search);
  const translate=()=>{label.textContent=document.documentElement.lang==='en'?'Search mark':'搜索编号';};
  new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  translate();
 }
 viewerNavigation=RebarNavigator.install({
  canvas,list:byId('auditList'),field:markField,search,popup,
  bars:byMark,members:matchingMarks,center:()=>modelOrbitCenter,
  layerOf:bar=>bar.id,
  scheduleKey:()=>'',
  schedule:mark=>{
   const specs = typeof activeSpecs==='function' ? activeSpecs() : null;
   const spec = specs ? specs[mark] : activeSpec(mark);
   const deleted = typeof model!=='undefined' ? model.deleted?.[mark] : null;
   const found = byMark(mark);
   if (!spec && !deleted && !found.length) return null;
   const record = spec?.record ?? spec ?? deleted;
   const taper = typeof seriesOf!=='undefined' ? seriesOf.get(mark) :
    /Taper$|pitOuter/.test(found[0]?.id) ? mark.replace(/-\d+$/, '') : undefined;
   return {bars:found,layer:spec?.id ?? found[0]?.id,series:taper,
    count:record?.count,members:record?.members,
    dims:record?.scheduleDims ?? record?.dims ?? record?.segments};
  },
  selected:()=>multiMarks.size?[...multiMarks]:markField.value?[markField.value]:[],
  select:keys=>{
   const marks=keys.map(key=>[...markField.options].some(option=>option.value===key)?key:matchingMarks(key)[0]||key);
   if (typeof phases!=='undefined') {
    for (const phase of new Set(keys.flatMap(byMark).map(bar=>bar.phase))) {
     const input=byId('phase-'+phase);
     if(input && !input.checked)input.click();
    }
   }
   applySelection(new Set(marks));
  },
  info:bar=>{
   const spec=typeof activeSpec==='function'?activeSpec(bar.mark):undefined, record=spec?.record??spec;
   const modelLength=dimensions(bar).reduce((sum,n)=>sum+n,0);
   return {dia:bar.diameter,length:record?.length??record?.len??bar.ref?.[1]??modelLength};
  },
  shape:(el,key)=>{
   const group=byMark(key), [bar]=group;
   if(bar) drawSelectionShape(el,bar,typeof series==='undefined'?group:series.get(key));
  },
  closePanel:()=>{if(touchPanel)setTouchPanel('');},
  hit:(x,y)=>hitBar(x,y)?.mark,
  resize:schedule,
  snapshot,
  restore:old=>{
   ({yaw,pitch,zoom,panX,panY,mode}=old);
   orbitPivot=old.pivot;orbitOffset=old.offset;Object.assign(cutState,old.cut);
   explode.value=old.explode;
   if(glass){bounds=old.box;isoFitAngles=old.angles;}
   syncView();
  },
  frame:()=>navigationFrame(canvas.clientWidth,canvas.clientHeight),
  prepare:()=>{
   const faces={top:[0,Math.PI/2],front:[0,0],back:[Math.PI,0],left:[Math.PI/2,0],
    right:[-Math.PI/2,0],bottom:[0,.1],a:[0,0],b:[-Math.PI/2,0]};
   const [heading,tilt]=faces[mode]||[yaw,pitch];
   if(mode!=='iso'||cutState.enabled||Number(explode.value)){
    setView('iso');cutState.enabled=false;explode.value=0;syncView();
   }
   return {yaw:heading,pitch:tilt};
  },
  move:next=>{
   yaw=next.yaw;pitch=next.pitch;orbitPivot=next.pivot;orbitOffset=[0,0,0];
   const w=canvas.clientWidth,h=canvas.clientHeight;
   zoom=1;panX=panY=0;
   zoom=next.scale/Math.max(.000001,navigationFrame(w,h).scale);
   const [x,y]=navigationFrame(w,h).project(next.pivot);
   panX=next.x-x;panY=next.y-y;
   schedule();
  }
 },{glass});
 window.viewerNavigation=viewerNavigation;
}

installCanvasNavigation(false);

