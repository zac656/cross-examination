// Key terms underlined in dialogue, with one-line definitions.
// Each entry's `match` lists the phrasings to look for (case-insensitive).

export const GLOSSARY = [
  {
    term: 'Categorical imperative',
    match: ['categorical imperative'],
    def: 'Kant’s supreme principle of morality: a command that binds unconditionally, whatever you happen to want (unlike a hypothetical imperative, which depends on wanting some end).',
  },
  {
    term: 'Maxim',
    match: ['maxims', 'maxim'],
    def: 'The personal rule behind an action (e.g. “I will lie when it suits me”). Kant tests a maxim by asking whether you could will it as a universal law.',
  },
  {
    term: 'Dignity vs price',
    match: ['dignity, not a price', 'dignity, not price', 'dignity'],
    def: 'Kant says some things have a price: you can swap them for something of equal value. People are different. A person has dignity, which nothing can replace or buy. That is why, for Kant, you may never treat someone only as a tool.',
  },
  {
    term: 'Pietism',
    match: ['pietism', 'pietists', 'pietist'],
    def: 'A strict Lutheran movement stressing inner devotion, self-discipline and moral seriousness. Kant’s mother and his school, the Collegium Fridericianum, were Pietist.',
  },
  {
    term: 'Section 187',
    match: ['section 187', '§187', '§ 187'],
    def: 'Section 187 of Nietzsche’s book Beyond Good and Evil (1886): moralities are a “sign-language of the affects”, and Kant’s says that what deserves respect in him is that he can obey, and others ought to be no different.',
  },
  {
    term: 'Sign-language of the affects',
    match: ['sign-language of the affects', 'sign language of the affects'],
    def: 'Nietzsche’s phrase (Beyond Good and Evil, section 187): a morality is a set of signs expressing the feelings and drives of the person who holds it, not a neutral truth.',
  },
  {
    term: 'Genealogy',
    match: ['genealogy', 'genealogical'],
    def: 'Nietzsche’s method of explaining values by tracing where they came from (in human needs, drives and history) rather than only asking whether they are true.',
  },
  {
    term: 'Sapere aude',
    match: ['sapere aude'],
    def: 'Latin, “Dare to know” (from Horace). Kant made it the motto of the Enlightenment in “What is Enlightenment?” (1784).',
  },
];

// One regex for every phrasing, longest first so "dignity, not a price" wins over "dignity".
const entries = GLOSSARY.flatMap(g => g.match.map(m => ({ m, g })))
  .sort((a, b) => b.m.length - a.m.length);
const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const RE = new RegExp(`(?<![\\w])(${entries.map(e => escape(e.m)).join('|')})(?![\\w])`, 'gi');
const lookup = new Map(entries.map(e => [e.m.toLowerCase(), e.g]));

/**
 * Split text into segments: [{ text, entry? }]. Only the first mention of
 * each term in a line is marked, so a line doesn't fill up with underlines.
 */
export function segment(text) {
  const out = [];
  const seen = new Set();
  let last = 0;
  for (const m of text.matchAll(RE)) {
    const entry = lookup.get(m[0].toLowerCase());
    if (!entry || seen.has(entry)) continue;
    seen.add(entry);
    if (m.index > last) out.push({ text: text.slice(last, m.index) });
    out.push({ text: m[0], entry });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}
