(() => {
 // 保留词条次序：等长短语替换时沿用旧页的先后顺序。
 const shared=[
 [
  "整体模型",
  "Whole model"
 ],
 [
  "墙竖向",
  "Wall vertical"
 ],
 [
  "墙水平",
  "Wall horizontal"
 ],
 [
  "附加筋",
  "Additional bars"
 ],
 [
  "过梁",
  "Lintel"
 ],
 [
  "底板",
  "Base slab"
 ],
 [
  "顶板",
  "Roof slab"
 ],
 [
  "分项编号",
  "Individual marks"
 ],
 [
  "搜索编号",
  "Search mark"
 ],
 [
  "反选",
  "Invert"
 ],
 [
  "全不选",
  "Clear all"
 ],
 [
  "模型侧别",
  "Model side"
 ],
 [
  "西侧",
  "West"
 ],
 [
  "东侧",
  "East"
 ],
 [
  "口上下细节待设计院确认",
  "Opening head and sill details await designer confirmation"
 ],
 [
  "保护层按结构图与料表复核。",
  "Review cover against the structural drawing and BBS."
 ],
 [
  "0 根 · 已取消",
  "0 bars · Deleted"
 ],
 [
  "数量按当前侧统计，尺寸单位 mm。",
  "Counts for the selected side. Dimensions in mm."
 ],
 [
  "组",
  "groups"
 ],
 [
  "本侧",
  "this side"
 ],
 [
  "混凝土",
  "Concrete"
 ],
 [
  "U 形合并筋（TQ-0026）",
  "Merged U-bars (TQ-0026)"
 ],
 [
  "底板 B2 纵",
  "Base B2 longitudinal"
 ],
 [
  "底板 T2 纵",
  "Base T2 longitudinal"
 ],
 [
  "底板 T1 横",
  "Base T1 transverse"
 ],
 [
  "墙竖筋 · 外",
  "Wall vertical · outer"
 ],
 [
  "墙竖筋 · 内",
  "Wall vertical · inner"
 ],
 [
  "墙水平筋 · 外",
  "Wall horizontal · outer"
 ],
 [
  "墙水平筋 · 内",
  "Wall horizontal · inner"
 ],
 [
  "顶板 B1 横",
  "Roof B1 transverse"
 ],
 [
  "顶板 B2 纵",
  "Roof B2 longitudinal"
 ],
 [
  "顶板 T2 纵",
  "Roof T2 longitudinal"
 ],
 [
  "顶板 T1 横",
  "Roof T1 transverse"
 ],
 [
  "腋角",
  "Haunch"
 ],
 [
  "马凳",
  "Chairs"
 ],
 [
  "钢筋形状及各段长度，单位毫米",
  "Bar shape and segment lengths in mm"
 ],
 [
  "放大",
  "Zoom in"
 ],
 [
  "缩小",
  "Zoom out"
 ],
 [
  "BBS 第",
  "BBS row"
 ],
 [
  "可旋转三维模型",
  "Interactive 3D model"
 ],
 [
  "单看",
  "Isolate"
 ],
 [
  "混凝土轮廓",
  "Concrete outline"
 ],
 [
  "复位",
  "Reset"
 ],
 [
  "马凳筋",
  "Chair bars"
 ],
 [
  "洞口加强筋",
  "Opening trim"
 ],
 [
  "墙竖筋",
  "Wall vertical bars"
 ],
 [
  "T2 · 顶筋横向",
  "T2 · Transverse top bars"
 ],
 [
  "T1 · 顶筋纵向",
  "T1 · Longitudinal top bars"
 ],
 [
  "B2 · 底筋横向",
  "B2 · Transverse bottom bars"
 ],
 [
  "B1 · 底筋纵向",
  "B1 · Longitudinal bottom bars"
 ],
 [
  "有位置、保护层或净距提示。",
  "Position, cover or clearance warning."
 ],
 [
  "模型工具",
  "Model tools"
 ],
 [
  "视图",
  "Views"
 ],
 [
  "图层",
  "Layers"
 ],
 [
  "框选",
  "Box select"
 ],
 [
  "测量",
  "Measure"
 ],
 [
  "完成",
  "Done"
 ],
 [
  "框选方式",
  "Box selection mode"
 ],
 [
  "新选",
  "Replace"
 ],
 [
  "加选",
  "Add"
 ],
 [
  "减选",
  "Remove"
 ],
 [
  "单指拖框。向右只选框内，向左包含相交。",
  "Drag with one finger. Rightward selects enclosed bars, leftward includes crossing bars."
 ],
 [
  "取消选择",
  "Clear selection"
 ],
 [
  "全选",
  "Select all"
 ],
 [
  "反选（全不选）",
  "Clear all"
 ],
 [
  "左键拖动框选 · 中键拖动平移 · Shift + 中键在三维中旋转 · 滚轮以指针为中心缩放",
  "Left-drag to box select · Middle-drag to pan · Shift + middle-drag to orbit in 3D · Scroll to zoom at the pointer"
 ],
 [
  "点击钢筋选择同编号整组。左键从左往右全包围框选，从右往左交叉框选。Ctrl 加选，Shift 减选，Esc 或空白处右键取消。",
  "Click a bar to select its mark group. Drag left to right to select enclosed bars or right to left to include crossing bars. Ctrl adds, Shift removes, and Esc or right-clicking empty space clears."
 ],
 [
  "尺寸",
  "Dimensions"
 ],
 [
  "收起",
  "Collapse"
 ],
 [
  "语言切换",
  "Language"
 ],
 [
  "下载BBS",
  "Download BBS"
 ],
 [
  "钢筋模型。方向键旋转，加减键缩放，Home 当前视图复位。",
  "Rebar model. Use arrow keys to rotate, + and − to zoom, and Home to reset the view."
 ],
 [
  "结构图",
  "Structural drawing"
 ],
 [
  "几何单位 mm",
  "Units: mm"
 ],
 [
  "轴测",
  "Isometric"
 ],
 [
  "俯视",
  "Plan"
 ],
 [
  "纵向",
  "Longitudinal"
 ],
 [
  "横向",
  "Transverse"
 ],
 [
  "方向视图",
  "View direction"
 ],
 [
  "前视",
  "Front"
 ],
 [
  "后视",
  "Rear"
 ],
 [
  "左视",
  "Left"
 ],
 [
  "右视",
  "Right"
 ],
 [
  "仰视",
  "Underside"
 ],
 [
  "沿",
  "Along"
 ],
 [
  "平面测量",
  "Planar measurement"
 ],
 [
  "请先切换到剖面或正投影视图",
  "Switch to a section or orthographic view."
 ],
 [
  "测量 · 关闭",
  "Measure · Off"
 ],
 [
  "线性距离",
  "Linear distance"
 ],
 [
  "对齐距离",
  "Aligned distance"
 ],
 [
  "角度",
  "Angle"
 ],
 [
  "清除测量",
  "Clear measurement"
 ],
 [
  "三维拖动旋转；剖面拖动平移 · 双指捏合或滚轮缩放 · 点击“三维视图”恢复旋转 · 点击钢筋查看所在组",
  "Drag to rotate in 3D or pan in sections · Pinch or scroll to zoom · Select Isometric to rotate again · Click a bar to inspect its group"
 ],
 [
  "显示图层",
  "Layers"
 ],
 [
  "分层展开",
  "Explode layers"
 ],
 [
  "展开只改变显示位置。",
  "Exploding layers offsets their display positions."
 ],
 [
  "按钢筋编号筛选",
  "Filter by bar mark"
 ],
 [
  "全部编号",
  "All bar marks"
 ],
 [
  "取消选择 · Esc",
  "Clear selection · Esc"
 ],
 [
  "恢复隐藏钢筋",
  "Restore hidden groups"
 ],
 [
  "点击任意钢筋选择同编号整组；Esc 或空白处右键取消选择。右键拖动平移。",
  "Click a bar to select its group. Press Esc or right-click empty space to clear. Right-drag to pan."
 ],
 [
  "显示方式",
  "Display mode"
 ],
 [
  "高亮选中，其他变灰",
  "Highlight selection, dim others"
 ],
 [
  "只显示选中",
  "Selection only"
 ],
 [
  "自定义剖切 · mm",
  "Custom section · mm"
 ],
 [
  "启用剖切",
  "Enable section"
 ],
 [
  "法向轴",
  "Normal axis"
 ],
 [
  "横剖",
  "Cross section"
 ],
 [
  "纵剖",
  "Longitudinal section"
 ],
 [
  "水平剖",
  "Horizontal section"
 ],
 [
  "显示范围",
  "Section extent"
 ],
 [
  "薄层剖切",
  "Slice"
 ],
 [
  "保留 ≤ 位置",
  "Keep ≤ position"
 ],
 [
  "保留 ≥ 位置",
  "Keep ≥ position"
 ],
 [
  "位置",
  "Position"
 ],
 [
  "薄层厚度",
  "Slice thickness"
 ],
 [
  "剖切位置",
  "Section position"
 ],
 [
  "正对剖面",
  "Face section"
 ],
 [
  "取消剖切",
  "Clear section"
 ],
 [
  "剖切图名称",
  "Section name"
 ],
 [
  "新增剖切图",
  "Save section"
 ],
 [
  "已保存剖切图",
  "Saved sections"
 ],
 [
  "选择已保存剖切图",
  "Select a saved section"
 ],
 [
  "删除",
  "Delete"
 ],
 [
  "剖切位置以模型原点计；剖切图仅在本次打开期间保留。截面显示薄层内钢筋投影，不等同于出图详图。",
  "Section coordinates are relative to the model origin. Sections exist only while this page is open. Slice views project the bars within the slice."
 ],
 [
  "BBS 编号对照 · 点击定位",
  "BBS audit · Click to locate"
 ],
 [
  "平面朝向与标高基准",
  "Orientation and elevations"
 ],
 [
  "保护层与钢筋净距",
  "Concrete cover and bar clearance"
 ],
 [
  "整根警示着色",
  "Color bars with warnings"
 ],
 [
  "选择 Bar Mark，或点击模型中的单根钢筋。",
  "Select a bar mark or click a bar in the model."
 ],
 [
  "图纸核对事项",
  "Drawing notes"
 ],
 [
  "模型范围",
  "Model scope"
 ],
 [
  "钢筋组操作",
  "Bar group actions"
 ],
 [
  "隐藏该组钢筋",
  "Hide group"
 ],
 [
  "修改颜色",
  "Change color"
 ],
 [
  "钢筋组颜色",
  "Bar group color"
 ],
 [
  "恢复默认颜色",
  "Restore default color"
 ],
 [
  "浏览器不允许持久保存；本次页面内仍可使用。",
  "Browser storage is unavailable. Sections can still be used on this page."
 ],
 [
  "在当前画面平面取点测量，自动吸附",
  "Measure in the current view plane with snapping"
 ],
 [
  "三维视角或分层展开时不可测量",
  "Measurement unavailable in isometric or exploded views"
 ],
 [
  "取点无法确定尺寸，请重新取点。",
  "Cannot determine dimension. Pick points again."
 ],
 [
  "请切换到正投影视图，并关闭分层展开。",
  "Switch to an orthographic view and close the exploded view."
 ],
 [
  "依次点第一条边、角顶点、第二条边。",
  "Pick the first leg, vertex and second leg."
 ],
 [
  "在当前画面取两个点，测量两点间平面距离；方框表示已吸附。",
  "Pick two points in this view plane. A square indicates snapping."
 ],
 [
  "分层展开，非实际标高",
  "Exploded display elevations"
 ],
 [
  "模型依据",
  "Model sources"
 ],
 [
  "模型中心线",
  "Model centerline"
 ],
 [
  "各段",
  "Segments"
 ],
 [
  "总长",
  "Total length"
 ],
 [
  "示例",
  "Example"
 ],
 [
  "BBS 外包",
  "BBS outside dimensions"
 ],
 [
  "模型中心线长度",
  "Model centerline length"
 ],
 [
  "编号 ",
  "Marks "
 ],
 [
  "净保护层",
  "Clear cover"
 ],
 [
  "净距不足 1 mm",
  "Clearance below 1 mm"
 ]
];
 const exact=new Map();
 for(const [key,value] of shared){
  for(const [zh,en] of cfg.dictionary[key] || []) exact.set(zh.replaceAll('{date}',cfg.date),en.replaceAll('{date}',cfg.date));
  exact.set(key,value);
 }
 for(const [zh,en] of cfg.dictionary.$end || []) exact.set(zh,en);
 const patterns=[...(cfg.features.flatEnds?[[/ 根 \/ 1 套（三条沟）/g,' bars per set (3 trenches)'],[/底板横筋与外墙竖筋（U 形，B1）/g,'Base B1 & outer wall U-bars']]:[]),[/保护层或边界异常，见审计报告/g,'Cover or boundary issue. See the audit report.'],
 [/净保护层不足 35 mm (\d+) 根 · 重叠 (\d+) 对 · 净距 0–1 mm (\d+) 对/g,'$1 bars below 35 mm clear cover · $2 overlapping pairs · $3 pairs with 0–1 mm clearance'],
 [/^编号 (\d+) · 模型 (\d+) 根$/,'$1 marks · $2 modeled bars'],
 [/模型中心线长度/g,'Model centerline length'],[/各折点中心 Z：/g,'Bend center elevations Z: '],
 [/模型中心线/g,'Model centerline'],[/共 (\d+) 根/g,'$1 bars'],[/各段/g,'Segments'],[/总长/g,'Total length'],
 [/重叠/g,'Overlaps'],[/BBS 外包/g,'BBS outside dimensions'],[/模型 (\d+) 根/g,'$1 modeled bars'],
 [/有位置、保护层或净距提示。/g,'Position, cover or clearance warning.'],
 [/^法向 (.)，位置 (.*?) mm；(.*?)。剖切图仅在本次打开期间保留；不是已审核施工详图。$/,'Normal $1, position $2 mm; $3. Available only while this page is open.'],
 [/薄层厚 (.*?) mm/g,'slice thickness $1 mm'],[/保留半空间/g,'half-space'],[/已取 (\d+) 点，请取下一点。/g,'$1 point(s) selected. Pick the next point.'],
 [/已选 (\d+) 组/g,'$1 groups selected'],
 [/根\/座/g,' bars on this side'],[/ 座 = /g,' foundations = '],[/ 根(?=\s|。|$)/g,' bars'],
 [/BBS 行 (\d+)/g,'BBS row $1'],[/BBS 第 (\d+) 行，单根 (.*?) mm。/g,'BBS row $1, $2 mm per bar. '],
 [/BBS 总长/g,'BBS total length'],[/；模型/g,'; model'],[/Shape 各段合计/g,'shape segment sum'],
 [/根安装对象/g,' modeled bars'],[/共 (\d+) 根/g,'$1 bars'],[/（(\d+)组）/g,' ($1 groups)'],
 [/模型间距/g,'Model spacing'],[/根 \/ 单基础/g,' bars on this side'],[/第 (\d+) 根各直段（首尾含折段）/g,'Bar $1 segments (including end bends)'],
 [/各直段（首尾含折段）/g,'Segments (including end bends)'],[/第 (\d+) 根中心线长度/g,'Bar $1 centerline length'],
 [/净距不足 1 mm：/g,'Clearance below 1 mm: '],[/重叠 (?=\d)/g,'overlap '],[/净距 (?=\d)/g,'clearance '],
 [/模型/g,'Model'],[/剖切/g,'Section'],[/保护层/g,'Cover'],[/；/g,'; '],[/。/g,'. '],[/，/g,', '],[/～/g,'–']
 ];
 function translate(str) {
  const key=str.trim();
  if(exact.has(key))return str.replace(key,exact.get(key));
  let result=str;
  if(cfg.features.setQuantities)for(const [ch,en] of [...exact].filter(([k])=>/[，～]/.test(k)).sort((a,b)=>b[0].length-a[0].length))result=result.replaceAll(ch,en);
  for(const [pattern,value] of patterns)result=result.replace(pattern,value);
  for(const [ch,en] of [...exact].sort((a,b)=>b[0].length-a[0].length))result=result.replaceAll(ch,en);
  return result;
 }
 let language='en';
 const source=new WeakMap(), attrs=new WeakMap(), names=['aria-label','title','placeholder'];
 function update(el){
  if(el.nodeType===Node.TEXT_NODE){
   if(el.parentElement?.closest('script,style,#language'))return;
   const state=source.get(el),value=el.nodeValue;
   const original=state&&state.rendered===value?state.original:value;
   const rendered=language==='en'?translate(original):original;
   source.set(el,{original,rendered});
   if(value!==rendered)el.nodeValue=rendered;
   return;
  }
  if(el.nodeType!==Node.ELEMENT_NODE||el.matches('script,style,#language'))return;
  const state=attrs.get(el)||{};
  for(const name of names){
   if(!el.hasAttribute(name))continue;
   const value=el.getAttribute(name);
   const original=state[name]?.rendered===value?state[name].original:value;
   const rendered=language==='en'?translate(original):original;
   state[name]={original,rendered};
   if(value!==rendered)el.setAttribute(name,rendered);
  }
  attrs.set(el,state);
  for(const child of el.childNodes)update(child);
 }
 const select=document.getElementById('language');
 const apply=()=>{document.documentElement.lang=language==='en'?'en':'zh-CN';select.value=language;update(document.documentElement);};
 select.onchange=()=>{
  const popup=document.getElementById('selectionCount');
  const expanded=popup.classList.contains('is-expanded');
  language=select.value;
  schedule();
  apply();
  if(!popup.hidden&&markField.value){
   inspectSelection();
   if(expanded)popup.querySelector('.selection-toggle')?.click();
  }
 };
 apply();
 const label=document.getElementById('languageLabel');
 const alignLabel=()=>{
  label.style.transform='';
  const labelBox=label.getBoundingClientRect(), selectBox=select.getBoundingClientRect();
  if(Math.abs(labelBox.top+labelBox.height/2-selectBox.top-selectBox.height/2)<3)
   label.style.transform='translateX('+Math.max(0,selectBox.left-labelBox.right-8)+'px)';
 };
 if(typeof ResizeObserver==='function'){
 const observer=new ResizeObserver(alignLabel);
 observer.observe(select.closest('header'));
 observer.observe(label);
 observer.observe(select);
 }
 window.addEventListener('pageshow',event=>{if(event.persisted)location.reload();else apply();});
 new MutationObserver(records=>{
  for(const record of records){
   if(record.type==='childList')for(const child of record.addedNodes)update(child);
   else update(record.target);
  }
 }).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:names});
})();
