'use strict';

/* QR Model 2, byte mode, level L. Coordinates are [row][column]. */
window.rebarQR = function encodeQR(text) {
 const bytes=new TextEncoder().encode(text);
 const profiles=[
  [5,8,[6,30],[[1,134,108]]],
  [10,16,[6,28,50],[[2,86,68],[2,87,69]]],
  [15,16,[6,26,48,70],[[5,109,87],[1,110,88]]],
  [20,16,[6,34,62,90],[[3,135,107],[5,136,108]]]
 ];
 const sizeOf=groups=>groups.reduce((n,[count,,size])=>n+count*size,0);
 const profile=profiles.find(([,length,,groups])=>bytes.length*8+length+4<=sizeOf(groups)*8);
 if(!profile)throw new RangeError('QR byte capacity exceeded');
 const [version,length,align,groups]=profile, capacity=sizeOf(groups), size=17+4*version;
 const bits=[];
 const append=(value,count)=>{for(let i=count-1;i>=0;i--)bits.push((value>>>i)&1);};
 append(4,4);append(bytes.length,length);
 for(const value of bytes)append(value,8);
 append(0,Math.min(4,capacity*8-bits.length));
 while(bits.length%8)bits.push(0);
 for(let pad=0;bits.length<capacity*8;pad++)append(pad%2?17:236,8);
 const data=Uint8Array.from({length:capacity},(_,i)=>bits.slice(i*8,i*8+8).reduce((n,b)=>n*2+b,0));
 const exp=new Uint8Array(512), log=new Uint8Array(256);
 for(let i=0,x=1;i<255;i++){exp[i]=x;log[x]=i;x<<=1;if(x&256)x^=285;}
 for(let i=255;i<512;i++)exp[i]=exp[i-255];
 const mul=(a,b)=>a&&b?exp[log[a]+log[b]]:0;
 const ecc=(block,degree)=>{
  let divisor=[1];
  for(let i=0;i<degree;i++){
   const next=new Uint8Array(divisor.length+1);
   divisor.forEach((value,j)=>{next[j]^=value;next[j+1]^=mul(value,exp[i]);});
   divisor=next;
  }
  const remainder=new Uint8Array(block.length+degree);
  remainder.set(block);
  for(let i=0;i<block.length;i++){
   const head=remainder[i];
   divisor.forEach((coefficient,j)=>{remainder[i+j]^=mul(head,coefficient);});
  }
  return remainder.slice(block.length);
 };
 const blocks=[],checks=[];
 let offset=0;
 for(const [count,total,used] of groups)for(let i=0;i<count;i++){
  const block=data.slice(offset,offset+used);offset+=used;
  blocks.push(block);checks.push(ecc(block,total-used));
 }
 const stream=[];
 for(const set of [blocks,checks])for(let i=0;i<Math.max(...set.map(a=>a.length));i++)
  for(const block of set)if(i<block.length)stream.push(block[i]);

 const grid=Array.from({length:size},()=>new Int8Array(size).fill(-1));
 const set=(x,y,value)=>{if(x>=0&&y>=0&&x<size&&y<size)grid[y][x]=Number(value);};
 for(const [x,y] of [[3,3],[size-4,3],[3,size-4]])for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){
  const radius=Math.max(Math.abs(dx),Math.abs(dy));
  set(x+dx,y+dy,radius!==2&&radius!==4);
 }
 for(const x of align)for(const y of align)if(grid[y][x]===-1)
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(x+dx,y+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
 for(let i=8;i<size-8;i++){
  if(grid[6][i]===-1)set(i,6,i%2===0);
  if(grid[i][6]===-1)set(6,i,i%2===0);
 }
 function bch(value, polynomial, shift){
  let remainder=value<<shift;
  for(let i=31-Math.clz32(remainder);i>=shift;i--)if((remainder>>>i)&1)remainder^=polynomial<<(i-shift);
  return (value<<shift)|remainder;
 }
 const format=bch(8,0x537,10)^0x5412; // L, mask 0
 for(let i=0;i<15;i++){
  const value=(format>>>i)&1;
  set(8,i<6?i:i<8?i+1:size-15+i,value);
  set(i<8?size-i-1:i===8?7:14-i,8,value);
 }
 set(8,size-8,true);
 if(version>=7){
  const versionBits=bch(version,0x1f25,12);
  for(let i=0;i<18;i++){
   const x=size-11+i%3,y=Math.floor(i/3),value=(versionBits>>>i)&1;
   set(x,y,value);set(y,x,value);
  }
 }
 let up=true,bit=0;
 for(let right=size-1;right>0;right-=2){
  if(right===6)right--;
  for(let i=0;i<size;i++){
   const y=up?size-i-1:i;
   for(let x=right;x>=right-1;x--)if(grid[y][x]===-1){
    const value=(stream[bit>>>3]>>>(7-(bit%8)))&1;
    set(x,y,value^((x+y)%2===0));bit++;
   }
  }
  up=!up;
 }
 const canvas=document.createElement('canvas'), zoom=6;
 canvas.width=canvas.height=(size+8)*zoom;
 const ctx=canvas.getContext('2d');
 ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
 ctx.fillStyle='#000';
 grid.forEach((row,y)=>row.forEach((dark,x)=>{if(dark)ctx.fillRect((x+4)*zoom,(y+4)*zoom,zoom,zoom);}));
 return canvas;
};
