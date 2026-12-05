import { writeFile } from 'node:fs/promises';
import { XMLParser } from 'fast-xml-parser';

const DIAS = 1;
const POR_FEED = 15;

const feed = (termos, hl, gl, ceid) =>
  `https://news.google.com/rss/search?q=${encodeURIComponent(`${termos} when:${DIAS}d`)}&hl=${hl}&gl=${gl}&ceid=${ceid}`;

const FEEDS = [
  { escopo: 'Brasil', url: feed('ovinos OR ovinocultura OR "carne de cordeiro" OR "lã"', 'pt-BR', 'BR', 'BR:pt-419') },
  { escopo: 'Mundo', url: feed('"lamb prices" OR "sheep meat" OR "sheep industry" OR "wool market"', 'en', 'US', 'US:en') },
];

const parser = new XMLParser();
const vistos = new Set();
const linhas = [];

for (const f of FEEDS) {
  const res = await fetch(f.url, { headers: { 'User-Agent': 'Mozilla/5.0 PortalOvinos' } });
  if (!res.ok) { console.warn('Feed falhou:', f.url, res.status); continue; }
  const canal = parser.parse(await res.text())?.rss?.channel;
  const itens = [].concat(canal?.item ?? []);
  for (const i of itens.slice(0, POR_FEED)) {
    if (!i.link || vistos.has(i.link)) continue;
    vistos.add(i.link);
    const titulo = String(i.title).replace(/\s+-\s+[^-]+$/, '');
    const fonte = String(i.source ?? 'Google News');
    linhas.push(`${linhas.length + 1}. **${titulo}** (${fonte} · ${f.escopo})\n   ${i.link}`);
  }
}

console.log(`${linhas.length} manchetes`);
if (linhas.length > 0) {
  await writeFile('manchetes.md', linhas.join('\n\n') + '\n');
}
