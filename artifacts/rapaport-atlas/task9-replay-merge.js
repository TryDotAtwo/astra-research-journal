// Input: normalized JSON arrays, each record keyed by an exact string id.
// This is a replay/merge core, not a parser for Kaggle's transport format.
function replay(deck, word) {
  if (typeof word !== 'string' || /[^IKS]/.test(word)) throw Error('Invalid generator word');
  const p = deck.slice();
  function swap(i, j) { const t = p[i]; p[i] = p[j]; p[j] = t; }
  for (const g of word) {
    if (g === 'S') swap(0, 1);
    else for (let i = g === 'I' ? 0 : 1; i + 1 < p.length; i += 2) swap(i, i + 1);
  }
  return p.every((v, i) => v === i);
}
function index(rows) {
  const d = new Map();
  for (const row of rows) {
    if (typeof row.id !== 'string' || !row.id || d.has(row.id)) throw Error('Missing or duplicate id');
    d.set(row.id, row);
  }
  return d;
}
function merge(inputs, incumbent, changed) {
  const truth = index(inputs), old = index(incumbent), candidates = index(changed);
  if (old.size !== truth.size || [...old.keys()].some(id => !truth.has(id))) throw Error('Incumbent coverage mismatch');
  if ([...candidates.keys()].some(id => !truth.has(id))) throw Error('Unknown candidate id');
  let score = 0, baseline = 0;
  const rows = [], deltas = [], rejected = [];
  for (const [id, input] of truth) {
    const p = input.permutation;
    if (!Array.isArray(p) || p.length < 2 || p.length !== input.n || new Set(p).size !== p.length ||
      p.some(v => !Number.isInteger(v) || v < 0 || v >= p.length)) throw Error('Invalid official permutation: ' + id);
    const prev = old.get(id).word, cand = candidates.get(id);
    if (!replay(p, prev)) throw Error('Invalid incumbent word: ' + id);
    let word = prev;
    if (cand) {
      if (!Array.isArray(cand.permutation) || cand.permutation.length !== p.length ||
        cand.permutation.some((v, i) => v !== p[i])) rejected.push({id, reason: 'ordered input mismatch'});
      else if (typeof cand.word !== 'string' || /[^IKS]/.test(cand.word) || !replay(p, cand.word))
        rejected.push({id, reason: 'word does not reach exact identity'});
      else if (cand.word.length < prev.length) {
        word = cand.word;
        deltas.push({id, oldLength: prev.length, newLength: word.length});
      }
    }
    baseline += prev.length; score += word.length; rows.push({id, word});
  }
  return {baseline, score, saving: baseline - score, rows, deltas, rejected};
}
if (typeof module !== 'undefined') module.exports = {replay, merge};
