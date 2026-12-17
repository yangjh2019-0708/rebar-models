// Dimensions in mm. Y increases from grid A towards grid B; Z is elevation.
function buildGeometry(kind) {
  const solids = [], rings = [];
  function prism(plan, bottom, top) {
    const floor = plan.map(([x,y])=>[x,y,bottom]), roof=plan.map(([x,y])=>[x,y,top]);
    solids.push([floor,roof,...floor.map((v,i)=>[v,floor[(i+1)%floor.length],roof[(i+1)%floor.length],roof[i]])]);
  }
  function box(x,a,y,b,z,h) { if(a>x && b>y && h>z) prism([[x,y],[a,y],[a,b],[x,b]],z,h); }
  // Ring and opposite opening rims at the through sleeve.
  function longWallWithSleeves(x,a,y,b,centres) {
    box(x,a,y,b,-1600,200); box(x,a,y,b,400,500);
    { const face=y;
      let cursor=x;
      for(const c of centres){
        const arc=Array.from({length:33},(_,i)=>{const t=Math.PI*2*i/32;return [c+100*Math.cos(t),face,300+100*Math.sin(t)];});
        rings.push(arc);
        box(cursor,c-100,y,b,200,400); cursor=c+100;
        for(let i=0;i<16;i++){
          const left=c-100+i*12.5,right=left+12.5;
          if(face===y){const half=Math.sqrt(100**2-((left+right)/2-c)**2);box(left,right,y,b,200,300-half);box(left,right,y,b,300+half,400);}
        }
      } box(cursor,a,y,b,200,400);

    }
    for(const c of centres)rings.push(Array.from({length:33},(_,i)=>[c+100*Math.cos(i*Math.PI/16),b,300+100*Math.sin(i*Math.PI/16)]));
  }
  if(kind==='tank'){
    box(-175,11175,-300,10300,-1000,-500);
    for(let i=0;i<12;i++){
      const x=i*1000, half=i===0||i===11?175:150;
      // 25 x 25 chamfer on the two exposed longitudinal top edges.
      const section=[[x-half,-500],[x+half,-500],[x+half,775],[x+half-25,800],[x-half+25,800],[x-half,775]];
      const ends=[-300,10300].map(y=>section.map(([u,z])=>[u,y,z]));
      solids.push([...ends,...ends[0].map((v,i)=>[v,ends[0][(i+1)%6],ends[1][(i+1)%6],ends[1][i]])]);
    }
  }else{
    const two=kind==='2', length=two?12192:6058;
    box(-425,length+425,-425,2863,-2000,-1600);
    const bays=two?[[1400,3775,3375,1913],[8417,10792,8417,1913]]:[[3733,5933,5533,125]];
    for(const [l,r,s,t] of bays){
      box(l,r,125,t,-1600,-1400);box(l,r,t+400,2313,-1600,-1400);
      box(l,s,t,t+400,-1600,-1400);box(s+400,r,t,t+400,-1600,-1400);
    }
    if(two){
      for(const x of [0,1275,3900,8292,10917,12192]){
        const end=x===0||x===12192;
        box(x-125,x+125,125,[0,1275,3900,10917,12192].includes(x)?2863:2313,-1600,end?200:500);
        if(end){box(x-125,x+125,625,2863,200,400);box(x-125,x+125,125,2863,400,500);}
      }
      box(-125,7167,-175,125,-1600,500);box(8167,12317,-175,125,-1600,500);
      box(6917,7167,-425,-175,-1600,500);box(8167,8417,-425,-175,-1600,500);
      longWallWithSleeves(1150,4025,2313,2613,[3700]);longWallWithSleeves(5825,11042,2313,2613,[8492]);
      box(5825,6075,2613,2863,-1600,500);
      for(const [l,r,y,b] of [[-125,1150,2313,2863],[4025,5825,2313,2863],[11042,12317,2313,2863],[7167,8167,-425,125]]){
        box(l,r,y,b,0,200);box(l,r,y===2313?2313:-175,y===2313?2613:125,200,500);
      }
    }else{
      box(3483,3733,125,2313,-1600,500);box(5933,6183,125,2313,-1600,500);
      box(-125,125,125,2313,0,500);box(-425,-125,125,2313,0,200);
      box(-425,6183,-175,125,-1600,200);box(-425,6183,-175,125,400,500);
      box(-425,125,-175,125,200,400);box(625,6183,-175,125,200,400);
      longWallWithSleeves(-425,6183,2313,2613,[5858]);
    }
  }
  return {solids,rings};
}
