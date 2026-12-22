window.BBS_SHAPES={"L":[{"p": [[0.245, 0.22], [0.0, 0.22], [0.0, -0.004], [0.344, -0.004], [0.455, 0.091], [0.664, 0.091], [0.751, 0.013], [1.0, 0.013]], "t": [["A", 0], ["B", 1], ["C", 2], ["D", 3], ["E", 4], ["D", 5], ["F", 6]]},
{"p": [[0.169, 0.184], [0.001, 0.184], [0.001, -0.02], [0.236, -0.02], [0.313, 0.06], [0.453, 0.06], [0.512, -0.014], [0.691, -0.014], [0.786, 0.085], [1.001, 0.085]], "t": [["A", 0], ["B", 1], ["C", 2], ["D", 3], ["E", 4], ["D", 5], ["F", 6], ["D", 7], ["G", 8]]},
{"p": [[0.0, 0.046], [0.218, 0.046], [0.298, 0.131], [0.517, 0.131], [0.598, 0.001], [0.73, 0.001], [0.787, 0.112], [1.0, 0.112]], "t": [["A", 0], ["B", 1], ["C", 2], ["B", 3], ["D", 4], ["B", 5], ["E", 6]]},
{"p": [[0.0, 0.054], [0.299, 0.054], [0.409, 0.171], [0.709, 0.171], [0.82, -0.008], [1.0, -0.008]], "t": [["A", 0], ["B", 1], ["C", 2], ["B", 3], ["D", 4]]},
{"p": [[1, 0], [0, 0], [0, 0.8], [1, 0.8], [1, 0]], "x": [[[1, 0], [0.8, 0.16]], [[1, 0.12], [0.87, 0.23]]], "t": [["A", 2], ["B", 1], ["C", 0, 1]]},
{"p": [[0.0, 0.0], [0.0, 0.341], [1.0, 0.341], [1.0, 0.0]], "t": [["A", 0], ["B", 1], ["C", 2]]},
{"p": [[0.281, 0.256], [0.001, 0.256], [0.001, -0.008], [0.395, -0.008], [0.522, 0.104], [1.0, 0.104]], "t": [["A", 0], ["B", 1], ["C", 2], ["D", 3], ["E", 4]]},
{"p": [[0.0, 0.053], [0.299, 0.053], [0.409, 0.169], [0.709, 0.169], [0.82, -0.008], [1.0, -0.008]], "t": [["A", 0], ["B", 1], ["C", 2], ["B", 3], ["D", 4]]},
{"p": [[0.0, 0.444], [1.0, 0.444], [1.0, -0.004]], "t": [["A", 0], ["B", 1]]},
{"p": [[0.0, 0.0], [1.0, 0.0]], "t": [["A", 0]]}],
"M":{"GBBD-1A1":[0,{"A":1925,"B":460,"C":3875,"D":150,"E":400,"F":2235}],"GBBD-1A2":[1,{"A":1925,"B":460,"C":3875,"D":150,"E":400,"F":915,"G":1400}],"GBBD-1B1":[2,{"A":1400,"B":150,"C":1800,"D":400,"E":3450}],"GBBD-1B2":[3,{"A":1400,"B":150,"C":1800,"D":1810}],"GBBD-1L1":[4,{"A":250,"B":485,"C":120}],"GB23-1A1":[5,{"A":1725,"B":460,"C":6460}],"GB23-1A2":[6,{"A":1725,"B":460,"C":4240,"D":150,"E":1400}],"GB23-1B1":[7,{"A":1400,"B":150,"C":7100,"D":1400}],"GB23-1L1":[4,{"A":250,"B":485,"C":120}],"S-1B1":[8,{"A":4050,"B":250}],"S-2B1":[8,{"A":9550,"B":250}],"S-1B2":[5,{"A":250,"B":10850,"C":250}],"S-1T1":[8,{"A":2770,"B":90}],"S-2T1":[8,{"A":10820,"B":90}],"S-1T2":[5,{"A":90,"B":10850,"C":90}],"W-1V1":[5,{"A":250,"B":670,"C":140}],"W-1V2":[5,{"A":140,"B":670,"C":140}],"W-1H1":[8,{"A":6820,"B":2880}],"W-2H1":[8,{"A":6785,"B":2880}],"W-3H1":[9,{"A":7370}],"W-1H2":[8,{"A":9590,"B":250}],"W-2H2":[8,{"A":3990,"B":250}],"W-3H2":[8,{"A":10750,"B":250}]}};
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
