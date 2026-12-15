// A plain, generic content filter. A comment it flags is held for the owner; everything else posts at once.
// Errs toward holding: a held comment costs the owner one click, a missed one sits on the site.
//
// Text is lower-cased and common look-alikes are undone (sh1t, $hit, f.u.c.k, f u c k) before matching.
// Words are matched three ways so engineering words stay clean (Scunthorpe, cockpit, fire retardant, assembly):
//   ANYWHERE  inside any word              PREFIX  at the start of a word              EXACT  whole word only

const ANYWHERE = ['fuck', 'motherf'];
const PREFIX = [
  'cunt', 'shit', 'bullshit', 'bitch', 'asshole', 'arsehole', 'bastard', 'wank', 'twat', 'bollock', 'piss', 'dickhead',
  'slut', 'whore', 'porn', 'dildo', 'blowjob', 'handjob', 'horny', 'nigg', 'faggot', 'tranny', 'jizz', 'erotic',
];
const EXACT = [
  'ass', 'arse', 'asses', 'dick', 'dicks', 'cock', 'cocks', 'tit', 'tits', 'titties', 'boobs', 'damn', 'goddamn',
  'crap', 'fag', 'fags', 'retard', 'retards', 'retarded', 'kike', 'spic', 'chink', 'sex', 'sexy', 'xxx', 'cum',
  'nsfw', 'nude', 'nudes', 'naked', 'penis', 'vagina', 'pussy', 'onlyfans', 'stfu', 'wtf', 'kys',
];
const MAX_LINKS = 2;

const LEET = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i', '|': 'i' };

function words(text) {
  const t = text.toLowerCase().replace(/[013457@$!|]/g, (c) => LEET[c]);
  const out = t.split(/[^a-z]+/).filter(Boolean);
  // Letters spelled out one at a time ("f u c k", "f.u.c.k") count as one word too.
  for (const run of t.match(/\b[a-z](?:[\s.\-_*]+[a-z]\b)+/g) || []) out.push(run.replace(/[^a-z]/g, ''));
  // Asterisk masks ("f**k", "sh*t") are flagged as cursing on their own.
  if (/\b[a-z]+\*+[a-z]*\b/.test(t)) out.push('*masked*');
  return out;
}

/** Returns why a comment should be held, or null if it can post at once. */
export function holdReason(...fields) {
  const text = fields.filter(Boolean).join('\n');
  const links = (text.match(/(?:https?:\/\/|www\.)\S+|\b[a-z0-9-]+\.(?:com|net|org|io|ru|xyz|top|shop)\b/gi) || []).length;
  if (links > MAX_LINKS) return `${links} links`;
  for (const w of words(text)) {
    if (w === '*masked*') return 'masked word';
    if (ANYWHERE.some((s) => w.includes(s)) || PREFIX.some((s) => w.startsWith(s)) || EXACT.includes(w)) return `language ("${w}")`;
  }
  return null;
}
