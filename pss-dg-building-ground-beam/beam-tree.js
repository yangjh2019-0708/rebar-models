window.rebarScheduleOrder={'':window.PUMP_MODEL.marks.map(mark=>[mark.key])};
window.rebarTreeOptions = {
 partOf: key => {
  const en=document.documentElement.lang==='en';
  return {1:en?'GB1 · Grids A, C':'地梁 GB1 · A、C 轴',2:en?'GB1 · Grids 1, 5':'地梁 GB1 · 1、5 轴'}[key[0]];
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
