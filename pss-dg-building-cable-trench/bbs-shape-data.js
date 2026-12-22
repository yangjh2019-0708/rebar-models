window.BBS_SHAPES={"L":[{"p": [[0, 0], [0, 0.33], [1, 0.33], [1, 0]], "t": [["A", 0], ["B", 1], ["C", 2]]},
{"p": [[0.0, 0.443], [1.0, 0.443], [1.0, -0.004]], "t": [["B", 0], ["A", 1]]},
{"p": [[0.278, 0.018], [0.006, 0.018], [0.006, 0.406], [0.988, 0.406], [0.988, 0.117], [0.716, 0.117]], "t": [["A", 0], ["B", 1], ["C", 2], ["D", 3], ["E", 4]]},
{"p": [[0.006, 0.0], [0.006, 0.226], [1.0, 0.226], [1.0, 0.514]], "t": [["A", 0], ["B", 1], ["C", 2]]},
{"p": [[0.0, 0.443], [1.0, 0.443], [1.0, -0.004]], "t": [["A", 0], ["B", 1]]},
{"p": [[0.0, 0.0], [1.0, 0.0]], "t": [["A", 0]]},
{"p": [[0.098, 0.0], [0.098, 0.144], [0.52, 0.144], [0.52, 0.0]], "t": [["A", 0], ["B", 1], ["C", 2]]},
{"p": [[1, 0], [0, 0], [0, 0.8], [1, 0.8], [1, 0]], "x": [[[1, 0], [0.8, 0.16]], [[1, 0.12], [0.87, 0.23]]], "t": [["A", 2], ["B", 1], ["C", 0, 1]]},
{"p": [[0.0, 0.278], [0.626, 0.278], [0.626, -0.002]], "t": [["B", 0], ["A", 1]]},
{"p": [[0, 0.26], [0.16, 0.42], [0.16, 0], [0.8, 0], [0.8, 0.42], [0.97, 0.56]], "t": [["A", 0], ["B", 1], ["C", 2], ["B", 3], ["A", 4]]}],
"M":{"1A1":[0,{"A":1625,"B":1250,"C":1625}],"1B1":[0,{"A":1610,"B":5200,"C":1610}],"2A1":[0,{"A":1625,"B":1250,"C":1625}],"2B1":[1,{"A":1625,"B":5875}],"2B1-2":[1,{"A":1625,"B":4375}],"3A1":[0,{"A":1625,"B":1250,"C":1625}],"3B1":[0,{"A":1610,"B":5200,"C":1610}],"4A1":[2,{"A":850,"B":1610,"C":3050,"D":1610,"E":850}],"4A2":[0,{"A":1610,"B":3050,"C":1610}],"4B1":[0,{"A":1625,"B":3650,"C":1625}],"1C1":[0,{"A":110,"B":1250,"C":110}],"1D1":[0,{"A":110,"B":5200,"C":110}],"2C1":[0,{"A":110,"B":1250,"C":110}],"2D1":[0,{"A":110,"B":9350,"C":110}],"3C1":[0,{"A":110,"B":1250,"C":110}],"3D1":[0,{"A":110,"B":5200,"C":110}],"4C1":[0,{"A":110,"B":3050,"C":110}],"4D1":[0,{"A":110,"B":3650,"C":110}],"E1":[3,{"A":85,"B":1535,"C":300}],"E2":[0,{"A":850,"B":1527,"C":300}],"E3":[0,{"A":420,"B":1539,"C":300}],"F1":[0,{"A":840,"B":9326,"C":840}],"F2":[0,{"A":840,"B":5176,"C":840}],"F3":[4,{"A":3999,"B":840}],"F4":[0,{"A":840,"B":3026,"C":840}],"F5":[5,{"A":4572}],"F6":[4,{"A":2449,"B":840}],"F7":[4,{"A":2199,"B":840}],"F8":[0,{"A":840,"B":1226,"C":840}],"G1":[5,{"A":9302}],"G2":[0,{"A":840,"B":4572,"C":840}],"G3":[5,{"A":5152}],"G4":[4,{"A":3987,"B":840}],"G5":[4,{"A":2437,"B":840}],"G6":[4,{"A":2187,"B":840}],"G7":[5,{"A":3002}],"G8":[5,{"A":1202}],"5A1":[0,{"A":120,"B":3050,"C":120}],"5A2":[0,{"A":120,"B":770,"C":120}],"5A3":[0,{"A":120,"B":585,"C":120}],"5B1":[0,{"A":120,"B":3050,"C":120}],"5B2":[0,{"A":120,"B":770,"C":120}],"5B3":[0,{"A":120,"B":585,"C":120}],"6A1":[0,{"A":250,"B":1250,"C":250}],"6A2":[6,{"A":250,"B":1250,"C":250}],"6A3":[7,{"A":120,"B":220,"C":110}],"6B1":[0,{"A":250,"B":3050,"C":250}],"6B2":[6,{"A":250,"B":3050,"C":250}],"6B3":[7,{"A":270,"B":220,"C":110}],"6C1":[8,{"A":250,"B":1470}],"6C2":[7,{"A":220,"B":220,"C":110}],"7K1":[9,{"A":350,"B":95,"C":400}]}};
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
