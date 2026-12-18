window.rebarScheduleOrder={'':window.PUMP_MODEL.marks.map(mark=>[mark.key])};
window.rebarTreeOptions = {
 partOf: key => {
  const en=document.documentElement.lang==='en';
  const m=window.PUMP_MODEL.marks.find(x=>x.key===key);
  return m?(en?{"1": "PB1 · Grid A", "2": "PB1, PB1A · Grid D", "3": "PB2, PB2A · Grid C", "4": "PB3 · Grid B", "5": "PB4 · Grid 1", "6": "PB7, PB7A · Grid 8", "7": "PB5 · Grid 2 (C-D)", "8": "PB5 · Grids 3-6 (C-D)", "9": "PB5A · Grid 7 (C-D)", "10": "PB5 · Grids 3-7 (A-B)", "11": "PB6 · A side 3-4, D side 4-5", "12": "PB6 · A side 5-6", "13": "PB6 · 4+2800"}:{"1": "PB1 · A 轴", "2": "PB1 & PB1A · D 轴", "3": "PB2 & PB2A · C 轴", "4": "PB3 · B 轴", "5": "PB4 · 1 轴", "6": "PB7 & PB7A · 8 轴", "7": "PB5 · 2 轴", "8": "PB5 · 3、4、5、6 轴", "9": "PB5A · 7 轴", "10": "PB5 · 3～7 轴", "11": "PB6 · A 侧 3–4 轴、D 侧 4–5 轴", "12": "PB6 · A 侧 5–6 轴", "13": "PB6 · 4+2800"})[m.line]:'';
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
