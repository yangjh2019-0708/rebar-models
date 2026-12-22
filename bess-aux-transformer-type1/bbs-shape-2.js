window.BBS_SHAPES={"L":[{"p": [[0.0, 0.445], [1.0, 0.445], [1.0, -0.004]], "t": [["B", 0], ["A", 1]]},
{"p": [[0, 0], [0, 0.33], [1, 0.33], [1, 0]], "t": [["A", 0], ["B", 1], ["C", 2]]},
{"p": [[-0.014, 0.045], [0.152, 0.045], [0.152, 0.29], [0.783, 0.29], [0.783, 0.015], [1.0, 0.015]], "t": [["A", 0], ["B", 1], ["C", 2], ["D", 3], ["E", 4]]},
{"p": [[0.0, 0.0], [1.0, 0.0]], "t": [["A", 0]]},
{"p": [[0, 0.26], [0.16, 0.42], [0.16, 0], [0.8, 0], [0.8, 0.42], [0.97, 0.56]], "t": [["A", 0], ["B", 1], ["C", 2], ["B", 3], ["A", 4]]},
{"p": [[0.006, 0.0], [0.006, 0.226], [1.0, 0.226], [1.0, 0.514]], "t": [["A", 0], ["B", 1], ["C", 2]]},
{"p": [[0.0, 0.0], [0.0, 0.341], [1.0, 0.341], [1.0, 0.0]], "t": [["A", 0], ["B", 1], ["C", 2]]},
{"p": [[0.006, 0.0], [0.006, 0.226], [1.0, 0.226], [1.0, 0.514], [0.696, 0.514]], "t": [["A", 0], ["B", 1], ["C", 2], ["D", 3]]},
{"p": [[0.0, 0.443], [1.0, 0.443], [1.0, -0.004]], "t": [["B", 0], ["A", 1]]},
{"p": [[1, 0], [0, 0], [0, 0.8], [1, 0.8], [1, 0]], "x": [[[1, 0], [0.8, 0.16]], [[1, 0.12], [0.87, 0.23]]], "t": [["A", 2], ["B", 1], ["C", 0, 1]]},
{"p": [[0.0, 0.443], [1.0, 0.443], [1.0, -0.004]], "t": [["A", 0], ["B", 1]]}],
"M":{"2A1":[0,{"A":230,"B":9125}],"2A2":[0,{"A":230,"B":4750}],"2B1":[1,{"A":250,"B":3138,"C":250}],"2C1":[0,{"A":230,"B":7000}],"2C2":[0,{"A":230,"B":2475}],"2C3":[2,{"A":300,"B":420,"C":2075,"D":420,"E":300}],"2C4":[2,{"A":300,"B":420,"C":2725,"D":420,"E":300}],"2C5":[3,{"A":6900}],"2C5-2":[3,{"A":6100}],"2D1":[0,{"A":250,"B":1200}],"2D1-2":[0,{"A":250,"B":1600}],"2D2":[2,{"A":250,"B":420,"C":2638,"D":420,"E":250}],"2D4":[2,{"A":300,"B":420,"C":1940,"D":420,"E":250}],"2D5":[1,{"A":250,"B":3138,"C":250}],"2H1":[4,{"A":350,"B":220,"C":400}],"2H2":[4,{"A":350,"B":420,"C":400}],"2E1":[1,{"A":300,"B":2340,"C":175}],"2E2":[5,{"A":300,"B":2340,"C":175}],"2E3":[5,{"A":300,"B":2340,"C":125}],"2E3-2":[6,{"A":300,"B":2340,"C":125}],"2E4":[5,{"A":300,"B":2340,"C":125}],"2E5":[5,{"A":300,"B":2340,"C":170}],"2E6":[5,{"A":300,"B":2340,"C":170}],"2F1":[1,{"A":155,"B":2873,"C":720}],"2F2":[5,{"A":155,"B":2873,"C":250}],"2F5":[5,{"A":110,"B":2873,"C":250}],"2F6":[5,{"A":110,"B":2873,"C":250}],"2F7":[1,{"A":250,"B":2768,"C":250}],"2F8":[1,{"A":250,"B":2768,"C":250}],"2F9":[1,{"A":250,"B":5110,"C":250}],"2F10":[1,{"A":250,"B":5110,"C":250}],"2F11":[7,{"A":250,"B":7150,"C":410,"D":110}],"2F3":[5,{"A":110,"B":410,"C":250}],"2F12":[8,{"A":250,"B":7150}],"2F15":[8,{"A":250,"B":4010}],"2F16":[1,{"A":250,"B":4010,"C":250}],"2G1":[8,{"A":960,"B":2410}],"2G2":[8,{"A":720,"B":2170}],"2G3":[1,{"A":720,"B":1375,"C":720}],"2G4":[9,{"A":470,"B":120,"C":115}],"2G5":[9,{"A":220,"B":420,"C":115}],"2G6":[3,{"A":3420}],"2G7":[3,{"A":2940}],"2G8":[1,{"A":720,"B":1350,"C":720}],"2G9":[9,{"A":470,"B":120,"C":115}],"2G10":[9,{"A":220,"B":420,"C":115}],"2G11":[3,{"A":4220}],"2G12":[3,{"A":3740}],"2G13":[1,{"A":720,"B":2150,"C":720}],"2G14":[9,{"A":470,"B":120,"C":115}],"2G15":[9,{"A":220,"B":420,"C":115}],"H1":[10,{"A":1400,"B":300}],"H2":[10,{"A":1000,"B":300}],"H3":[10,{"A":1000,"B":300}],"H4":[3,{"A":1400}]}};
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
