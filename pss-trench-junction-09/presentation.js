'use strict';

window.RebarPresentation = (() => {
 const root=document.documentElement;
 const initial=new URL(location.href);
 const phrase=(en,zh)=>root.lang.startsWith('zh')?zh:en;
 const byId=id=>document.getElementById(id);
 let stored;
 try{stored=localStorage.getItem('rebar-viewer-theme');}catch{}
 root.dataset.theme=initial.searchParams.get('theme')==='light'||
   (!initial.searchParams.has('theme')&&stored==='light')?'light':'dark';

 let exportRatio=0,dragging=false,settleTimer=0;
 const palette=new Map(), paints=new Map();
 const prepared=document.createElement('canvas').getContext('2d');
 const light=()=>root.dataset.theme==='light';
 const rgb=value=>{
  prepared.fillStyle='#425367';prepared.fillStyle=value;
  const hex=prepared.fillStyle;
  if(/^#[0-9a-f]{6}$/.test(hex))return hex.slice(1).match(/../g).map(v=>parseInt(v,16));
  return [...hex.matchAll(/[0-9.]+/g)].slice(0,3).map(match=>Number(match[0]));
 };
 function ink(value,selected=false){
  if(!light())return value;
  const key=value+':'+selected;
  if(palette.has(key))return palette.get(key);
  const components=rgb(value);
  const lum=rgb=>rgb.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
   .reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
  const target=selected?.119:.275;
  let adapted=components;
  while(lum(adapted)>target)adapted=adapted.map(v=>Math.floor(v*.94));
  const muted=value.length===9&&value.endsWith('24');
  const result=muted?'#52627435':'rgb('+adapted.join(',')+')';
  palette.set(key,result);
  return result;
 }
 function paint(value){
  if(!light())return value;
  if(paints.has(value))return paints.get(value);
  const hex=value.toLowerCase(),alpha=hex.slice(7);
  const surfaces={'#0c1522':'#edf3f8','#102131':'#edf3f8','#142133':'#edf3f8','#172337':'#344b63','#172332':'#ffffff'};
  const result=surfaces[hex.slice(0,7)]??(alpha&&parseInt(alpha,16)<110?value:ink(value));
  paints.set(value,result);return result;
 }
 function gizmoBounds(width,height){
  const scale=Math.min(width<480?.75:1,width/150,Math.max(.2,(height-34)/120));
  const radius=48*scale, x=width-8-radius, y=height-31-radius;
  return [x-radius,y-radius,x+radius,y+radius];
 }
 function drawGizmo(ctx,canvas,width,height,basis){
  const bounds=gizmoBounds(width,height);
  const [left,top,right,bottom]=bounds, scale=(right-left)/96;
  canvas.dataset.gizmoBounds=bounds.join(',');
  ctx.save();
  ctx.translate((left+right)/2,(top+bottom)/2);
  ctx.scale(scale,scale);
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.font='700 12px system-ui';
  ctx.lineWidth=2;
  const origin=typeof basis==='function'?basis([0,0,0]):null;
  for(const [index,name,color] of [[0,'X','#ffad63'],[1,'Y','#4dd9ed'],[2,'Z','#80e7a8']]){
   const axis=[0,0,0];axis[index]=1;
   const [dx,dy,depth]=origin?basis(axis).map((value,i)=>value-origin[i]):basis.map(row=>row[index]);
   ctx.strokeStyle=ctx.fillStyle=ink(color);
   ctx.beginPath();
   if(Math.hypot(dx,dy)<.05){
    ctx.arc(0,0,5,0,Math.PI*2);ctx.stroke();
    if(depth<0){ctx.beginPath();ctx.arc(0,0,2,0,Math.PI*2);ctx.fill();}
    ctx.fillText(name,0,13);
   }else{
    ctx.moveTo(0,0);ctx.lineTo(dx*30,dy*30);ctx.stroke();
    ctx.fillText('+'+name,dx*37,dy*37);
   }
  }
  ctx.restore();
 }
 function endMotion(){
  dragging=false;clearTimeout(settleTimer);settleTimer=0;
 }
 const moving=()=>!exportRatio&&(dragging||settleTimer!==0||!!window.viewerNavigation?.isMoving());
 const stride=count=>moving()?Math.max(1,Math.ceil(count/130)):1;
 function flush(ctx,batches){
  ctx.save();
  for(const item of batches.values()){
   ctx.strokeStyle=item.color;ctx.lineWidth=item.width;ctx.globalAlpha=item.alpha;ctx.stroke(item.path);
  }
  ctx.restore();batches.clear();
 }
 const pixelRatio=()=>exportRatio||(moving()?Math.min(devicePixelRatio||1,.8):Math.min(devicePixelRatio||1,2));
 const button=(label,action)=>{
  const el=document.createElement('button');
  el.type='button';el.textContent=label;el.onclick=action;return el;
 };
 function download(blob,name){
  const link=document.createElement('a');
  link.href=URL.createObjectURL(blob);link.download=name;link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),3000);
 }
 const png=canvas=>new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
 function cleanName(text){
  return text.normalize('NFKC').replace(/[^\p{L}\p{N}._-]+/gu,'-').replace(/^-|-$/g,'').slice(0,96)||'rebar';
 }
 function textLines(ctx,text,width){
  const lines=[];
  let row='';
  for(const piece of text.trim().match(/[^\s\u2e80-\uffff]+|[\s\u2e80-\uffff]/gu)||[]){
   if(row&&ctx.measureText(row+piece).width>width){lines.push(row.trim());row='';}
   row+=piece;
  }
  if(row.trim())lines.push(row.trim());
  return lines;
 }
 async function save(model,title,marks){
  const {canvas,draw,resize}=model;
  const width=canvas.clientWidth,height=canvas.clientHeight;
  const titleHeight=42, logicalHeight=height+titleHeight;
  const factor=Math.min(3,6000/Math.max(width,logicalHeight));
  const output=document.createElement('canvas');
  output.width=Math.floor(width*factor);output.height=Math.floor(logicalHeight*factor);
  const ctx=output.getContext('2d',{alpha:false});
  ctx.scale(factor,factor);
  const theme=getComputedStyle(root);
  ctx.fillStyle=theme.getPropertyValue('--bg');ctx.fillRect(0,0,width,logicalHeight);
  ctx.fillStyle=theme.getPropertyValue('--chrome');ctx.fillRect(0,0,width,titleHeight);
  ctx.fillStyle=theme.getPropertyValue('--text');ctx.font='700 16px "Microsoft YaHei",system-ui';
  for(const [index,line] of textLines(ctx,title,width-24).slice(0,2).entries())
   ctx.fillText(line,12,17+index*17);
  try{
   exportRatio=factor;draw();
   ctx.drawImage(canvas,0,titleHeight,width,height);
  }finally{exportRatio=0;resize();}
  const popup=byId('selectionCount');
  if(marks.length&&popup&&!popup.hidden){
   const scene=canvas.getBoundingClientRect(), card=popup.getBoundingClientRect();
   const maxWidth=Math.min(284,width-16),pad=10;
   ctx.font='600 13px "Microsoft YaHei",system-ui';
   const sources=popup.querySelectorAll('.selection-summary:not([hidden]),.selection-shape small,.nav-shape-mark,.nav-selection > small');
   const rows=[...new Set([...sources].map(el=>el.textContent.trim()).filter(Boolean))]
    .flatMap(line=>textLines(ctx,line,maxWidth-2*pad));
   if(!rows.length)rows.push(...textLines(ctx,marks.join(', '),maxWidth-2*pad));
   const svg=popup.querySelector('.nav-active-shape svg,.selection-shape svg');
   let image, sw=0,sh=0;
   if(svg&&svg.viewBox.baseVal.width){
    const copy=svg.cloneNode(true);
    copy.setAttribute('xmlns','http://www.w3.org/2000/svg');
    const view=svg.viewBox.baseVal;
    const scale=Math.min(1,(maxWidth-2*pad)/view.width,110/view.height);
    sw=view.width*scale;sh=view.height*scale;
    copy.setAttribute('width',sw);copy.setAttribute('height',sh);
    if(light())for(const text of copy.querySelectorAll('text')){
     text.setAttribute('fill','#12243a');text.setAttribute('stroke','#edf3f8');
    }
    const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)],{type:'image/svg+xml'}));
    try{image=new Image();image.src=url;await image.decode();}catch{image=null;}
    finally{URL.revokeObjectURL(url);}
   }
   const shown=rows.slice(0,Math.max(2,Math.floor((height-76-sh)/17)));
   const boxHeight=2*pad+shown.length*17+(image?sh+4:0);
   const x=Math.max(8,card.left-scene.left);
   const y=titleHeight+Math.max(6,Math.min(card.top-scene.top,height-boxHeight-36));
   ctx.fillStyle=theme.getPropertyValue('--chrome');ctx.fillRect(x,y,maxWidth,boxHeight);
   ctx.strokeStyle='#67bdd9';ctx.strokeRect(x+.5,y+.5,maxWidth-1,boxHeight-1);
   ctx.fillStyle=theme.getPropertyValue('--text');
   shown.forEach((line,index)=>ctx.fillText(line,x+pad,y+pad+12+17*index));
   if(image)ctx.drawImage(image,x+pad,y+pad+17*shown.length+4,sw,sh);
  }
  let file=await png(output);
  if(file?.size>=6000000){
   // Reduce colour precision only when the native PNG exceeds the byte cap.
   // Dimensions and geometry stay at the requested export scale.
   const image=ctx.getImageData(0,0,output.width,output.height);
   for(const levels of [31,15,7]){
    const lookup=Uint8Array.from({length:256},(_,n)=>Math.round(Math.round(n*levels/255)*255/levels));
    for(let i=0;i<image.data.length;i+=4)for(let channel=0;channel<3;channel++)
     image.data[i+channel]=lookup[image.data[i+channel]];
    ctx.putImageData(image,0,0);
    file=await png(output);
    if(file?.size<6000000)break;
   }
  }
  if(file?.size<6000000){download(file,cleanName(title+' '+marks.join('-'))+'.png');return;}
  throw Error('PNG exceeds size limit');
 }
 function modelTotals(bars){
  const groups=new Set();
  let length=0,mass=0;
  for(const bar of bars){
   groups.add(bar.mark);
   let n=0;
   for(let i=1;i<bar.points.length;i++){
    const a=bar.points[i-1],b=bar.points[i];
    n+=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
   }
   const mm=Number(bar.ref?.[1])||n;
   length+=mm;mass+=mm*bar.diameter**2/162200000;
  }
  return {groups:groups.size,count:bars.length,length,mass};
 }
 function install(modelFactory){
  const model=modelFactory(), navigation=window.viewerNavigation;
  if(!navigation)return;
  const popup=byId('selectionCount'), variant=byId('variant'), language=byId('language');
  const heading=()=>document.querySelector('header h1').textContent.trim().replace(/\s+/g,' ');
  const notice=document.createElement('p');
  notice.className='chrome-note';notice.role='status';notice.hidden=true;
  document.querySelector('.scene').append(notice);
  let noticeTimer, noticeText;
  function note(en,zh){
   noticeText=[en,zh];notice.textContent=phrase(en,zh);notice.hidden=false;
   clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>{notice.hidden=true;},5500);
  }
  const toolbar=document.querySelector('[data-viewer-toolbar]');
  const status=document.querySelector('.status');
  const sidebar=document.querySelector('[data-viewer-sidebar]');
  if(sidebar){
   const cut=byId('cutEnabled')?.closest('.section');
   const marks=(byId('barMark')||byId('steelMark'))?.closest('.section');
   const detail=byId('picked');
   const audit=byId('auditList')?.closest('.section');
   if(cut&&marks&&detail&&audit){
    if(marks.compareDocumentPosition(cut)&Node.DOCUMENT_POSITION_FOLLOWING)marks.before(cut);
    cut.after(marks,detail,audit);
   }
  }
  const legend=byId('dimensionLegend')||status.querySelector('.view-instructions');
  if(legend){
   legend.classList.add('chrome-legend');
   if(!legend.id)status.after(legend);
   new ResizeObserver(()=>{
    const view=toolbar.getBoundingClientRect(),parent=legend.offsetParent?.getBoundingClientRect();
    if(parent)document.querySelector('.scene').style.setProperty('--chrome-legend-top',Math.max(5,view.bottom-parent.top+4)+'px');
   }).observe(toolbar);
  }
  const variantParam=initial.searchParams.has('side')||variant?.querySelector('option[value=W]')?'side':'variant';
  const params=initial.searchParams;
  let init=true,summaryData=null;
  const totals=byId('summary');
  const needsTotals=!totals.textContent.trim()&&!!model.bars;
  function updateLabels(){
   const theme=byId('themeToggle');
   theme.textContent=light()?phrase('Dark','深色'):phrase('Light','亮色');
   theme.setAttribute('aria-pressed',String(light()));
   const langLabel=byId('languageLabel');
   if(langLabel.textContent!==phrase('Language','语言切换'))langLabel.textContent=phrase('Language','语言切换');
   if(variant?.disabled)variant.options[0].textContent=phrase('Whole model','整体模型');
   for(const section of toolbar.querySelectorAll('[data-view=a],[data-view=b]')){
    const text=section.textContent.trim();
    if(section.title!==text)section.title=text;
   }
   if(needsTotals){
    const {groups,count,length,mass}=summaryData||=modelTotals(model.bars());
    totals.textContent=groups+phrase(' groups',' 组')+' · '+count+phrase(' bars',' 根')+' · '+(length/1000).toFixed(3)+' m · '+mass.toFixed(3)+' t';
   }
   if(noticeText&&!notice.hidden)notice.textContent=phrase(...noticeText);
  }
  function syncURL(){
   const url=new URL(location.href);
   const set=(key,value)=>value?url.searchParams.set(key,value):url.searchParams.delete(key);
   set('mark',navigation.selected().join(','));
   set('lang',language.value);
   if(variant&&!variant.disabled){set(variantParam,variant.value);if(variantParam==='variant')url.searchParams.delete('dg');}
   set('theme',light()?'light':'dark');
   const target=url.href.replace(/([?&]mark=[^&\x23]*)/g,part=>part.replace(/%2C/gi,','));
   if(target!==location.href)history.replaceState(history.state,'',target);
   return 'https://yangjh2019-0708.github.io/rebar-models/pss-trench-junction-09/'+location.search+location.hash;
  }
  const share=document.createElement('div');
  share.className='chrome-share';
  const copy=button('',async()=>{
   const url=syncURL();
   try{
    if(navigator.clipboard)await navigator.clipboard.writeText(url);
    else{
     const field=document.createElement('textarea');
     field.value=url;field.style.position='fixed';field.style.opacity='0';
     document.body.append(field);field.select();
     try{if(!document.execCommand('copy'))throw Error('Clipboard unavailable');}finally{field.remove();}
    }
    note('Link copied','链接已复制');
   }catch{note('Copy the current address from your browser','请从浏览器地址栏复制链接');}
  });
  const dialog=document.createElement('dialog');
  dialog.id='chromeQr';
  dialog.setAttribute('aria-labelledby','chromeQrTitle');
  document.body.append(dialog);
  dialog.addEventListener('keydown',event=>event.stopPropagation());
  const qr=button('',()=>{
   let code;
   try{code=window.rebarQR(syncURL());}
   catch{note('This link is too long for a QR code','链接太长，无法生成二维码');return;}
   const title=document.createElement('h2');
   title.id='chromeQrTitle';title.textContent=heading();
   const detail=document.createElement('p');detail.textContent=navigation.selected().join(' · ');
   code.role='img';code.setAttribute('aria-label',phrase('Selection link QR code','选中钢筋链接二维码'));
   dialog.replaceChildren(title,detail,code,
    button(phrase('Download PNG','下载 PNG'),async()=>download(await png(code),cleanName(heading()+'-QR')+'.png')),
    button(phrase('Close','关闭'),()=>dialog.close()));
   dialog.showModal();
  });
  share.append(copy,qr);
  function labelShare(control,label,icon){
   control.title=label;
   control.setAttribute('aria-label',label);
   if(control.textContent!==icon)control.textContent=icon;
  }
  function sync(){
   updateLabels();
   const count=navigation.selected().length;
   const titleRow=count>1?popup.querySelector('.nav-selection-heading'):null;
   labelShare(copy,phrase('Copy link','复制链接'),titleRow?'⛓︎':phrase('Copy link','复制链接'));
   labelShare(qr,phrase('QR code','二维码'),titleRow?'▦':phrase('QR','二维码'));
   const target=titleRow||popup;
   if(count&&share.parentElement!==target)target.append(share);
   else if(!count)share.remove();
   if(!init)syncURL();
  }
  document.addEventListener('rebar-selectionchange',sync);
  new MutationObserver(sync).observe(popup,{childList:true});
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['lang']});
  variant?.addEventListener('change',()=>{summaryData=null;sync();});
  const bbs=document.querySelector('#bbsLink');
  const bbsResource=document.querySelector('[data-bbs-resource]');
  if(bbs&&bbsResource)new MutationObserver(()=>bbsResource.href=bbs.href).observe(bbs,{attributes:true,attributeFilter:['href']});
  byId('themeToggle').onclick=()=>{
   const theme=root.dataset.theme=light()?'dark':'light';
   try{localStorage.setItem('rebar-viewer-theme',theme);}catch{}
   sync();model.resize();
  };
  const saveButton=byId('saveImage');
  saveButton.onclick=async()=>{
   saveButton.disabled=true;
   try{await save(model,heading(),navigation.selected());}
   catch{note('Image could not be saved','无法保存图片');}
   finally{saveButton.disabled=false;}
  };
  function settle(){
   clearTimeout(settleTimer);
   settleTimer=setTimeout(()=>{settleTimer=0;model.resize();},190);
  }
  const gestureBlocked=()=>document.querySelector('.scene[data-panel="frame"],.scene[data-measuring="true"]');
  model.canvas.addEventListener('pointerdown',event=>{
   if(event.pointerType==='mouse'&&event.button===0&&settleTimer){
    clearTimeout(settleTimer);settleTimer=0;model.draw();
   }
   dragging=!(gestureBlocked()||event.pointerType==='touch')&&event.button===1;
  },{capture:true,passive:true});
  model.canvas.addEventListener('pointermove',event=>{
   if(event.pointerType==='touch'&&!gestureBlocked())settle();
  },{capture:true,passive:true});
  for(const type of ['pointerup','pointercancel','lostpointercapture']){
   model.canvas.addEventListener(type,()=>{
    if(dragging){dragging=false;settle();}
   },{capture:true,passive:true});
  }
  model.canvas.addEventListener('wheel',()=>{if(!gestureBlocked())settle();},{capture:true,passive:true});
  document.addEventListener('rebar-viewjump',settle);
  // Existing side assets are selected before parsing the data. Other models
  // can switch synchronously once their native option list is available.
  const requestedVariant=params.get('variant')||params.get('dg')||params.get('side');
  if(variant&&!variant.disabled&&variantParam!=='side'&&requestedVariant&&variant.value!==requestedVariant&&
     [...variant.options].some(option=>option.value===requestedVariant)){
   variant.value=requestedVariant;variant.dispatchEvent(new Event('change'));
  }
  if(['en','zh'].includes(params.get('lang'))&&language.value!==params.get('lang')){
   language.value=params.get('lang');language.dispatchEvent(new Event('change'));
  }
  const requested=(params.get('mark')||'').split(',').map(key=>key.trim()).filter(Boolean);
  const selected=requested.map(key=>navigation.resolve(key));
  const missing=requested.filter((_,index)=>!selected[index]);
  if(selected.some(Boolean))navigation.select(selected.filter(Boolean),{showAll:true,animate:false});
  if(missing.length)note('Unknown mark: '+missing.join(', '),'未知编号：'+missing.join('、'));
  init=false;
  sync();
  if(!model.canvas.dataset.gizmoBounds)model.resize();
  root.dataset.presentationReady='true';
  window.addEventListener('load',()=>sync(),{once:true});
 }
 return {install,stride,ink,paint,pixelRatio,flush,endMotion,drawGizmo,gizmoBounds,get moving(){return moving();},
  get exportRatio(){return exportRatio;},get light(){return light();}};
})();
