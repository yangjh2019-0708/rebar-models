(() => {
 const exact = new Map([
 ["查看 BBS PDF","View BBS PDF"],
 ["1B1／1B6、1C1／1C6 的 BBS 外包宽度为 2900 mm，模型中心线间距为 2884 mm，两侧外缘净保护层各 75 mm。","The BBS outer width of 1B1/1B6 and 1C1/1C6 is 2,900 mm. The model centerline spacing is 2,884 mm, with 75 mm clear cover at both sides."],
 ["1B7-1～1B7-7 已按最新版 BBS 加长水平段，两组基础的底部水平投影重合约 983 mm。上端连接待复核。","The latest BBS lengthens the horizontal legs of 1B7-1 to 1B7-7. Projected lower overlap is approximately 983 mm in both foundation variants. The upper connection remains for review."],
 ["水平段 2005～2755 mm，按最新版 BBS。","Horizontal legs: 2,005–2,755 mm as scheduled."],
 ["1B1／1B6、1C1／1C6 的横段按料表为 2900 mm。净保护层以模型实测及图纸要求复核。","The scheduled transverse legs of 1B1/1B6 and 1C1/1C6 are 2,900 mm. Check clear cover in the model against the drawing."],
 ["1114-2 模型范围","1114-2 model scope"],
 ["1B6-1～1B6-7 每个编号左右各 1 根。","One bar at each side for every mark from 1B6-1 to 1B6-7."],
 ["· R00 复核版", "· R00 Review"],
 ["DG 4 / 7 · R00 复核版", "DG 4 / 7 · R00 Review"],
 ["仅供复核。依据 Rev.01 第 04 张试排，原图状态为 Issued for Review。", "For review. Layout follows Rev.01, Sheet 04, marked Issued for Review."],
 ["井坑及 500 × 350 mm 边梁靠 C–D 侧。边梁箍筋 T10@150。钢筋数量按单座显示，Excel 按两座汇总。", "The pit and 500 × 350 mm edge beam are on side C–D. Beam links are T10 at 150 mm. Model quantities are per foundation. The Excel schedule totals both foundations."],
 ["1B6／1B7 下端已按水平投影搭接调整。1B7 与 1C1／1C6 的上端连接、井壁收口及马凳现场布置待核对。", "The lower 1B6 and 1B7 legs have been adjusted for horizontal lap. Review the upper 1B7 connection to 1C1 and 1C6, pit-wall closures, and chair placement."],
 ["第 7 条注明基础保护层 75 mm，面层及边梁暂沿用 40 mm 试排。搭接、保护层及标红的净距问题须复核后再下料。", "Note 7 specifies 75 mm foundation cover. The trial uses 40 mm at the top layer and edge beam. Verify laps, cover and highlighted clearance issues before fabrication."],
 ["有位置、保护层或净距提示。", "Position, cover or clearance warning."],
 ["马镫筋按要求排除。", "Chair bars are excluded from the 3D model."],
 ["模型工具","Model tools"],
 ["视图","Views"],
 ["图层","Layers"],
 ["框选","Box select"],
 ["测量","Measure"],
 ["完成","Done"],
 ["框选方式","Box selection mode"],
 ["新选","Replace"],
 ["加选","Add"],
 ["减选","Remove"],
 ["单指拖框。向右只选框内，向左包含相交。","Drag with one finger. Rightward selects enclosed bars, leftward includes crossing bars."],
 ["取消选择","Clear selection"],
 ["全选","Select all"],
 ["反选（全不选）","Clear all"],
 ["左键拖动框选 · 中键拖动平移 · Shift + 中键在三维中旋转 · 滚轮以指针为中心缩放","Left-drag to box select · Middle-drag to pan · Shift + middle-drag to orbit in 3D · Scroll to zoom at the pointer"],
 ["点击钢筋选择同编号整组。左键从左往右全包围框选，从右往左交叉框选。Ctrl 加选，Shift 减选，Esc 或空白处右键取消。","Click a bar to select its mark group. Drag left to right to select enclosed bars or right to left to include crossing bars. Ctrl adds, Shift removes, and Esc or right-clicking empty space clears."],
 ["保护层按混凝土面至最外层钢筋外缘的净距计算。顶面 40 mm，底面和侧面 75 mm。1D1A 与 1D4 的竖段均为 1730 mm，中心标高 −67 至 −1797 mm。两组各向井坑内移 20 mm，竖段距井壁净距为 55 mm。","Clear cover is measured to the outer bar surface: 40 mm at the top and 75 mm at the bottom and sides. Both vertical legs are 1,730 mm with centerline elevations −67 to −1,797 mm. Both groups move 20 mm toward the pit; the vertical legs have 55 mm clear cover at the pit wall."],
 ["保护层按混凝土面至最外层钢筋外缘的净距计算。顶面 40 mm，底面和侧面 75 mm。1D1A 与 1D4 的竖段均为 1730 mm。1D1A 中心标高 −67 至 −1797 mm，1D4 为 −87 至 −1817 mm。","Clear cover is measured from the concrete face to the outer bar surface: 40 mm at the top and 75 mm at the bottom and sides. Both vertical legs are 1,730 mm. Centerline elevations: 1D1A −67 to −1,797 mm; 1D4 −87 to −1,817 mm."],
 ["测试版","Review build"],["本版 BBS 适用于 DG 1、2、3、5、6。马镫筋 1H1 已排除。1F6-1～8 按原 BBS 尺寸试排，每个标高左右各 1 根。","BBS applies to DG 1, 2, 3, 5 and 6. Chair bars 1H1 are excluded. 1F6-1–8 use BBS dimensions, one bar per side at each level."],
 ['尺寸','Dimensions'],['收起','Collapse'],
 ['语言切换','Language'],['下载BBS','Download BBS'],
 ['BESS 柴发基础 · 钢筋三维模型','BESS Diesel Generator Foundation · 3D Rebar Model'],
 ['BESS 柴发基础钢筋三维模型','BESS Diesel Generator Foundation Rebar'],
 ['柴发基础类型','Foundation type'],['可旋转三维模型','Interactive 3D model'],
 ['钢筋模型。方向键旋转，加减键缩放，Home 当前视图复位。','Rebar model. Use arrow keys to rotate, + and − to zoom, and Home to reset the view.'],
 ['结构图','Structural drawing'],['几何单位 mm','Units: mm'],
 ['轴测','Isometric'],['俯视','Plan'],['纵向','Longitudinal'],['横向','Transverse'],
 ['方向视图','View direction'],['前视','Front'],['后视','Rear'],['左视','Left'],['右视','Right'],['仰视','Underside'],['沿','Along'],
 ['缩小','Zoom out'],['放大','Zoom in'],['复位','Reset'],['下载 BBS','Download BBS'],['试排','Trial layout'],
 ['平面测量','Planar measurement'],['请先切换到剖面或正投影视图','Switch to a section or orthographic view.'],
 ['测量 · 关闭','Measure · Off'],['线性距离','Linear distance'],['对齐距离','Aligned distance'],['角度','Angle'],['清除测量','Clear measurement'],
 ['三维拖动旋转；剖面拖动平移 · 双指捏合或滚轮缩放 · 点击“三维视图”恢复旋转 · 点击钢筋查看所在组','Drag to rotate in 3D or pan in sections · Pinch or scroll to zoom · Select Isometric to rotate again · Click a bar to inspect its group'],
 ['显示图层','Layers'],['分层展开','Explode layers'],['展开只改变显示位置。','Exploding layers offsets their display positions.'],
 ['按钢筋编号筛选','Filter by bar mark'],['全部编号','All bar marks'],['取消选择 · Esc','Clear selection · Esc'],['恢复隐藏钢筋','Restore hidden groups'],
 ['点击任意钢筋选择同编号整组；Esc 或空白处右键取消选择。右键拖动平移。','Click a bar to select its group. Press Esc or right-click empty space to clear. Right-drag to pan.'],
 ['显示方式','Display mode'],['高亮选中，其他变灰','Highlight selection, dim others'],['只显示选中','Selection only'],
 ['自定义剖切 · mm','Custom section · mm'],['启用剖切','Enable section'],['法向轴','Normal axis'],['横剖','Cross section'],['纵剖','Longitudinal section'],['水平剖','Horizontal section'],
 ['显示范围','Section extent'],['薄层剖切','Slice'],['保留 ≤ 位置','Keep ≤ position'],['保留 ≥ 位置','Keep ≥ position'],['位置','Position'],['薄层厚度','Slice thickness'],['剖切位置','Section position'],
 ['正对剖面','Face section'],['取消剖切','Clear section'],['剖切图名称','Section name'],['例如：坑中纵剖','e.g. Pit longitudinal section'],
 ['新增剖切图','Save section'],['已保存剖切图','Saved sections'],['选择已保存剖切图','Select a saved section'],['删除','Delete'],
 ['剖切位置以模型原点计；剖切图仅在本次打开期间保留。截面显示薄层内钢筋投影，不等同于出图详图。','Section coordinates are relative to the model origin. Sections exist only while this page is open. Slice views project the bars within the slice.'],
 ['BBS 编号对照 · 点击定位','BBS audit · Click to locate'],['含未建模与合并项，避免把缺项误认为已完成。数量为单座基础。','Includes excluded and merged marks. Quantities are per foundation.'],
 ['平面朝向与标高基准','Orientation and elevations'],['保护层与钢筋净距','Concrete cover and bar clearance'],['整根警示着色','Color bars with warnings'],
 ['选择 Bar Mark，或点击模型中的单根钢筋。','Select a bar mark or click a bar in the model.'],
 ['图纸核对事项','Drawing notes'],['模型范围','Model scope'],['钢筋组操作','Bar group actions'],['隐藏该组钢筋','Hide group'],['修改颜色','Change color'],['钢筋组颜色','Bar group color'],['恢复默认颜色','Restore default color'],
 ['混凝土轮廓','Concrete outline'],['平台、斜坡、下沉槽及边梁轮廓。','Platform, slopes, pit and edge beam.'],
 ['Ø16@150，平台纵筋、槽壁下弯筋、槽底面筋。','Ø16 at 150 mm: longitudinal platform bars, downturned pit wall bars and pit floor top bars.'],
 ['Ø16@150，横向分区排布，含槽内侧折弯及过渡变长组。','Ø16 at 150 mm: zoned transverse bars, including pit bends and tapered groups.'],
 ['Ø16@150，横向底筋随底面坡度和槽底高程变化。','Ø16 at 150 mm: transverse bottom bars follow the underside slopes and pit floor.'],
 ['Ø16@150，纵向平台底筋、随坡折弯筋及外侧变长组。','Ø16 at 150 mm: longitudinal platform bars, sloped bends and outer tapered bars.'],
 ['水平段 1900 mm，试排。','1,900 mm horizontal leg, trial layout.'],['按 C 段建议值试排，7 根/座。','Trial layout using suggested C segments, 7 bars per foundation.'],
 ['坑底外侧水平渐变筋','Outer pit floor tapered horizontal bars'],['坑内水平筋','Pit horizontal bars'],
 ['T12，左右对称。1F6-1 固定标高，1F6-7 按斜面净保护层 75 mm 定位，中间等分。','T12, symmetric. 1F6-1 is fixed. 1F6-7 is set to 75 mm clear cover at the slope; intermediate levels are equally spaced.'],
 ['T12 放在侧边竖筋内侧，按 1114-01 编号和长度布置。','T12 bars inside the side vertical bars, per 1114-01 marks and lengths.'],
 ['边梁上、下各 4Ø16，箍筋采用结构图 Ø10@150。','Four Ø16 bars at top and bottom of edge beam; Ø10 links at 150 mm per structural drawing.'],
 ['面筋','Top bars'],['底筋','Bottom bars'],['渐变组合','Tapered group'],['侧面筋','Side-face bars'],['边梁纵筋及箍筋','Edge beam bars and links'],['单看','Isolate'],
 ['马镫筋按要求排除。','Chair bars excluded.'],['1114-01 标黄，待确认，已排除。','Highlighted in 1114-01, excluded pending confirmation.'],
 ['有位置、保护层或净距提示。','Position, cover or clearance warning.'],['未建立独立模型。','No distinct bar modeled.'],
 ['无 BBS 对应记录','No BBS record'],['排除','Excluded'],['BBS 数量公式冲突','BBS quantity mismatch'],['旧示意，非逐编号匹配','Legacy geometry needs mark verification'],
 ['1114-01 不适用于 DG 4 / 7；该视图只显示混凝土。','1114-01 applies to other units. This view shows concrete only.'],
 ['1114-01 不适用于 DG 4 / 7。','1114-01 does not apply to DG 4 / 7.'],
 ['尺寸数量一致','Dimensions and quantities match'],['待核对','Check required'],['未建立独立模型','No distinct bar modeled'],
 ['浏览器不允许持久保存；本次页面内仍可使用。','Browser storage is unavailable. Sections can still be used on this page.'],
 ['井壁侧面净保护层不足 75 mm','Pit side wall cover below 75 mm'],['井后壁净保护层不足 75 mm','Pit rear wall cover below 75 mm'],['外侧净保护层不足 75 mm','Outer side cover below 75 mm'],['底面净保护层不足 75 mm','Underside cover below 75 mm'],['顶面净保护层不足 40 mm','Top cover below 40 mm'],
 ['在当前画面平面取点测量，自动吸附','Measure in the current view plane with snapping'],['三维视角或分层展开时不可测量','Measurement unavailable in isometric or exploded views'],
 ['取点无法确定尺寸，请重新取点。','Cannot determine dimension. Pick points again.'],['请切换到正投影视图，并关闭分层展开。','Switch to an orthographic view and close the exploded view.'],
 ['依次点第一条边、角顶点、第二条边。','Pick the first leg, vertex and second leg.'],['在当前画面取两个点，测量两点间平面距离；方框表示已吸附。','Pick two points in this view plane. A square indicates snapping.'],
 ['A–A 方向 · 槽口中段范围','A–A · Central portion of pit'],['B–B 方向 · 槽口中段','B–B · Mid-pit'],['俯视 · 长边 X','Plan · Long axis X'],['轴测 · X 长向 / Y 短向 / Z 标高','Isometric · X length / Y width / Z elevation'],
 ['分层展开，非实际标高','Exploded display elevations'],['钢筋形状及各段长度，单位毫米','Bar shape and segment lengths in mm'],
 ['已按 BBS Shape 分段尺寸试装（总长冲突另列）。','Trial layout follows BBS shape segments. Overall length discrepancies are listed separately.'],
 ['当前保留原模型，尺寸或安装对应待核。','Original geometry retained pending dimension or placement review.']
 ]);
 for(const [key,value] of Object.entries({"平面外轮廓 12,600 × 3,050。主平台厚 700。下沉 1,350，槽底厚 550。槽口平面 2,000 × 1,050。边梁 500 × 350。":"Overall plan 12,600 × 3,050. Main platform thickness 700. Pit drop 1,350 and floor thickness 550. Pit opening 2,000 × 1,050. Edge beam 500 × 350.","边梁箍筋按结构图 Ø10@150 显示。深化图标 T10@150。":"Edge beam links: Ø10 at 150 mm per structural drawing, marked T10 at 150 mm in the detailing drawing.","结构图斜坡与槽壁的标注包括 900、750 和 425。深化图中局部几何与标注有差别，例如斜坡连接处量得约 729。弯折、搭接与变长筋需结合正式图和翻样复核。":"Drawing dimensions at slopes and pit walls include 900, 750 and 425 mm. Some detailing geometry differs from labels; one slope junction measures about 729 mm. Check bends, laps and tapered bars against the issued drawings and schedules.","V55 试排：1B6-1～7 每个编号左右各 1 根，按斜面位置布置，供模型确认。":"V55 trial: one bar at each side for every mark from 1B6-1 to 1B6-7, positioned along the slope.","本版 BBS 适用于 DG 1、2、3、5、6。1C2A～H 和马镫筋 1H1 已排除。1F6-1～7 按原 BBS 尺寸试排，每个标高左右各 1 根。":"BBS applies to DG 1, 2, 3, 5 and 6. 1C2A–H and chair bars 1H1 are excluded. 1F6-1–7 use original BBS dimensions, one bar per side at each elevation.","1A5 两端 A 各 320 mm，单根 5854 mm。":"1A5: two 320 mm A legs, 5,854 mm per bar.","1B7 试排：底部水平投影重合约 128～878 mm，上部竖向投影重合约 432～433 mm。搭接长度和顶部横向对位待确认。":"1B7 trial: bottom horizontal projected overlap about 128–878 mm and upper vertical projected overlap about 432–433 mm. Lap length and upper alignment are pending confirmation.","井坑侧净保护层 75 mm，1C1／1C6 根数不变。":"75 mm clear cover at the pit sides; 1C1/1C6 quantities retained.","1A3-1～9 按 1114-01 分段长度排列。":"1A3-1–9 follow the 1114-01 segment lengths.","V55 试排，7 个编号，左右各 1 根。":"V55 trial, seven marks, one bar per side for each mark.","T16，9 根/座。":"T16, nine bars per foundation.","按结构图俯视：A 左上、B 右上、C 左下、D 右下。模型原点为 C，X 向右、Y 向上。DG 1/2/3/5/6 的坑口及 500 mm 边梁靠 A–B 边（上侧）；DG 4/7 靠 C–D 边（下侧）。两类沿宽度方向镜像；B–B 按各自剖视箭头显示，因此剖面外观可相同。":"In plan, A is upper left, B upper right, C lower left and D lower right. C is the origin; X points right and Y up. The pit opening and 500 mm edge beam are on A–B for DG 1/2/3/5/6 and on C–D for DG 4/7. The two variants are mirrored across the width.","Z=0 为基础平台混凝土顶面；坑内顶面 Z=−1350。平端长向 T1 水平主段中心 Z=−64，短向 T2 为 −48；坑底对应为 −1398 / −1414。16 mm 高差是双向 T16 叠放。弯钩及下翻段不强行拉平。原点 (0,0,0) 位于平台外角，X 长向、Y 宽向、Z 向上。分层展开时不用于标高判断。":"Z = 0 is the platform top and the top of the pit floor is Z = −1350. Main T1 and T2 centerlines are −64 and −48 at the platform, and −1398 and −1414 at the pit floor. The 16 mm difference is due to the two layers of T16 bars. Exploded views offset display positions.","保护层按混凝土面至最外层钢筋外缘的净距计算。顶面 40 mm，底面和侧面 75 mm。1D1A／1D4 竖段 1750 mm，中心标高 −67 至 −1817 mm，上横段为内层。":"Cover is measured from the concrete face to the outer bar surface: 40 mm at the top and 75 mm at bottom and sides. 1D1A/1D4 have a 1750 mm vertical leg, center elevations −67 to −1817 mm, with the upper horizontal leg in the inner layer.","随坡钢筋按混凝土斜边的 41°（相对竖直）布置。1D3 坑底面筋按 BBS 的 320 + 3500 + 320 mm 试装，重点复核两端与坡面筋的衔接。钢筋分组、端头和变长筋用于观察空间走向，示意根数与间距以正式翻样复核为准。边梁纵筋锚入平台的长度、马凳与现场收口待复核。马凳图注间距 1 m，形状和高度待定。":"Sloping bars follow the concrete slope, 41° to vertical. 1D3 uses 320 + 3500 + 320 mm. Check its junctions with sloping bars, and verify laps, anchorage and site closures against the issued details. Chair bar shape and height are pending."}))exact.set(key,value);
 const patterns=[
 [/；模型按 BBS 尺寸计 /g,"; model using BBS dimensions "],
 [/横段为外包宽度，中心线间距 /g,"Transverse leg uses outer width. Centerline spacing: "],
 [/净距按钢筋直径及实际坐标核对。/g,'Clearance is checked using bar diameters and model coordinates. '],
 [/有位置、保护层或净距提示。/g,'Position, cover or clearance warning.'],
 [/马镫筋按要求排除。/g,'Chair bars are excluded from the 3D model.'],
 [/^逐项核对 (\d+) 个 BBS 记录：(\d+) 项的根数、直径及分段\/总长一致；(\d+) 项未通过。尺寸一致不代表安装位置或净距通过。$/,'BBS audit: $2 of $1 marks match in count, diameter and segment/total length. $3 need review. Placement and clearance are checked separately.'],
 [/^模型中没有 BBS 直接对应的旧示意组：(.*?)。不得作为已完成的加工件对应。$/,'Legacy groups without a direct BBS match: $1. Fabrication matches are pending.'],
 [/^法向 (.)，位置 (.*?) mm；(.*?)。剖切图仅在本次打开期间保留；不是已审核施工详图。$/,'Normal $1, position $2 mm; $3. Available only while this page is open.'],
 [/薄层厚 (.*?) mm/g,'slice thickness $1 mm'],[/保留半空间/g,'half-space'],[/已取 (\d+) 点，请取下一点。/g,'$1 point(s) selected. Pick the next point.'],
 [/已选 (\d+) 组/g,'$1 groups selected'],
 [/根\/座/g,' bars per foundation'],[/ 座 = /g,' foundations = '],[/ 根(?=\s|。|$)/g,' bars'],
 [/BBS 行 (\d+)/g,'BBS row $1'],[/BBS 第 (\d+) 行，单根 (.*?) mm。/g,'BBS row $1, $2 mm per bar. '],
 [/BBS 总长/g,'BBS total length'],[/；模型/g,'; model'],[/Shape 各段合计/g,'shape segment sum'],
 [/根安装对象/g,' modeled bars'],[/共 (\d+) 根/g,'$1 bars'],[/（(\d+)组）/g,' ($1 groups)'],
 [/模型间距/g,'Model spacing'],[/根 \/ 单基础/g,' bars per foundation'],[/第 (\d+) 根各直段（首尾含折段）/g,'Bar $1 segments (including end bends)'],
 [/各直段（首尾含折段）/g,'Segments (including end bends)'],[/第 (\d+) 根中心线长度/g,'Bar $1 centerline length'],
 [/模型中心线长度/g,'Model centerline length'],[/各折点中心 Z：/g,'Bend center elevations Z: '],[/（平台顶为 0）/g,' (platform top at 0)'],
 [/加工编号/g,'Fabrication mark'],[/各段/g,'Segments'],[/总长/g,'Total length'],[/示例/g,'Example'],
 [/净距不足 1 mm：/g,'Clearance below 1 mm: '],[/重叠 (?=\d)/g,'overlap '],[/净距 (?=\d)/g,'clearance '],
 [/按钢筋直径核对外表面，最小净距 1 mm。1B6、1B1 与 1C6、1C1 同侧相向端钩已横向错开，按实际坐标检查。/g,'Clearance is checked between bar surfaces with a 1 mm minimum. Opposing hooks are checked at their modeled coordinates. '],
 [/当前仍有 (\d+) 对重叠、(\d+) 对净距不足，可开启整根警示查看。/g,'$1 overlaps and $2 clearance warnings. Enable warning colors to inspect them.'],[/当前已建模钢筋通过净距核对。/g,'Modeled bars pass the clearance check.'],
 [/模型/g,'Model'],[/剖切/g,'Section'],[/保护层/g,'Cover'],[/；/g,'; '],[/。/g,'. '],[/，/g,', '],[/～/g,'–']
 ];
 function translate(str) {
  const key=str.trim();
  if(exact.has(key))return str.replace(key,exact.get(key));
  let result=str;
  for(const [pattern,value] of patterns)result=result.replace(pattern,value);
  for(const [ch,en] of [...exact].sort((a,b)=>b[0].length-a[0].length))result=result.replaceAll(ch,en);
  return result;
 }
 let language='en';
 try{ for(const key of ['dg-language','dg-sections-v5','dg-sections-v10'])localStorage.removeItem(key); }catch{}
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
 select.onchange=()=>{language=select.value;apply();};
 apply();
 const label=document.getElementById('languageLabel');
 const alignLabel=()=>{
  label.style.transform='';
  const labelBox=label.getBoundingClientRect(), selectBox=select.getBoundingClientRect();
  if(Math.abs(labelBox.top+labelBox.height/2-selectBox.top-selectBox.height/2)<3)
   label.style.transform='translateX('+Math.max(0,selectBox.left-labelBox.right-8)+'px)';
 };
 const observer=new ResizeObserver(alignLabel);
 observer.observe(select.closest('header'));
 observer.observe(label);
 observer.observe(select);
 window.addEventListener('pageshow',event=>{if(event.persisted)location.reload();else apply();});
 new MutationObserver(records=>{
  for(const record of records){
   if(record.type==='childList')for(const child of record.addedNodes)update(child);
   else update(record.target);
  }
 }).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:names});
})();
