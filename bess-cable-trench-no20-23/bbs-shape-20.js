window.BBS_SHAPES={"L":[{"p": [[0.0, 0.407], [1.0, 0.407], [1.0, -0.003]], "t": [["B", 0], ["A", 1]]},
{"p": [[0, 0], [0, 0.33], [1, 0.33], [1, 0]], "t": [["A", 0], ["B", 1], ["C", 2]]},
{"p": [[0.0, 0.409], [1.0, 0.409], [1.0, -0.003]], "t": [["B", 0], ["A", 1]]},
{"p": [[0.006, 0.0], [0.006, 0.207], [1.0, 0.207], [1.0, 0.469]], "t": [["A", 0], ["B", 1], ["C", 2]]},
{"p": [[0, 0.26], [0.16, 0.42], [0.16, 0], [0.8, 0], [0.8, 0.42], [0.97, 0.56]], "t": [["A", 0], ["B", 1], ["C", 2], ["B", 3], ["A", 4]]},
{"p": [[0.0, 0.01], [0.229, 0.01], [0.401, 0.33], [0.589, 0.33], [0.75, 0.014], [1.0, 0.014]], "t": [["A", 0], ["B", 1], ["C", 2], ["B", 3], ["D", 4]]},
{"p": [[0, 0.25], [0.65, 0.25], [1, 0]], "t": [["A", 0], ["B", 1]]}],
"M":{"1A1":[0,{"A":135,"B":9545}],"1A2":[0,{"A":135,"B":5445}],"1A3":[0,{"A":135,"B":9000}],"1A4":[0,{"A":135,"B":8440}],"1A5":[1,{"A":135,"B":6250,"C":135}],"1B1&1D1&1F1":[2,{"A":110,"B":9000}],"1B2&1D2":[2,{"A":110,"B":8350}],"1B3&1D3":[2,{"A":110,"B":4695}],"1B4&1D4":[1,{"A":110,"B":8300,"C":110}],"1C1":[2,{"A":100,"B":8520}],"1C2":[2,{"A":100,"B":6470}],"1C3":[2,{"A":100,"B":9000}],"1C4":[2,{"A":100,"B":8440}],"1C5":[1,{"A":100,"B":6250,"C":100}],"1E1":[1,{"A":365,"B":1760,"C":135}],"1E2":[3,{"A":365,"B":1760,"C":135}],"1E3":[3,{"A":365,"B":1760,"C":170}],"1E4":[1,{"A":365,"B":1910,"C":365}],"1E5":[1,{"A":365,"B":1895,"C":365}],"1E6":[3,{"A":170,"B":1695,"C":365}],"1E7":[3,{"A":135,"B":1695,"C":365}],"1E8":[1,{"A":135,"B":1695,"C":365}],"1E9":[1,{"A":365,"B":1860,"C":365}],"1F2":[2,{"A":110,"B":8530}],"1F3":[2,{"A":145,"B":9000}],"1F4":[2,{"A":145,"B":8530}],"1F5":[3,{"A":300,"B":10770,"C":110}],"1F6":[2,{"A":145,"B":11135}],"1F7":[1,{"A":720,"B":8720,"C":145}],"1F8":[3,{"A":145,"B":11120,"C":300}],"1F9":[3,{"A":300,"B":8720,"C":145}],"1F10":[2,{"A":145,"B":9085}],"1F11":[1,{"A":720,"B":6670,"C":145}],"1F12":[3,{"A":145,"B":9070,"C":300}],"1F13":[3,{"A":300,"B":6670,"C":145}],"1F14":[2,{"A":145,"B":7035}],"1F15":[1,{"A":720,"B":4620,"C":145}],"1F16":[3,{"A":145,"B":7020,"C":300}],"1F17":[3,{"A":300,"B":4620,"C":145}],"1F18":[2,{"A":110,"B":4985}],"1F19":[1,{"A":720,"B":2570,"C":110}],"1F20":[3,{"A":110,"B":4970,"C":300}],"1F21":[3,{"A":300,"B":2570,"C":110}],"1G1":[4,{"A":350,"B":95,"C":400}],"1G2":[5,{"A":540,"B":465,"C":815,"D":540}],"1G3":[3,{"A":540,"B":410,"C":540}],"1G4":[1,{"A":110,"B":800,"C":110}],"1G5":[6,{"A":10390,"B":965}],"1G6":[6,{"A":10390,"B":870}],"1G7":[6,{"A":10520,"B":1100}],"1G8":[6,{"A":10710,"B":1215}],"2A1":[1,{"A":95,"B":2935,"C":95}],"2A2":[1,{"A":95,"B":3020,"C":95}],"2A3":[1,{"A":95,"B":4985,"C":95}],"2A4":[1,{"A":95,"B":5070,"C":95}],"2B1":[1,{"A":95,"B":2185,"C":95}],"2B2":[1,{"A":95,"B":2720,"C":95}],"2B3":[1,{"A":95,"B":2770,"C":95}],"2B4":[1,{"A":95,"B":4770,"C":95}],"2B5":[1,{"A":95,"B":4820,"C":95}],"2G1":[4,{"A":350,"B":80,"C":400}]}};
/* BBS SHAPE column drawings: line shape and letters follow the schedule, values are the scheduled dimensions. */
(function(){
 const NS='http://www.w3.org/2000/svg',W=150,H=72;
 const el=(tag,at)=>{const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);return e;};
 function draw(mark,opt){
  opt=opt||{};const D=window.BBS_SHAPES;if(!D)return null;
  const one=m=>(opt.scope!=null&&D.M[opt.scope+'|'+m])||D.M[m],find=m=>one(m)||one(Object.keys(D.M).map(k=>k.split('|').pop()).find(k=>/[+、]/.test(m+k)&&k.split(/[+、]/).some(x=>m.split(/[+、]/).includes(x)))||'');
  const rec=find(mark);if(!rec)return null;
  const all=(opt.members&&opt.members.length?opt.members:[mark]).map(find).filter(r=>r&&r[0]===rec[0]);
  const s=D.L[rec[0]],fmt=new Intl.NumberFormat('en-US');
  const value=l=>{const v=all.map(r=>r[1][l]).filter(x=>x!=null);if(!v.length)return '';const a=Math.min(...v),b=Math.max(...v);return a===b?fmt.format(a):fmt.format(a)+'–'+fmt.format(b);};
  const P=s.p.concat(...(s.x||[])),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);
  const w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys),k=Math.min(W/Math.max(w,.001),H/Math.max(h,.001));
  const q=p=>[(p[0]-Math.min(...xs)-w/2)*k,(p[1]-Math.min(...ys)-h/2)*k];
  const main=s.p.map(q),extra=(s.x||[]).map(c=>c.map(q));
  const en=opt.english;
  const svg=el('svg',{role:'img','data-bbs':mark,'aria-label':en?'Bar shape as drawn in the BBS, outside dimensions in millimetres':'料单 BBS 里的钢筋形状和外包尺寸，单位毫米'});
  svg.style.cssText='position:fixed;visibility:hidden;pointer-events:none';document.body.append(svg);
  for(const c of [main,...extra])svg.append(el('polyline',{points:c.map(p=>p.map(v=>+v.toFixed(2)).join(',')).join(' '),fill:'none',stroke:'#8ee5ff','stroke-width':2.5,'stroke-linejoin':'round','stroke-linecap':'round'}));
  const lines=[main,...extra].flatMap(c=>c.slice(1).map((b,i)=>[c[i],b])),boxes=[];
  const hit=(b,m)=>lines.some(([a,c])=>{const n=Math.max(2,Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/2));for(let i=0;i<=n;i++){const x=a[0]+(c[0]-a[0])*i/n,y=a[1]+(c[1]-a[1])*i/n;if(x>b.x-m&&x<b.x+b.width+m&&y>b.y-m&&y<b.y+b.height+m)return true;}return false;});
  const over=b=>boxes.some(o=>b.x<o.x+o.width+4&&b.x+b.width+4>o.x&&b.y<o.y+o.height+1&&b.y+b.height+1>o.y);
  const cx=main.reduce((a,p)=>a+p[0],0)/main.length,cy=main.reduce((a,p)=>a+p[1],0)/main.length;
  const put=(txt,a,b,flip,small)=>{
   const t=el('text',{'text-anchor':'middle',fill:small?'#b9c8da':'#f2f7ff','font-family':'system-ui','font-weight':700,'font-size':small?12:14,stroke:'#101c2b','stroke-width':3,'paint-order':'stroke',x:0,y:0});
   t.textContent=txt;svg.append(t);const z=t.getBBox(),L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;
   let n=[-(b[1]-a[1])/L,(b[0]-a[0])/L];const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dot=(mx-cx)*n[0]+(my-cy)*n[1];
   if(dot<-.5||(Math.abs(dot)<=.5&&n[1]>0))n=[-n[0],-n[1]];if(flip)n=[-n[0],-n[1]];
   let best=null;
   for(let d=0;d<=40;d+=4){for(const side of [1,-1])for(const f of [.5,.35,.65,.15,.85,-.1,1.1]){
     const px=a[0]+(b[0]-a[0])*f,py=a[1]+(b[1]-a[1])*f,nx=n[0]*side,ny=n[1]*side;
     const r=Math.abs(nx)*z.width/2+Math.abs(ny)*z.height/2+5+d,X=px+nx*r,Y=py+ny*r;
     const box={x:X-z.width/2,y:Y-z.height/2,width:z.width,height:z.height};
     if(!hit(box,2)&&!over(box)){best=[X,Y,box];break;}}
    if(best)break;}
   if(!best){const X=mx+n[0]*20,Y=my+n[1]*20;best=[X,Y,{x:X-z.width/2,y:Y-z.height/2,width:z.width,height:z.height}];svg.setAttribute('data-crowded','1');}
   t.setAttribute('x',best[0]);t.setAttribute('y',best[1]-(z.y+z.height/2));boxes.push(best[2]);
  };
  for(const [l,i,c] of s.t){const g=c?extra[c-1]:main;put(l+' '+value(l),g[i],g[i+1]);}
  for(const [x,i] of s.a||[])put(x,main[i],main[i+1],true,true);
  const B=svg.getBBox(),p=5,vb=[B.x-p,B.y-p,B.width+2*p,B.height+2*p];
  svg.setAttribute('viewBox',vb.join(' '));svg.setAttribute('width',vb[2]);svg.setAttribute('height',vb[3]);
  svg.dataset.dims=s.t.map(t=>value(t[0])).join(' / ');
  svg.remove();svg.removeAttribute('style');opt.replace?.remove();return svg;
 }
 window.BBSShape={draw};
})();
