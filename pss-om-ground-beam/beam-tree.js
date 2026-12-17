/* O&M ground beams: group the mark tree by beam (BBS beam group), then type, then mark.
   User rule 2026-12-12: beams are grouped member by member; identical beams share one BBS group. */
window.rebarTreeOptions = {
 partOf: mark => {
  const m = /^(\d+)[A-Z]/.exec(mark);
  if (!m) return '';
  const option = document.querySelector('#variant option[value="' + Number(m[1]) + '"]');
  return (option?.textContent || 'Beam ' + m[1].padStart(2, '0')).trim();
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
