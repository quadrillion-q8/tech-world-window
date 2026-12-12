import { createHash } from 'node:crypto';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { routeGraph } from '../src/data/graph';

const dist = resolve('dist');
const normalize = (html: string) => html
  .replace(/<(script|style|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<[^>]*>/g, ' ')
  .replace(/&(?:nbsp|#160);/gi, ' ')
  .replace(/&amp;/gi, '&')
  .replace(/\s+/g, ' ').trim();
const sha = (value: string) => createHash('sha256').update(value).digest('hex');
const shingles = (value: string) => {
  const words = value.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
  const set = new Set<string>();
  for (let i = 0; i + 4 < words.length; i++) set.add(words.slice(i, i + 5).join(' '));
  return set;
};
function similarity(a: Set<string>, b: Set<string>) {
  let intersection = 0;
  for (const s of a) if (b.has(s)) intersection++;
  const union = a.size + b.size - intersection;
  return union ? intersection / union : 0;
}
const pages = routeGraph.filter(r => r.indexable).map(route => {
  const file = route.path === '/' ? 'index.html' : route.path.slice(1) + '/index.html';
  const html = readFileSync(join(dist, file), 'utf8');
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  const content = normalize(main);
  const heading = normalize(main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '');
  const words = content.split(/\s+/).filter(Boolean).length;
  return { path: route.path, kind: route.kind, heading, words, fingerprint: sha(content), tokens: shingles(content) };
});
const pairs: { a: string; b: string; similarity: number; exact: boolean }[] = [];
for (let i = 0; i < pages.length; i++) {
  for (let j = i + 1; j < pages.length; j++) {
    const a = pages[i], b = pages[j];
    const exact = a.fingerprint === b.fingerprint;
    const score = similarity(a.tokens, b.tokens);
    if (exact || score >= 0.55) pairs.push({ a: a.path, b: b.path, similarity: Number(score.toFixed(4)), exact });
  }
}
pairs.sort((a,b) => b.similarity - a.similarity);
const report = {
  method: 'Normalized prerendered main text SHA-256 and 5-word shingle Jaccard similarity. 0.55 is an exploratory threshold, not a Google ranking rule. Shared templates can inflate similarity; short pages and semantic overlap can evade detection. Review manually.',
  pages: pages.map(({ tokens, ...row }) => row),
  flaggedPairs: pairs,
};
mkdirSync(join(dist, '.vite'), { recursive: true });
writeFileSync(join(dist, '.vite', 'content-fingerprint-report.json'), JSON.stringify(report, null, 2));
console.log('Content fingerprint report: ' + pages.length + ' indexable pages, ' + pairs.length + ' candidate pairs for manual review.');
for (const pair of pairs.slice(0, 30)) console.log(pair.similarity + ' | ' + pair.a + ' | ' + pair.b);
// Findings are advisory. Existing build validation is responsible for hard failures.
