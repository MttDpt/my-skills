// Run through the tldraw exec tool after building a diagram (`editor` is provided).
// Set IDS to the ids of every shape and arrow you created. Returns a list of problems to fix.
const IDS = [];
const MAX_LABEL_WORDS = 6;

const shapes = IDS.map((id) => editor.getShape(id)).filter(Boolean);
const problems = [];
if (shapes.length < IDS.length) problems.push(`${IDS.length - shapes.length} ids not found`);

const labelOf = (s) => {
  try { return editor.getShapeUtil(s).getText?.(s) ?? ''; } catch { return ''; }
};

for (const s of shapes) {
  if ('font' in s.props && s.props.font !== 'draw') problems.push(`${s.id}: font is "${s.props.font}", not "draw"`);
  const words = labelOf(s).trim().split(/\s+/).filter(Boolean).length;
  if (s.type !== 'text' && words > MAX_LABEL_WORDS) problems.push(`${s.id}: label has ${words} words`);
  if (s.type === 'arrow') {
    const ends = editor.getBindingsFromShape(s, 'arrow').map((b) => b.props.terminal);
    if (!ends.includes('start') || !ends.includes('end')) problems.push(`${s.id}: arrow not bound at both ends`);
    if (s.props.arrowheadStart !== 'none' && s.props.arrowheadEnd !== 'none') problems.push(`${s.id}: double-headed arrow`);
  }
}

const arrows = shapes.filter((s) => s.type === 'arrow');
const kinds = new Set(arrows.map((a) => a.props.kind ?? 'arc'));
if (kinds.size > 1) problems.push('arc and elbow arrows mixed: check that the difference means something');

const geos = shapes.filter((s) => s.type === 'geo');
if (geos.length > 3 && new Set(geos.map((g) => g.props.geo)).size === 1) {
  problems.push(`all ${geos.length} geo shapes are "${geos[0].props.geo}": is there really only one kind of entity?`);
}

const solid = shapes.filter((s) => s.type === 'geo' || s.type === 'note');
for (let i = 0; i < solid.length; i++) {
  for (let j = i + 1; j < solid.length; j++) {
    const a = editor.getShapePageBounds(solid[i]);
    const b = editor.getShapePageBounds(solid[j]);
    if (a && b && a.minX < b.maxX && b.minX < a.maxX && a.minY < b.maxY && b.minY < a.maxY) {
      problems.push(`overlap: ${solid[i].id} and ${solid[j].id}`);
    }
  }
}

return { checked: shapes.length, problems };
