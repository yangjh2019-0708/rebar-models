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
  let groups = [], entries = [], signature;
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

  function disclosure(parent, body, key, name, defaultOpen = false) {
   const arrow = make('button', 'tree-expand');
   const set = expanded => {
    body.hidden = !expanded;
    arrow.textContent = expanded ? '▾' : '▸';
    arrow.setAttribute('aria-expanded', String(expanded));
   };
   const reset = () => set(open.get(key) ?? defaultOpen);
   arrow.setAttribute('aria-label', phrase('Expand or collapse ', '展开或收起 ') + name);
   arrow.onclick = () => { open.set(key, body.hidden); reset(); };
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
   const qty = data.count != null ? 'BBS ' + data.count + ' × ' + (data.members ?? 1) : '';
   const detail = data.concrete ? [size && size+' mm'] : [qty, size && size + ' mm', !data.bars.length && phrase('No model bars', '无模型钢筋')];
   row.append(button, make('small', 'tree-mark-detail', detail.filter(Boolean).join(' · ')));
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
   const toggle = items.length ? disclosure(header, body, key, name) : null;
   const check = make('input', 'tree-visibility');
   check.type = 'checkbox';
   check.setAttribute('aria-label', phrase('Show ', '显示 ') + name);
   const swatch = make('i', 'swatch');
   swatch.style.background = label?.querySelector('.swatch')?.style.background || '';
   const title = make('button', 'tree-category-name', name);
   const marks = items.filter(item => item.data.bars.length).map(item => item.mark);
   title.disabled = !marks.length;
   title.onclick = () => select(marks);
   const bars = new Set(items.flatMap(item => item.data.bars));
   if (native) header.append(check, swatch);
   header.append(title);
   const solo = make('button', 'solo', phrase('Solo', '单看'));
   if (native) header.append(solo);
   if (items.length) header.append(make('small', 'tree-count',
    count(items.length, 'marks', '个编号') + (items.every(i=>i.data.concrete)?'':' · ' + count(bars.size, 'bars', '根'))));
   category.append(header, body);
   parent.append(category);
   check.onchange = () => {
    const visible = check.checked;
    const input = layers.querySelector('[data-layer="' + CSS.escape(id) + '"] input');
    if (!visible) {
     const current = [...adapter.selected()];
     const retained = current.filter(mark => !adapter.bars(mark).some(bar => adapter.layerOf(bar) === id));
     if (retained.length !== current.length) select(retained, {jump:false, close:false, scroll:false});
    }
    if (input && input.checked !== visible) input.click();
    syncControls();
   };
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
     const expand = disclosure(bar, members, key + '/' + first.series, label);
     const choose = make('button', 'tree-series-name', label);
     choose.onclick = () => select(group.filter(item => item.data.bars.length).map(item => item.mark));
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

  function syncControls() {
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
    for (const item of items) item.row.hidden = !!query && ![item.mark, ...adapter.members(item.mark)].some(mark => mark.toUpperCase().includes(query));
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
   search.placeholder = phrase('Search bar marks', '搜索钢筋编号');
   search.setAttribute('aria-label', search.placeholder);
   all.textContent = phrase('Select all', '全选');
   none.textContent = adapter.layersNoneInverts ? phrase('Invert', '反选') : phrase('Select none', '全不选');
   if (invert) invert.textContent = phrase('Invert', '反选');
   if (bulk) bulk.textContent = missing === 'none' ? phrase('Select none', '全不选') : phrase('Invert', '反选');
   const native = new Map([...layers.querySelectorAll('.layer')].map(row =>
    [row.dataset.layer || row.querySelector('input').id.slice(7), row]));
   for (const [id, row] of native) row.dataset.layer = id;
   const initial = window.rebarScheduleOrder[adapter.scheduleKey?.() || ''] || [];
   const variant = document.querySelector('#variant')?.value;
   const nextSignature = JSON.stringify([lang, variant, initial[0], [...native.values()].map(row => row.textContent)]);
   if (signature !== nextSignature) {
    signature = nextSignature;
    rank.clear();
    aliases.clear();
    const scheduled = new Set(initial.map(([mark]) => mark));
    const scheduledMembers = new Set([...scheduled].flatMap(adapter.members));
    const extra = [...field.options].map(option => option.value).filter(mark =>
     mark && !scheduled.has(mark) && !adapter.members(mark).some(member => scheduledMembers.has(member))
     && adapter.bars(mark).length);
    entries = [...initial, ...extra.map(mark => [mark])].flatMap(([mark, layer, part = '', location = '']) => {
     const data = adapter.schedule(mark);
     if (!data) return [];
     const key = data.bars.length ? adapter.members(mark)[0] : mark;
     aliases.set(key, mark);
     rank.set(mark, rank.size);
     return [{mark, layer: layer || data.layer || '', part, location, series: data.series, data}];
    });
    list.replaceChildren();
    groups = [];
    const sections = new Map();
    const used = new Set();
    for (let start = 0; start < entries.length;) {
     const first = entries[start];
     let end = start + 1;
     while (entries[end]?.layer === first.layer && entries[end]?.part === first.part && entries[end]?.location === first.location) end++;
     let section = sections.get(first.part);
     if (first.part && !section) {
      const node = make('div', 'tree-part');
      node.dataset.treePart = first.part;
      const heading = make('div', 'tree-part-heading');
      const body = make('div', 'tree-part-body');
      const toggle = disclosure(heading, body, first.part, first.part, true);
      heading.append(make('strong', '', phrase(first.part, window.rebarSchedulePartsZh[first.part] || first.part)));
      node.append(heading, body);
      list.append(node);
      section = {node, body, toggle};
      sections.set(first.part, section);
     }
     if (first.location && entries[start - 1]?.location !== first.location) {
      const label = phrase(first.location, window.rebarSchedulePartsZh[first.location]);
      section.body.append(make('div', 'tree-part-heading', label));
     }
     addCategory(section?.body || list, section, entries.slice(start, end),
      native.get(first.layer), first.part + '/' + first.layer + '/' + first.mark);
     used.add(first.layer);
     start = end;
    }
    for (const [id, row] of native) if (!used.has(id)) addCategory(list, null, [], row, id);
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
    if (arrow?.getAttribute('aria-expanded') === 'false') arrow.click();
   }
 }
  new MutationObserver(refresh).observe(layers, {childList: true, subtree: true, characterData: true});
  actions?.addEventListener('click', () => queueMicrotask(syncControls));
  return {list, refresh, filter, order, canonical, reveal, syncControls,
   scheduleMarks: () => entries.map(entry => entry.mark)};
 }
 return {install};
})();
