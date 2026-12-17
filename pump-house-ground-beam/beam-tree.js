window.rebarScheduleOrder={'':window.PUMP_MODEL.marks.map(mark=>[mark.key])};
window.rebarTreeOptions = {
 partOf: key => {
  const en=document.documentElement.lang==='en';
  return {GBBD:en?'GB1 · Grids B, D':'地梁 GB1 · B、D 轴',GB23:en?'GB1 · Grids 2, 3':'地梁 GB1 · 2、3 轴',
   S:en?'Slab S1':'底板 S1',W:en?'Wall W1':'墙 W1'}[key.split('-')[0]];
 },
 partsOpen: false,
 partSelect: true,
 typeBar: true,
 selectionBar: true,
 compactMarks: true,
 stickyTools: true,
 markSelectTop: true,
 arrowSelects: true
};
