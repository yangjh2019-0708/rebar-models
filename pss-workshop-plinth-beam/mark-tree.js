/* Display the BBS in schedule order while reusing each viewer's layer controls. */
window.RebarMarkTree = (() => {
 const phrase = (en, zh) => document.documentElement.lang === 'en' ? en : zh;
 const fmt = new Intl.NumberFormat('en', {maximumFractionDigits: 1});
 const make = (tag, className, text) => {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  if (tag === 'button') node.type = 'button';
  return node;
 };
 const count = (n, en, zh) => fmt.format(n) + phrase(' ' + en, ' ' + zh);

 function install(adapter, select) {
  // Per-model tree options (beam models: rebar-tree-grouping 2026-12-12).
  const opt = window.rebarTreeOptions || {};
  const layers = document.getElementById('layers');
  const title = document.querySelector('aside h2');
  const source = adapter.list;
  const {field, search} = adapter;
  const list = make('div', 'mark-tree');
  list.id = 'markTree';
  layers.before(list);
  const searchLabel = search.labels?.[0];
  if (searchLabel) searchLabel.hidden = true;
  title.after(search.closest('.nav-search'));
  layers.hidden = true;
  source.hidden = true;
  const open = new Map();
  const aliases = new Map();
  const rank = new Map();
  let groups = [], entries = [], signature, markListRoot;
  const canonical = key => aliases.get(key) || key;
  const position = key => rank.get(canonical(key)) ??
   Math.min(...adapter.members(key).map(mark => rank.get(canonical(mark)) ?? Infinity), Infinity);
  const order = keys => [...keys].sort((a,b) => position(a) - position(b));

  const actions = document.querySelector('.layer-actions');
  const all = document.getElementById('layersAll');
  const none = document.getElementById('layersNone');
  const invert = document.getElementById('layersInvert');
  const missing = adapter.layersNoneInverts ? 'none' : document.getElementById('layersInvert') ? '' : 'invert';
  const bulk = missing ? make('button', 'tree-layer-action') : null;
  if (bulk) {
   bulk.onclick = () => {
    const inputs = [...layers.querySelectorAll('.layer input')];
    for (const input of inputs) {
     const live = layers.querySelector('[data-layer="' + CSS.escape(input.closest('.layer').dataset.layer) + '"] input');
     if (missing === 'invert' || live.checked) live.click();
    }
    syncControls();
   };
   actions.append(bulk);
  }
  if (opt.stickyTools) {
   // Keep search, concrete toggle, bulk actions and the type strip in view while the tree scrolls.
   const sticky = make('div', 'tree-sticky');
   const searchBlock = search.closest('.nav-search');
   searchBlock.before(sticky);
   sticky.append(searchBlock);
   if (opt.markSelectTop) {
    // User 2026-12-12: the Bar Mark dropdown sits where the search box was; search stays beside it.
    // Moved after load so presentation.js can still find the old section when it reorders panels.
    const moveSelect = () => {
     const label = document.querySelector('label[for="' + field.id + '"]');
     if (label) label.hidden = true;
     searchBlock.prepend(field);
     searchBlock.classList.add('nav-search-with-select');
     field.style.width = '';
     field.title = phrase('Pick a bar mark', '选择钢筋编号');
    };
    if (document.readyState === 'complete') moveSelect();
    else window.addEventListener('load', moveSelect, {once: true});
   }
  }

  // arrowSelects (2026-12-12): the arrow opens the group AND selects it; the name only selects.
  const quiet = {scroll: false};
  function disclosure(parent, body, key, name, defaultOpen = false, onOpen = null) {
   const arrow = make('button', 'tree-expand');
   const set = expanded => {
    body.hidden = !expanded;
    arrow.textContent = expanded ? '▾' : '▸';
    arrow.setAttribute('aria-expanded', String(expanded));
   };
   const reset = () => set(open.get(key) ?? defaultOpen);
   const selecting = opt.arrowSelects && onOpen;
   arrow.setAttribute('aria-label', (selecting ? phrase('Expand and select ', '展开并选中 ') : phrase('Expand or collapse ', '展开或收起 ')) + name);
   if (selecting) arrow.title = phrase('Expand and select', '展开并选中');
   arrow.onclick = () => {
    const opening = body.hidden;
    open.set(key, opening); reset();
    if (opening && selecting) onOpen();
   };
   arrow.treeOpen = () => { open.set(key, true); reset(); };
   parent.append(arrow);
   reset();
   return {set, reset};
  }

  function addMark(parent, entry) {
   const {mark, data} = entry;
   const row = make('div', 'audit-row tree-mark');
   row.dataset.bbsMark = mark;
   if (data.bars.length) row.dataset.navMark = mark;
   const button = make('button', 'tree-mark-name', mark);
   button.disabled = !data.bars.length;
   const size = data.dims?.map(value => fmt.format(value)).join(' / ');
   const qty = data.count != null ? (opt.compactMarks
    ? (data.members > 1 ? data.count + '×' + data.members : data.count) + phrase(' bars', ' 根')
    : 'BBS ' + data.count + ' × ' + (data.members ?? 1)) : '';
   const dia = opt.compactMarks && data.bars.length ? adapter.info?.(data.bars[0])?.dia : null;
   const detail = [dia && 'Ø' + dia, qty, size && size + (opt.compactMarks ? '' : ' mm'), !data.bars.length && phrase('No model bars', '无模型钢筋')];
   const text = detail.filter(Boolean).join(' · ');
   const small = make('small', 'tree-mark-detail', text);
   if (opt.compactMarks) { small.title = text + (size ? ' mm' : ''); row.classList.add('tree-mark-compact'); }
   row.append(button, small);
   parent.append(row);
   entry.row = row;
  }

  function addCategory(parent, section, items, native, key) {
   const id = items[0]?.layer ?? key;
   const label = native?.querySelector('label');
   const name = label?.textContent.trim() || phrase('Schedule only', '仅料表');
   const category = make('div', 'tree-category');
   category.dataset.treeLayer = id;
   const header = make('div', 'tree-category-row');
   const body = make('div', 'tree-category-marks');
   const toggle = items.length ? disclosure(header, body, key, name, false, () => select(marks, quiet)) : null;
   const check = make('input', 'tree-visibility');
   check.type = 'checkbox';
   check.setAttribute('aria-label', phrase('Show ', '显示 ') + name);
   const swatch = make('i', 'swatch');
   swatch.style.background = label?.querySelector('.swatch')?.style.background || '';
   const title = make('button', 'tree-category-name', name);
   const marks = items.filter(item => item.data.bars.length).map(item => item.mark);
   title.disabled = !marks.length;
   title.onclick = () => select(marks, opt.arrowSelects ? quiet : undefined);
   if (opt.arrowSelects) title.title = phrase('Select only (stays collapsed)', '只选中，不展开');
   const bars = new Set(items.flatMap(item => item.data.bars));
   const controls = native && !(opt.typeBar && section);
   if (controls) header.append(check, swatch);
   else if (native) { header.append(swatch); header.classList.add('tree-category-plain'); }
   header.append(title);
   const solo = make('button', 'solo', phrase('Solo', '单看'));
   if (controls) header.append(solo);
   if (items.length) header.append(make('small', 'tree-count',
    count(items.length, 'marks', '个编号') + ' · ' + count(bars.size, 'bars', '根')));
   category.append(header, body);
   parent.append(category);
   check.onchange = () => setLayer(id, check.checked);
   solo.onclick = () => {
    layers.querySelector('[data-layer="' + CSS.escape(id) + '"] .solo')?.click();
    syncControls();
   };

   const series = [];
   for (let start = 0; start < items.length;) {
    const first = items[start];
    let end = start + 1;
    while (first.series && items[end]?.series === first.series) end++;
    const group = items.slice(start, end);
    if (group.length > 1) {
     const container = make('div', 'tree-series');
     const bar = make('div', 'tree-series-heading');
     const members = make('div', 'tree-series-marks');
     const suffix = item => item.mark.slice(first.series.length).replace(/^-/, '');
     const label = first.series + ' (' + suffix(first) + '–' + suffix(group.at(-1)) + ')';
     const groupMarks = group.filter(item => item.data.bars.length).map(item => item.mark);
     const expand = disclosure(bar, members, key + '/' + first.series, label, false, () => select(groupMarks, quiet));
     const choose = make('button', 'tree-series-name', label);
     choose.onclick = () => select(groupMarks, opt.arrowSelects ? quiet : undefined);
     bar.append(choose);
     container.append(bar, members);
     body.append(container);
     for (const item of group) addMark(members, item);
     series.push({container, expand, items: group});
    } else addMark(body, first);
    start = end;
   }
   groups.push({id, category, section, items, series, toggle, check, solo});
  }

  function setLayer(id, visible) {
   const input = layers.querySelector('[data-layer="' + CSS.escape(id) + '"] input');
   if (!visible) {
    const current = [...adapter.selected()];
    const retained = current.filter(mark => !adapter.bars(mark).some(bar => adapter.layerOf(bar) === id));
    if (retained.length !== current.length) select(retained, {jump:false, close:false, scroll:false});
   }
   if (input && input.checked !== visible) input.click();
   syncControls();
  }

  // Global "show / hide by bar type" strip: one row per native layer.
  let typeBar = null, typeRows = [];
  function buildTypeBar(native) {
   if (!opt.typeBar) return;
   if (!typeBar) {
    typeBar = make('div', 'tree-types');
    actions ? actions.after(typeBar) : list.before(typeBar);
   }
   typeBar.replaceChildren(make('div', 'tree-types-title', phrase('Show / hide by type', '按类型显示 / 隐藏')));
   typeRows = [];
   for (const [id, row] of native) {
    const label = row.querySelector('label');
    const name = label?.textContent.trim() || id;
    const item = make('div', 'tree-type');
    const eye = make('label', 'tree-eye');
    const check = make('input', 'tree-visibility');
    check.type = 'checkbox';
    check.setAttribute('aria-label', phrase('Show ', '显示 ') + name);
    check.onchange = () => setLayer(id, check.checked);
    eye.append(check, make('span', 'tree-eye-icon'));
    const swatch = make('i', 'swatch');
    swatch.style.background = label?.querySelector('.swatch')?.style.background || '';
    const solo = make('button', 'solo', phrase('Solo', '单看'));
    solo.onclick = () => { row.querySelector('.solo')?.click(); syncControls(); };
    item.append(eye, swatch, make('span', 'tree-type-name', name), solo);
    typeBar.append(item);
    typeRows.push({id, check, solo});
   }
  }

  // Sticky footer with the current selection.
  let selBar = null;
  function buildSelectionBar() {
   if (!opt.selectionBar || selBar) return;
   selBar = make('div', 'tree-selbar');
   const text = make('span', 'tree-selbar-text');
   const only = make('button', 'tree-selbar-only');
   const clear = make('button', 'tree-selbar-clear');
   const focus = document.getElementById('focusMode');
   only.onclick = () => {
    if (!focus) return;
    focus.value = focus.value === 'only' ? 'dim' : 'only';
    focus.dispatchEvent(new Event('change', {bubbles: true}));
    paint();
   };
   clear.onclick = () => select([], {jump:false});
   selBar.append(text, make('span', 'tree-selbar-actions'));
   selBar.lastChild.append(only, clear);
   list.after(selBar);
   const kg = (dia, mm) => mm * dia * dia / 162200; // same as the selection popup
   function paint() {
    // Collapsed groups still show whether they hold selected bars.
    for (const node of list.querySelectorAll('.tree-part,.tree-category,.tree-series')) {
     const rows = [...node.querySelectorAll('.tree-mark[data-nav-mark]')];
     const on = rows.filter(row => row.classList.contains('nav-selected')).length;
     node.classList.toggle('tree-sel-all', !!on && on === rows.length);
     node.classList.toggle('tree-sel-some', !!on && on < rows.length);
    }
    const marks = [...list.querySelectorAll('.tree-mark.nav-selected')].map(row => row.dataset.navMark).filter(Boolean);
    selBar.hidden = !marks.length;
    if (!marks.length) return;
    let bars = 0, length = 0, weight = 0;
    for (const mark of new Set(marks)) for (const bar of adapter.bars(mark)) {
     bars++;
     const info = adapter.info?.(bar);
     if (info?.length) { length += info.length; if (info.dia) weight += kg(info.dia, info.length); }
    }
    text.textContent = phrase('Selected ', '已选 ') + count(marks.length, 'marks', '个编号') + ' · ' + count(bars, 'bars', '根')
     + (length ? ' · ' + fmt.format(length / 1000) + ' m' : '') + (weight ? ' · ' + fmt.format(weight) + ' kg' : '');
    only.textContent = focus?.value === 'only' ? phrase('Show all', '恢复全部') : phrase('Only selected', '只看选中');
    clear.textContent = phrase('Clear (Esc)', '清除 (Esc)');
   }
   new MutationObserver(paint).observe(list, {subtree: true, attributes: true, attributeFilter: ['class']});
   focus?.addEventListener('change', paint);
   paint();
  }

  function syncControls() {
   for (const {id, check, solo} of typeRows) {
    const native = layers.querySelector('[data-layer="' + CSS.escape(id) + '"]');
    if (!native) continue;
    check.checked = native.querySelector('input').checked;
    solo.setAttribute('aria-pressed', native.querySelector('.solo')?.getAttribute('aria-pressed') || 'false');
   }
   for (const {id, check, solo} of groups) {
    const native = layers.querySelector('[data-layer="' + CSS.escape(id) + '"]');
    if (!native) continue;
    const input = native.querySelector('input');
    check.checked = input.checked;
    solo.setAttribute('aria-pressed', native.querySelector('.solo').getAttribute('aria-pressed') || 'false');
   }
  }

  function filter() {
   const query = search.value.trim().toUpperCase();
   const sections = new Set(groups.map(group => group.section).filter(Boolean));
   for (const section of sections) section.node.hidden = !!query;
   for (const {category, section, items, series, toggle} of groups) {
    for (const item of items) item.row.hidden = !!query && !item.mark.toUpperCase().includes(query);
    category.hidden = !!query && items.every(item => item.row.hidden);
    if (section && !category.hidden) section.node.hidden = false;
    if (query) {
     toggle?.set(true);
     section?.toggle.set(true);
    } else {
     toggle?.reset();
     section?.toggle.reset();
    }
    for (const subgroup of series) {
     subgroup.container.hidden = subgroup.items.every(item => item.row.hidden);
     if (query) subgroup.expand.set(true);
     else subgroup.expand.reset();
    }
   }
  }

  function refresh() {
   const lang = document.documentElement.lang;
   const name = phrase('Layers & marks', '图层与钢筋编号');
   title.textContent = name;
   if (title.dataset.en) {
    title.dataset.en = 'Layers & marks';
    title.dataset.cn = '图层与钢筋编号';
   }
   search.placeholder = opt.markSelectTop ? phrase('Search', '搜索编号') : phrase('Search bar marks', '搜索钢筋编号');
   search.setAttribute('aria-label', search.placeholder);
   all.textContent = phrase('Select all', '全选');
   none.textContent = adapter.layersNoneInverts ? phrase('Invert', '反选') : phrase('Select none', '全不选');
   if (invert) invert.textContent = phrase('Invert', '反选');
   if (bulk) bulk.textContent = missing === 'none' ? phrase('Select none', '全不选') : phrase('Invert', '反选');
   const native = new Map([...layers.querySelectorAll('.layer')].map(row =>
    [row.dataset.layer || row.querySelector('input').id.slice(7), row]));
   for (const [id, row] of native) row.dataset.layer = id;
   const initial = window.rebarScheduleOrder[adapter.scheduleKey?.() || ''] || [];
   // refreshMarks replaces all options after building each scope or beam.
   // The first option stays in place when we only reorder the marks below.
   const root = field.options[0];
   const nextSignature = JSON.stringify([lang, initial[0], [...native.values()].map(row => row.textContent)]);
   if (markListRoot !== root || signature !== nextSignature) {
    markListRoot = root;
    signature = nextSignature;
    rank.clear();
    aliases.clear();
    const scheduled = new Set(initial.map(([mark]) => mark));
    const scheduledMembers = new Set([...scheduled].flatMap(adapter.members));
    const extra = [...field.options].map(option => option.value).filter(mark =>
     mark && !scheduled.has(mark) && !adapter.members(mark).some(member => scheduledMembers.has(member))
     && adapter.bars(mark).length);
    entries = [...initial, ...extra.map(mark => [mark])].flatMap(([mark, layer, part = '']) => {
     const data = adapter.schedule(mark);
     if (!data) return [];
     const key = data.bars.length ? adapter.members(mark)[0] : mark;
     aliases.set(key, mark);
     rank.set(mark, rank.size);
     return [{mark, layer: layer || data.layer || '', part: part || opt.partOf?.(mark) || '', series: data.series, data}];
    });
    list.replaceChildren();
    groups = [];
    const sections = new Map();
    const used = new Set();
    for (let start = 0; start < entries.length;) {
     const first = entries[start];
     let end = start + 1;
     while (entries[end]?.layer === first.layer && entries[end]?.part === first.part) end++;
     let section = sections.get(first.part);
     if (first.part && !section) {
      const node = make('div', 'tree-part');
      node.dataset.treePart = first.part;
      const heading = make('div', 'tree-part-heading');
      const body = make('div', 'tree-part-body');
      const partItems = entries.filter(entry => entry.part === first.part);
      const marks = partItems.filter(item => item.data.bars.length).map(item => item.mark);
      const toggle = disclosure(heading, body, first.part, first.part,
       (opt.partsOpen ?? true) || new Set(entries.map(entry => entry.part)).size === 1,
       opt.partSelect && marks.length ? () => select(marks, quiet) : null);
      if (opt.partSelect) {
       const name = make('button', 'tree-part-name', first.part);
       name.disabled = !marks.length;
       name.onclick = () => select(marks, opt.arrowSelects ? quiet : undefined);
       if (opt.arrowSelects) name.title = phrase('Select only (stays collapsed)', '只选中，不展开');
       const bars = new Set(partItems.flatMap(item => item.data.bars));
       heading.append(name, make('small', 'tree-part-count',
        count(partItems.length, 'marks', '个编号') + ' · ' + count(bars.size, 'bars', '根')));
      } else heading.append(make('strong', '', first.part));
      node.append(heading, body);
      list.append(node);
      section = {node, body, toggle};
      sections.set(first.part, section);
     }
     addCategory(section?.body || list, section, entries.slice(start, end),
      native.get(first.layer), first.part + '/' + first.layer + '/' + first.mark);
     used.add(first.layer);
     start = end;
    }
    for (const [id, row] of native) if (!used.has(id) && !opt.typeBar) addCategory(list, null, [], row, id);
    buildTypeBar(native);
    buildSelectionBar();
   }
   const values = [...field.options].map(option => option.value);
   const sorted = [values[0], ...order(values.slice(1))];
   for (const option of field.options) {
    const mark = canonical(option.value);
    if (mark !== option.value) option.textContent = mark;
   }
   if (values.some((value, i) => sorted[i] !== value)) {
    const previous = field.value;
    const options = new Map([...field.options].map(option => [option.value, option]));
    for (const value of sorted) field.append(options.get(value));
    field.value = previous;
   }
   syncControls();
  }
  function reveal(row) {
   const group = groups.find(group => group.items.some(item => item.row === row));
   if (!group) return;
   for (const node of [group.section?.node, group.category, row.closest('.tree-series')]) {
    const arrow = node?.querySelector('.tree-expand');
    if (arrow?.getAttribute('aria-expanded') === 'false') arrow.treeOpen ? arrow.treeOpen() : arrow.click();
   }
 }
  new MutationObserver(refresh).observe(layers, {childList: true, subtree: true, characterData: true});
  actions?.addEventListener('click', () => queueMicrotask(syncControls));
  return {list, refresh, filter, order, canonical, reveal, syncControls,
   scheduleMarks: () => entries.map(entry => entry.mark)};
 }
 return {install};
})();
