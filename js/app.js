'use strict';
/* Nihongo Yolu — Duolingo tarzı Japonca (N5 → N4) */
const VERSION = '1.0.0';
const KEY = 'nihongo-yolu-v1';
const COLORS = ['#58cc02', '#1cb0f6', '#ce82ff', '#ff9600', '#ff4b4b', '#2b70c9', '#00c2a0', '#e5a000'];

/* ═════════════ Yardımcılar ═════════════ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const trLow = s => s.toLocaleLowerCase('tr');
function chunk(arr, n) { const parts = Math.max(1, Math.ceil(arr.length / n)); const size = Math.ceil(arr.length / parts); const out = []; for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size)); return out; }
function today(off = 0) { const d = new Date(); d.setDate(d.getDate() + off); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }

/* ═════════════ Kana → Romaji ═════════════ */
const KANA = {};
('あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo ゔvu ぁa ぃi ぅu ぇe ぉo ゃya ゅyu ょyo')
  .split(' ').forEach(p => { KANA[p[0]] = p.slice(1); });
const PUNCT = { '、': ', ', '。': '. ', '？': '? ', '！': '! ' };
const toHira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
function syl(s, i) {
  const base = KANA[s[i]]; if (base === undefined) return null;
  const n = s[i + 1];
  if (n && 'ゃゅょ'.includes(n) && base.length > 1 && base.endsWith('i')) {
    const v = KANA[n].slice(1);
    return { r: (/^(shi|chi|ji)$/.test(base) ? base.slice(0, -1) : base.slice(0, -1) + 'y') + v, len: 2 };
  }
  if (n && 'ぁぃぅぇぉ'.includes(n)) return { r: (base === 'u' ? 'w' : base.slice(0, -1)) + KANA[n], len: 2 };
  return { r: base, len: 1 };
}
function romaji(str) {
  const s = toHira(str); let out = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === 'っ') { const nx = syl(s, i + 1); if (nx) out += nx.r.startsWith('ch') ? 't' : nx.r[0]; continue; }
    if (c === 'ー') { for (let j = out.length - 1; j >= 0; j--) if ('aiueo'.includes(out[j])) { out += out[j]; break; } continue; }
    if (c === 'ん') { const nx = syl(s, i + 1); out += nx && /^[aiueoy]/.test(nx.r) ? "n'" : 'n'; continue; }
    if (PUNCT[c]) { out = out.trimEnd() + PUNCT[c]; continue; }
    const sy = syl(s, i);
    if (sy) { out += sy.r; i += sy.len - 1; } else out += c;
  }
  return out.trim();
}
const PARTICLE = { 'は': ['wa', 'わ'], 'へ': ['e', 'え'], 'を': ['o', 'お'] };
const trRead = ro => ro.replace(/sh/g, 'ş').replace(/ch/g, 'ç').replace(/j/g, 'c');
function hepburn(s) {
  return s.toLowerCase().replace(/[\s'’\-.,!?]/g, '')
    .replace(/sy([auo])/g, 'sh$1').replace(/(?:ty|cy)([auo])/g, 'ch$1').replace(/(?:zy|jy)([auo])/g, 'j$1')
    .replace(/si/g, 'shi').replace(/ti/g, 'chi').replace(/tu/g, 'tsu').replace(/(^|[^sc])hu/g, '$1fu')
    .replace(/zi|di/g, 'ji').replace(/du/g, 'zu').replace(/wo/g, 'o').replace(/nn/g, 'n');
}
const collapse = s => s.replace(/([aiueo])\1+/g, '$1').replace(/ou/g, 'o').replace(/ei/g, 'e');
function cmpRomaji(input, target) { const a = hepburn(input), b = hepburn(target); if (a === b) return 2; if (a && collapse(a) === collapse(b)) return 1; return 0; }

/* ═════════════ Durum ═════════════ */
const DEF = { xp: 0, streak: 0, best: 0, last: null, daily: {}, done: {}, seen: {}, tips: {}, weak: {}, welcomed: false,
  settings: { romaji: true, furigana: true, sfx: true, listen: true, rate: 0.85, goal: 30, unlockAll: false, name: '' } };
let S = load();
function load() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d) return { ...JSON.parse(JSON.stringify(DEF)), ...d, settings: { ...DEF.settings, ...(d.settings || {}) } }; } catch (e) { }
  return JSON.parse(JSON.stringify(DEF));
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
const curStreak = () => (S.last === today() || S.last === today(-1)) ? S.streak : 0;
const todayXP = () => S.daily[today()] || 0;
function addXP(n) {
  const t = today();
  if (S.last !== t) { S.streak = S.last === today(-1) ? S.streak + 1 : 1; S.best = Math.max(S.best, S.streak); S.last = t; }
  S.xp += n; S.daily[t] = (S.daily[t] || 0) + n;
  const keys = Object.keys(S.daily).sort(); while (keys.length > 60) delete S.daily[keys.shift()];
  save();
}

/* ═════════════ Kurs verisini işle ═════════════ */
const ITEMS = {}; const DICT = {}; const ORDER = [];
function parseTok(t) { const m = t.match(/^(.+?)\[(.+)\]$/); const jp = m ? m[1] : t, kana = m ? m[2] : t; return { jp, kana, ro: PARTICLE[jp] ? PARTICLE[jp][0] : romaji(kana) }; }
const trTokens = s => s.replace(/[.,!?;:]/g, '').split(/\s+/).filter(Boolean);
const UNITS = COURSE.map((u, ui) => {
  const U = { ...u, idx: ui, color: u.color || COLORS[ui % COLORS.length], items: [], words: [], sents: [] };
  if (u.kana) U.items = u.chars.split(' ').map((k, i) => ({ kind: 'kana', id: `${u.id}.k${i}`, jp: k, kana: k, ro: romaji(k), tr: romaji(k), unit: U }));
  U.words = (u.words || []).map((w, i) => { const [jp, k, tr, ro] = w.split('|'); const kana = k || jp; return { kind: 'word', id: `${u.id}.w${i}`, jp, kana, tr, ro: ro || romaji(kana), unit: U }; });
  U.sents = (u.sents || []).map((s, i) => {
    const toks = s[0].split(' ').map(parseTok);
    return { kind: 'sent', id: `${u.id}.s${i}`, toks, jp: toks.map(t => t.jp).join(''), ro: toks.map(t => t.ro).join(' ').replace(/ ([,.])/g, '$1'), tr: s[1], alts: (s[2] || []).map(a => a.replace(/\s/g, '')), unit: U };
  });
  [...U.items, ...U.words, ...U.sents].forEach(it => { ITEMS[it.id] = it; });
  U.words.forEach(w => { if (!DICT[w.jp]) DICT[w.jp] = w; });
  if (U.kana) {
    const parts = chunk(U.items, 7);
    U.lessons = parts.map((p, i) => ({ t: 'kana', items: p, name: `Yeni harfler ${i + 1}`, icon: p[0].jp }));
    U.lessons.push({ t: 'read', name: 'Okuma pratiği', icon: '📖' }, { t: 'review', name: 'Ünite tekrarı', icon: '🏆' });
  } else {
    const parts = chunk(U.words, 7);
    U.lessons = parts.map((p, i) => ({ t: 'words', items: p, name: `Yeni kelimeler ${i + 1}`, icon: '⭐' }));
    U.lessons.push(U.sents.length ? { t: 'sents', name: 'Cümle kurma', icon: '💬' } : { t: 'wordmix', name: 'Pratik', icon: '💪' });
    U.lessons.push({ t: 'review', name: 'Ünite tekrarı', icon: '🏆' });
  }
  U.lessons.forEach((l, li) => { l.key = `${u.id}-${li}`; l.unit = U; l.li = li; l.gi = ORDER.length; ORDER.push(l); });
  return U;
});
const isUnlocked = l => S.settings.unlockAll || l.gi === 0 || !!S.done[ORDER[l.gi - 1].key] || !!S.done[l.key];
const currentLesson = () => ORDER.find(l => !S.done[l.key] && isUnlocked(l)) || null;
const unitStarted = u => u.lessons.some(l => S.done[l.key]);
const learnedUnits = () => UNITS.filter(unitStarted);

/* ═════════════ Ses ═════════════ */
let jaVoice = null;
function pickVoice() {
  if (!('speechSynthesis' in window)) return;
  const vs = speechSynthesis.getVoices().filter(v => /^ja/i.test(v.lang));
  jaVoice = vs.find(v => /google|kyoko|o-ren|nanami|haruka|ayumi|otoya/i.test(v.name)) || vs[0] || null;
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
const canListen = () => S.settings.listen && 'speechSynthesis' in window && !(L && L.noListen);
function speak(text, slow) {
  if (!('speechSynthesis' in window) || !text) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ja-JP'; if (jaVoice) u.voice = jaVoice;
    u.rate = slow ? 0.5 : S.settings.rate;
    speechSynthesis.speak(u);
  } catch (e) { }
}
function say(it, slow) {
  if (!it) return;
  if (it.kind === 'sent') return speak(it.jp, slow);
  if (PARTICLE[it.jp]) return speak(PARTICLE[it.jp][1], slow);
  speak(it.kana, slow);
}
let AC = null;
function sfx(type) {
  if (!S.settings.sfx) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const notes = { ok: [[659, 0], [880, .1]], bad: [[233, 0], [196, .14]], tap: [[520, 0]], win: [[523, 0], [659, .12], [784, .24], [1047, .36]] }[type];
    notes.forEach(([f, t]) => {
      const o = AC.createOscillator(), g = AC.createGain(), t0 = AC.currentTime + t;
      o.type = type === 'bad' ? 'triangle' : 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(type === 'tap' ? 0.08 : 0.22, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + (type === 'win' ? 0.3 : 0.2));
      o.connect(g).connect(AC.destination); o.start(t0); o.stop(t0 + 0.35);
    });
  } catch (e) { }
}

/* ═════════════ Görünüm yardımcıları ═════════════ */
function rb(jp, kana) {
  if (!kana || jp === kana || !S.settings.furigana) return esc(jp);
  let a = 0; while (a < jp.length && a < kana.length && jp[a] === kana[a]) a++;
  let b = 0; while (b < jp.length - a && b < kana.length - a && jp[jp.length - 1 - b] === kana[kana.length - 1 - b]) b++;
  const core = jp.slice(a, jp.length - b); if (!core) return esc(jp);
  return `${esc(jp.slice(0, a))}<ruby>${esc(core)}<rt>${esc(kana.slice(a, kana.length - b))}</rt></ruby>${esc(jp.slice(jp.length - b))}`;
}
const jpHTML = it => it.kind === 'sent' ? it.toks.map(t => rb(t.jp, t.kana)).join('') : rb(it.jp, it.kana);
const showRo = ex => S.settings.romaji && !(ex && ex.hideRo);
const roLine = (it, ex) => showRo(ex) ? `<div class="ro">${esc(it.ro)}</div>` : '';
function answerHTML(it) {
  if (it.kind === 'kana') return `<span class="jp big">${esc(it.jp)}</span> = <b>${esc(it.ro)}</b>`;
  return `<div class="jp">${jpHTML(it)}</div><div class="ro">${esc(it.ro)}</div><div>${esc(it.tr)}</div>`;
}

/* ═════════════ Alıştırma üretimi ═════════════ */
function distract(ans, pool, n, key) {
  const seen = new Set([trLow(ans[key]), ans.jp, ans.kana]); const out = [];
  for (const x of pool) { if (out.length >= n) break; const k = trLow(x[key]); if (seen.has(k) || seen.has(x.jp) || seen.has(x.kana)) continue; seen.add(k); seen.add(x.jp); seen.add(x.kana); out.push(x); }
  return out;
}
function wordPool(u) {
  const prev = UNITS.slice(0, u.idx).filter(x => !!x.kana === !!u.kana).flatMap(x => x.words);
  const rest = UNITS.filter(x => x !== u).flatMap(x => x.words);
  return [...shuffle(u.words), ...shuffle(prev), ...shuffle(rest)];
}
function kanaPool(u) {
  const prev = UNITS.slice(0, u.idx).filter(x => x.kana && x.script === u.script).flatMap(x => x.items);
  return [...shuffle(u.items), ...shuffle(prev), ...shuffle(UNITS.filter(x => x.kana).flatMap(x => x.items))];
}
const KANA_MODES = ['kana2ro', 'ro2kana', 'listenKana'];
function choice(mode, it, extra = {}) {
  const isK = KANA_MODES.includes(mode);
  const pool = isK ? kanaPool(it.unit) : wordPool(it.unit);
  const key = isK ? 'ro' : 'tr';
  return { type: 'choice', mode, item: it, opts: shuffle([it, ...distract(it, pool, 3, key)]), hideRo: !!it.unit.kana, ...extra };
}
function match(items, isKana) {
  const seen = new Set(); const uniq = [];
  for (const it of shuffle(items)) { const k = trLow(it.tr); if (seen.has(k) || seen.has(it.jp)) continue; seen.add(k); seen.add(it.jp); uniq.push(it); if (uniq.length === 5) break; }
  return uniq.length >= 3 ? { type: 'match', items: uniq, kana: isKana } : null;
}
function sentPool(s) {
  const u = s.unit; const prev = UNITS.slice(0, u.idx).flatMap(x => x.sents);
  return [...shuffle(u.sents.filter(x => x !== s)), ...shuffle(prev), ...shuffle(UNITS.flatMap(x => x.sents).filter(x => x !== s))];
}
function build(s, mode) {
  const pool = sentPool(s);
  if (mode === 'jp2tr') {
    const ans = trTokens(s.tr); const have = new Set(ans.map(trLow)); const extra = [];
    for (const o of pool) { for (const w of shuffle(trTokens(o.tr))) { if (extra.length >= 3) break; if (!have.has(trLow(w))) { have.add(trLow(w)); extra.push(w); } } if (extra.length >= 3) break; }
    return { type: 'build', mode, item: s, bank: shuffle([...ans, ...extra].map(w => ({ w }))) };
  }
  const have = new Set(s.toks.map(t => t.jp)); const extra = []; const nExtra = s.toks.length <= 3 ? 2 : 3;
  for (const o of pool) { for (const t of shuffle(o.toks)) { if (extra.length >= nExtra) break; if (!have.has(t.jp)) { have.add(t.jp); extra.push(t); } } if (extra.length >= nExtra) break; }
  return { type: 'build', mode, item: s, bank: shuffle([...s.toks, ...extra]) };
}
function schoice(s) {
  const opts = [s]; const seen = new Set([s.tr]);
  for (const o of sentPool(s)) { if (opts.length >= 3) break; if (!seen.has(o.tr)) { seen.add(o.tr); opts.push(o); } }
  return { type: 'schoice', item: s, opts: shuffle(opts) };
}
const listenOr = (mk, fallback) => canListen() ? mk() : fallback();
const shortTr = s => trTokens(s.tr).length <= 5;
const clean = a => a.filter(Boolean);

function introPairs(items, quizMode) {
  const fresh = items.filter(it => !S.seen[it.id]); const out = [];
  if (!fresh.length) { shuffle(items).forEach(it => out.push(choice(quizMode, it))); return out; }
  for (let i = 0; i < fresh.length; i += 2) {
    const grp = fresh.slice(i, i + 2);
    grp.forEach(it => out.push({ type: 'intro', item: it }));
    shuffle(grp).forEach(it => out.push(choice(quizMode, it)));
  }
  items.filter(it => S.seen[it.id]).forEach(it => out.push(choice(quizMode, it)));
  return out;
}
function prevParts(lesson) { return lesson.unit.lessons.slice(0, lesson.li).filter(l => l.items).flatMap(l => l.items); }

const BUILDERS = {
  kana(l) {
    const items = l.items; const out = introPairs(items, 'kana2ro');
    const prev = shuffle(prevParts(l)).slice(0, 2).map(it => choice(pick(['kana2ro', 'ro2kana']), it));
    out.push(...shuffle([...shuffle(items).slice(0, 5).map(it => choice('ro2kana', it)), ...prev]));
    const m = match([...items, ...shuffle(prevParts(l))].slice(0, 6), true); if (m) out.push(m);
    shuffle(items).slice(0, 2).forEach(it => out.push(listenOr(() => choice('listenKana', it), () => choice('ro2kana', it))));
    shuffle(items).slice(0, 2).forEach(it => out.push({ type: 'type', item: it }));
    return out;
  },
  read(l) {
    const ws = shuffle(l.unit.words); const out = [];
    ws.slice(0, 8).forEach(w => out.push(choice('jp2tr', w)));
    const m = match(ws, false); if (m) out.splice(4, 0, m);
    shuffle(ws.filter(w => w.kana.length <= 4)).slice(0, 2).forEach(w => out.push({ type: 'type', item: w }));
    ws.slice(8, 10).forEach(w => out.push(listenOr(() => choice('listen', w), () => choice('jp2tr', w))));
    return out;
  },
  words(l) {
    const items = l.items; const out = introPairs(items, 'jp2tr');
    const prev = shuffle(prevParts(l)).slice(0, 2).map(it => choice('jp2tr', it));
    out.push(...shuffle([...shuffle(items).slice(0, 4).map(it => choice('tr2jp', it)), ...prev]));
    const m = match([...items, ...prevParts(l)], false); if (m) out.push(m);
    shuffle(items).slice(0, 2).forEach(it => out.push(listenOr(() => choice('listen', it), () => choice('tr2jp', it))));
    return out;
  },
  sents(l) {
    const ss = shuffle(l.unit.sents); const out = [];
    ss.slice(0, 5).forEach(s => out.push(build(s, 'tr2jp')));
    const shorts = ss.filter(shortTr);
    shorts.slice(0, 2).forEach(s => out.push(build(s, 'jp2tr')));
    ss.slice(-2).forEach(s => out.push(schoice(s)));
    if (ss.length) out.push(listenOr(() => build(ss[ss.length - 1], 'listen'), () => build(ss[ss.length - 1], 'tr2jp')));
    out.splice(2, 0, choice('tr2jp', pick(l.unit.words)));
    return out;
  },
  wordmix(l) {
    const ws = shuffle(l.unit.words); const out = [];
    ws.slice(0, 4).forEach(w => out.push(choice('jp2tr', w)));
    ws.slice(4, 8).forEach(w => out.push(choice('tr2jp', w)));
    out.push(match(ws.slice(8), false) || match(ws, false));
    ws.slice(0, 2).forEach(w => out.push(listenOr(() => choice('listen', w), () => choice('jp2tr', w))));
    return clean(shuffle(out));
  },
  review(l) {
    const u = l.unit; const out = [];
    if (u.kana) {
      shuffle(u.items).slice(0, 6).forEach(it => out.push(choice(pick(['kana2ro', 'ro2kana']), it)));
      out.push(match(u.items, true));
      shuffle(u.words).slice(0, 4).forEach(w => out.push(choice('jp2tr', w)));
      shuffle(u.items).slice(0, 2).forEach(it => out.push({ type: 'type', item: it }));
      out.push(listenOr(() => choice('listenKana', pick(u.items)), () => choice('kana2ro', pick(u.items))));
      return clean(shuffle(out));
    }
    const ws = shuffle(u.words);
    ws.slice(0, 3).forEach(w => out.push(choice('jp2tr', w)));
    ws.slice(3, 6).forEach(w => out.push(choice('tr2jp', w)));
    out.push(match(ws.slice(6), false) || match(ws, false));
    if (u.sents.length) {
      const ss = shuffle(u.sents);
      ss.slice(0, 4).forEach(s => out.push(build(s, 'tr2jp')));
      out.push(schoice(ss[4 % ss.length]));
      const sh = ss.find(shortTr); if (sh) out.push(build(sh, 'jp2tr'));
      out.push(listenOr(() => build(ss[5 % ss.length], 'listen'), () => build(ss[5 % ss.length], 'tr2jp')));
    } else {
      ws.slice(6, 10).forEach(w => out.push(choice(pick(['jp2tr', 'tr2jp']), w)));
      out.push(listenOr(() => choice('listen', ws[0]), () => choice('jp2tr', ws[0])));
    }
    return clean(shuffle(out));
  }
};
function exFor(it) {
  if (it.kind === 'kana') return pick([() => choice('kana2ro', it), () => choice('ro2kana', it), () => ({ type: 'type', item: it })])();
  if (it.kind === 'word') return choice(pick(['jp2tr', 'tr2jp', 'tr2jp']), it);
  return pick([() => build(it, 'tr2jp'), () => build(it, 'tr2jp'), () => shortTr(it) ? build(it, 'jp2tr') : schoice(it)])();
}
const PRACTICE = {
  weak() {
    const ids = Object.entries(S.weak).sort((a, b) => b[1] - a[1]).map(e => e[0]).filter(id => ITEMS[id]).slice(0, 12);
    const out = ids.map(id => exFor(ITEMS[id]));
    const pool = learnedUnits().flatMap(u => [...u.items, ...u.words, ...u.sents]);
    shuffle(pool).slice(0, Math.max(0, 8 - out.length)).forEach(it => out.push(exFor(it)));
    return shuffle(out);
  },
  mix() {
    const us = learnedUnits(); const words = shuffle(us.flatMap(u => [...u.words, ...u.items])); const sents = shuffle(us.flatMap(u => u.sents));
    const out = [...words.slice(0, 7).map(exFor), ...sents.slice(0, 4).map(exFor)];
    const m = match(us.flatMap(u => u.words), false); if (m) out.push(m);
    return shuffle(out);
  },
  kana() {
    const items = shuffle(learnedUnits().filter(u => u.kana).flatMap(u => u.items));
    const out = items.slice(0, 12).map(it => choice(pick(['kana2ro', 'ro2kana']), it));
    items.slice(12, 15).forEach(it => out.push({ type: 'type', item: it }));
    const m = match(items.slice(15), true); if (m) out.push(m);
    return shuffle(out);
  },
  listen() {
    const us = learnedUnits(); const out = [];
    shuffle(us.flatMap(u => u.words)).slice(0, 8).forEach(w => out.push(choice('listen', w)));
    shuffle(us.flatMap(u => u.sents)).slice(0, 4).forEach(s => out.push(build(s, 'listen')));
    if (out.length < 4) shuffle(us.flatMap(u => u.items)).slice(0, 10).forEach(it => out.push(choice('listenKana', it)));
    return shuffle(out);
  }
};

/* ═════════════ Ders motoru ═════════════ */
let L = null;
const PRAISE = ['Harika!', 'Mükemmel!', 'Çok iyi!', 'Süper!', 'Doğru!', 'Aferin!', 'すごい!'];
function startLesson(lesson, practiceMode) {
  L = { lesson, practice: practiceMode || null, hearts: 5, i: 0, done: 0, mistakes: 0, start: Date.now(), noListen: false, state: 'check' };
  const queue = practiceMode ? PRACTICE[practiceMode]() : BUILDERS[lesson.t](lesson);
  L.queue = queue.filter(Boolean); L.total = L.queue.length;
  if (!L.total) { L = null; toast('Önce birkaç ders bitirmelisin'); return; }
  $('#lesson').classList.remove('hidden'); document.body.classList.add('in-lesson');
  renderEx();
}
function renderEx() {
  const ex = L.queue[L.i]; L.ex = ex; L.sel = null; L.checker = null;
  const body = $('#lbody'); body.innerHTML = ''; body.className = 'lbody';
  void body.offsetWidth; body.classList.add('enter');
  setFoot(ex.type === 'intro' ? 'intro' : ex.type === 'match' ? 'match' : 'check');
  R[ex.type](ex, body);
  updateTop();
  window.__cur = ex;
}
function updateTop() {
  $('#lbar-fill').style.width = `${Math.round(100 * L.done / L.total)}%`;
  $('#lhearts').innerHTML = `<span class="heart">❤</span> ${L.hearts}`;
}
function setFoot(state, data = {}) {
  L.state = state; const f = $('#lfoot'), btn = $('#mainBtn'), skip = $('#skipBtn');
  f.className = 'lfoot' + (state === 'ok' ? ' ok' : state === 'bad' ? ' bad' : '');
  $('#fb').innerHTML = '';
  skip.classList.add('hidden');
  if (state === 'check' || state === 'match') {
    btn.textContent = 'KONTROL ET'; btn.disabled = true; btn.className = 'btn green';
    const lt = L.ex && ((L.ex.mode === 'listen') || (L.ex.mode === 'listenKana'));
    if (lt) { skip.classList.remove('hidden'); skip.textContent = 'Şu an dinleyemiyorum'; }
    else if (state === 'check') { skip.classList.remove('hidden'); skip.textContent = 'ATLA'; }
  } else if (state === 'intro') {
    btn.textContent = 'DEVAM'; btn.disabled = false; btn.className = 'btn green';
  } else {
    btn.textContent = 'DEVAM'; btn.disabled = false; btn.className = 'btn ' + (state === 'ok' ? 'green' : 'red');
    $('#fb').innerHTML = `<div class="fb-icon">${state === 'ok' ? '✓' : '✕'}</div><div class="fb-text"><div class="fb-title">${esc(data.title)}</div><div class="fb-body">${data.body || ''}</div></div>`;
  }
}
const setReady = v => { if (L.state === 'check' || L.state === 'match') $('#mainBtn').disabled = !v; };
function onMain() {
  if (!L) return;
  if (L.state === 'intro') { S.seen[L.ex.item.id] = 1; L.done++; return next(); }
  if (L.state === 'check') { if (!$('#mainBtn').disabled) doCheck(); return; }
  if (L.state === 'ok' || L.state === 'bad') next();
}
function onSkip() {
  if (!L) return;
  const lt = L.ex.mode === 'listen' || L.ex.mode === 'listenKana';
  if (lt) {
    L.noListen = true;
    L.queue = L.queue.map((e, i) => i > L.i && (e.mode === 'listen' || e.mode === 'listenKana') ? (e.type === 'build' ? build(e.item, 'tr2jp') : choice(e.mode === 'listen' ? 'jp2tr' : 'kana2ro', e.item)) : e);
    L.done++; return next();
  }
  L.checker = () => ({ ok: false }); doCheck();
}
function doCheck() {
  const r = L.checker ? L.checker() : { ok: false }; const ex = L.ex; const it = ex.item;
  if (r.ok) {
    L.done++; sfx('ok');
    if (L.practice && it && S.weak[it.id]) { S.weak[it.id]--; if (S.weak[it.id] <= 0) delete S.weak[it.id]; }
    const extra = ex.type === 'build' && ex.mode !== 'jp2tr' ? `<div class="fb-mean">${esc(it.tr)}</div>` : ex.type === 'build' ? `<div class="fb-mean">${esc(it.ro)}</div>` : '';
    setFoot('ok', { title: r.note ? 'Neredeyse!' : pick(PRAISE), body: (r.note ? `<div>${r.note}</div>` : '') + extra });
    if (it && it.kind !== 'kana' && ex.type !== 'match' && ex.mode !== 'listen') say(it);
  } else {
    L.mistakes++; L.hearts--; sfx('bad');
    if (it) { S.weak[it.id] = Math.min(5, (S.weak[it.id] || 0) + 1); }
    L.queue.push(ex.type === 'choice' ? choice(ex.mode, it) : ex.type === 'build' ? build(it, ex.mode) : ex);
    const body = ex.type === 'build' && ex.mode === 'jp2tr' ? `<div>${esc(it.tr)}</div><div class="ro">${esc(it.ro)}</div>` : answerHTML(it);
    setFoot('bad', { title: 'Doğru cevap:', body });
    $('#lbody').classList.add('shake');
  }
  save(); updateTop();
}
function next() {
  if (L.hearts <= 0) return failLesson();
  L.i++;
  if (L.i >= L.queue.length) return finishLesson();
  renderEx();
}
function closeLesson() {
  try { speechSynthesis.cancel(); } catch (e) { }
  L = null; $('#lesson').classList.add('hidden'); document.body.classList.remove('in-lesson'); render();
}
function failLesson() {
  const b = $('#lbody'); setFoot('intro'); $('#mainBtn').textContent = 'TEKRAR DENE'; L.state = 'retry';
  b.innerHTML = `<div class="endscreen"><div class="end-emoji">💔</div><h2>Canların bitti</h2><p>Sorun değil! Hatalar öğrenmenin parçası. Bir daha dene, bu sefer daha kolay olacak.</p></div>`;
  $('#mainBtn').onclick = () => { $('#mainBtn').onclick = onMain; const { lesson, practice } = L; startLesson(lesson, practice); };
}
function finishLesson() {
  const l = L.lesson; const secs = Math.round((Date.now() - L.start) / 1000);
  const answered = L.total + L.mistakes; const acc = Math.round(100 * (answered - L.mistakes) / Math.max(1, answered));
  let xp = L.practice ? 10 : (l.t === 'review' ? 15 : 10); if (!L.mistakes) xp += 5;
  const firstTime = l && !L.practice && !S.done[l.key];
  if (l && !L.practice) S.done[l.key] = 1;
  const before = curStreak(); addXP(xp); const after = curStreak();
  sfx('win');
  const b = $('#lbody'); b.className = 'lbody enter';
  b.innerHTML = `<div class="endscreen"><div class="end-emoji">${L.mistakes ? '🎉' : '🌟'}</div><h2>${L.mistakes ? 'Ders tamamlandı!' : 'Kusursuz ders!'}</h2>
    ${after > before ? `<p class="streak-up">🔥 Serin ${after} gün oldu!</p>` : ''}
    <div class="stats3"><div class="st xp"><div class="st-h">TOPLAM XP</div><div class="st-v">⚡ ${xp}</div></div>
    <div class="st acc"><div class="st-h">DOĞRULUK</div><div class="st-v">🎯 %${acc}</div></div>
    <div class="st time"><div class="st-h">SÜRE</div><div class="st-v">⏱ ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</div></div></div>
    ${firstTime && l.t === 'review' ? `<p class="unit-done">🏆 <b>${esc(l.unit.title)}</b> ünitesini bitirdin!</p>` : ''}</div>`;
  $('#lbar-fill').style.width = '100%';
  setFoot('intro'); L.state = 'end';
  $('#mainBtn').onclick = () => { $('#mainBtn').onclick = onMain; closeLesson(); scrollToCurrent(); };
}

/* ═════════════ Alıştırma çizicileri ═════════════ */
const spkBtn = (cls = '') => `<button class="spk ${cls}" data-spk="1" aria-label="Dinle">🔊</button>`;
const R = {
  intro(ex, b) {
    const it = ex.item, k = it.kind === 'kana';
    b.innerHTML = `<div class="intro"><div class="badge-new">${k ? 'YENİ HARF' : 'YENİ KELİME'}</div>
      <button class="intro-card" id="icard"><div class="ibig ${k ? 'kana' : ''}">${k ? esc(it.jp) : rb(it.jp, it.kana)}</div>
      <div class="iro">${esc(it.ro)}${k && trRead(it.ro) !== it.ro ? ` <span class="trread">Türkçe: <b>${esc(trRead(it.ro))}</b></span>` : ''}</div>
      ${k ? '' : `<div class="itr">${esc(it.tr)}</div>`}
      ${!k && it.kana !== it.jp ? `<div class="ikana">Okunuşu: ${esc(it.kana)}</div>` : ''}
      <div class="ispk">🔊 Dinlemek için dokun</div></button></div>`;
    $('#icard', b).onclick = () => say(it);
    say(it);
  },
  choice(ex, b) {
    const it = ex.item, m = ex.mode; let title, prompt, opt;
    const kanaOpt = o => `<span class="kopt">${esc(o.jp)}</span>`;
    const jpOpt = o => `<span class="jp">${rb(o.jp, o.kana)}</span>${m !== 'listen' && showRo(ex) ? `<span class="oro">${esc(o.ro)}</span>` : ''}`;
    if (m === 'jp2tr') { title = 'Bu ne demek?'; prompt = `<div class="pcard">${spkBtn()}<div><div class="jp pbig">${jpHTML(it)}</div>${roLine(it, ex)}</div></div>`; opt = o => esc(o.tr); }
    if (m === 'tr2jp') { title = `“${esc(it.tr)}” hangisi?`; prompt = ''; opt = jpOpt; }
    if (m === 'listen') { title = 'Duyduğunu seç'; prompt = `<div class="listen">${spkBtn('huge')}${`<button class="spk slow" data-slow="1" aria-label="Yavaş">🐢</button>`}</div>`; opt = jpOpt; }
    if (m === 'kana2ro') { title = 'Bu harf nasıl okunur?'; prompt = `<div class="pcard center">${spkBtn()}<div class="kbig">${esc(it.jp)}</div></div>`; opt = o => esc(o.ro); }
    if (m === 'ro2kana') { title = `“${esc(it.ro)}” hangisi?`; prompt = ''; opt = kanaOpt; }
    if (m === 'listenKana') { title = 'Duyduğun harfi seç'; prompt = `<div class="listen">${spkBtn('huge')}<button class="spk slow" data-slow="1" aria-label="Yavaş">🐢</button></div>`; opt = kanaOpt; }
    const grid = ['ro2kana', 'listenKana', 'kana2ro'].includes(m) ? 'grid2' : (m === 'tr2jp' || m === 'listen') ? 'grid2' : '';
    b.innerHTML = `<h2 class="ex-title">${title}</h2>${prompt}<div class="opts ${grid}">${ex.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="key">${i + 1}</span><span class="otext">${opt(o)}</span></button>`).join('')}</div>`;
    b.onclick = e => {
      const s = e.target.closest('[data-spk],[data-slow]'); if (s) { say(it, !!s.dataset.slow); return; }
      const btn = e.target.closest('.opt'); if (!btn || L.state !== 'check') return;
      $$('.opt', b).forEach(x => x.classList.remove('sel')); btn.classList.add('sel');
      L.sel = +btn.dataset.i; setReady(true); sfx('tap');
      const o = ex.opts[L.sel]; if (['tr2jp', 'ro2kana', 'listen', 'listenKana'].includes(m)) say(o);
    };
    L.checker = () => ({ ok: ex.opts[L.sel].id === it.id });
    if (m !== 'tr2jp' && m !== 'ro2kana') setTimeout(() => L && L.ex === ex && say(it), 250);
  },
  match(ex, b) {
    const left = shuffle(ex.items), right = shuffle(ex.items);
    b.innerHTML = `<h2 class="ex-title">Eşleri bul</h2><div class="match"><div class="mcol">${left.map(it => `<button class="opt m" data-id="${it.id}" data-s="L">${ex.kana ? `<span class="kopt">${esc(it.jp)}</span>` : `<span class="jp">${rb(it.jp, it.kana)}</span>`}</button>`).join('')}</div>
      <div class="mcol">${right.map(it => `<button class="opt m" data-id="${it.id}" data-s="R">${esc(ex.kana ? it.ro : it.tr)}</button>`).join('')}</div></div>`;
    let sel = null, matched = 0;
    b.onclick = e => {
      const btn = e.target.closest('.m'); if (!btn || btn.classList.contains('done') || L.state !== 'match') return;
      if (btn.dataset.s === 'L') say(ITEMS[btn.dataset.id]); else sfx('tap');
      if (!sel || sel === btn || sel.dataset.s === btn.dataset.s) { if (sel) sel.classList.remove('sel'); sel = sel === btn ? null : btn; if (sel) sel.classList.add('sel'); return; }
      if (sel.dataset.id === btn.dataset.id) {
        [sel, btn].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); }); sel = null; matched++;
        if (matched === ex.items.length) { L.state = 'check'; L.checker = () => ({ ok: true }); setTimeout(doCheck, 250); }
      } else {
        const a = sel; [a, btn].forEach(x => x.classList.add('wrong')); sfx('bad'); sel = null;
        setTimeout(() => [a, btn].forEach(x => x.classList.remove('wrong', 'sel')), 450);
      }
    };
    L.checker = () => ({ ok: false });
  },
  type(ex, b) {
    const it = ex.item, k = it.kind === 'kana';
    b.innerHTML = `<h2 class="ex-title">${k ? 'Bu harfi romaji ile yaz' : 'Bu kelimeyi romaji ile yaz'}</h2>
      <div class="pcard center">${spkBtn()}<div><div class="kbig ${k ? '' : 'word'}">${esc(it.jp)}</div>${k ? '' : `<div class="pmean">${esc(it.tr)}</div>`}</div></div>
      <input id="tin" class="tin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${k ? 'ör. ka' : 'ör. sakana'}">`;
    const inp = $('#tin', b); inp.oninput = () => setReady(inp.value.trim().length > 0);
    $('[data-spk]', b).onclick = () => say(it);
    setTimeout(() => inp.focus(), 50);
    L.checker = () => { const r = cmpRomaji(inp.value, it.ro); inp.disabled = true; return { ok: r > 0, note: r === 1 ? `Uzun ünlülere dikkat: <b>${esc(it.ro)}</b>` : '' }; };
  },
  build(ex, b) {
    const s = ex.item, m = ex.mode, isTr = m === 'jp2tr'; let title, prompt;
    if (m === 'tr2jp') { title = 'Bu cümleyi Japonca kur'; prompt = `<div class="bubble-row"><div class="sensei">🐱</div><div class="bubble">${esc(s.tr)}</div></div>`; }
    if (m === 'listen') { title = 'Duyduğun cümleyi kur'; prompt = `<div class="listen">${spkBtn('huge')}<button class="spk slow" data-slow="1" aria-label="Yavaş">🐢</button></div>`; }
    if (m === 'jp2tr') { title = 'Türkçeye çevir'; prompt = `<div class="bubble-row"><div class="sensei">🐱</div><div class="bubble">${spkBtn('sm')}<div><div class="jp">${jpHTML(s)}</div>${roLine(s)}</div></div></div>`; }
    const tile = t => isTr ? esc(t.w) : `<span class="jp">${rb(t.jp, t.kana)}</span>${S.settings.romaji ? `<span class="tro">${esc(t.ro)}</span>` : ''}`;
    b.innerHTML = `<h2 class="ex-title">${title}</h2>${prompt}<div class="ansline" id="ans"></div>
      <div class="bank">${ex.bank.map((t, i) => `<button class="tile" data-i="${i}">${tile(t)}</button>`).join('')}</div>
      ${!isTr ? `<button class="hintbtn" id="hint">💡 Kelime ipucu</button><div id="hintbox" class="hintbox hidden"></div>` : ''}`;
    const chosen = [];
    const draw = () => {
      $('#ans', b).innerHTML = chosen.map((i, p) => `<button class="tile" data-p="${p}">${tile(ex.bank[i])}</button>`).join('');
      $$('.bank .tile', b).forEach(t => t.classList.toggle('used', chosen.includes(+t.dataset.i)));
      setReady(chosen.length > 0);
    };
    b.onclick = e => {
      const sp = e.target.closest('[data-spk],[data-slow]'); if (sp) { say(s, !!sp.dataset.slow); return; }
      if (e.target.closest('#hint')) {
        const box = $('#hintbox', b);
        box.innerHTML = s.toks.map(t => { const w = DICT[t.jp]; return w ? `<div><span class="jp">${rb(w.jp, w.kana)}</span> — ${esc(w.tr)}</div>` : ''; }).filter(Boolean).join('') || 'Bu cümle için ipucu yok.';
        box.classList.toggle('hidden'); return;
      }
      if (L.state !== 'check') return;
      const t = e.target.closest('.tile'); if (!t) return;
      if (t.dataset.p !== undefined) chosen.splice(+t.dataset.p, 1);
      else { const i = +t.dataset.i; if (chosen.includes(i)) return; chosen.push(i); if (!isTr) say(ex.bank[i]); else sfx('tap'); }
      draw();
    };
    L.checker = () => {
      if (isTr) { const u = trLow(chosen.map(i => ex.bank[i].w).join(' ')); return { ok: u === trLow(trTokens(s.tr).join(' ')) }; }
      const u = chosen.map(i => ex.bank[i].jp).join(''); return { ok: u === s.jp || s.alts.includes(u) };
    };
    if (m === 'listen') setTimeout(() => L && L.ex === ex && say(s), 250);
  },
  schoice(ex, b) {
    const s = ex.item;
    b.innerHTML = `<h2 class="ex-title">Doğru çeviriyi seç</h2><div class="bubble-row"><div class="sensei">🐱</div><div class="bubble">${spkBtn('sm')}<div><div class="jp">${jpHTML(s)}</div>${roLine(s)}</div></div></div>
      <div class="opts">${ex.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="key">${i + 1}</span><span class="otext">${esc(o.tr)}</span></button>`).join('')}</div>`;
    b.onclick = e => {
      if (e.target.closest('[data-spk]')) { say(s); return; }
      const btn = e.target.closest('.opt'); if (!btn || L.state !== 'check') return;
      $$('.opt', b).forEach(x => x.classList.remove('sel')); btn.classList.add('sel'); L.sel = +btn.dataset.i; setReady(true); sfx('tap');
    };
    L.checker = () => ({ ok: ex.opts[L.sel].id === s.id });
    setTimeout(() => L && L.ex === ex && say(s), 250);
  }
};

/* ═════════════ Ana ekranlar ═════════════ */
let TAB = 'learn';
function render() {
  $$('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === TAB));
  renderStats();
  const v = $('#view');
  v.innerHTML = VIEWS[TAB]();
  if (TAB === 'learn') wirePath();
  if (TAB === 'words') wireWords();
  if (TAB === 'profile') wireProfile();
  if (TAB === 'practice') wirePractice();
}
function renderStats() {
  const st = curStreak(), g = S.settings.goal, tx = todayXP(), pct = Math.min(100, Math.round(100 * tx / g));
  $('#topstats').innerHTML = `<span class="ts flag">🇯🇵</span><span class="ts fire ${st ? '' : 'off'}">🔥 ${st}</span><span class="ts xp">⚡ ${S.xp}</span>
    <span class="ts goal" title="Günlük hedef"><span class="ring" style="--p:${pct}"></span> ${tx}/${g}</span>`;
  $('#side').innerHTML = `<div class="card"><div class="side-row"><span class="big-ico ${st ? '' : 'off'}">🔥</span><div><b>${st} günlük seri</b><div class="muted">${st ? 'Bugün de devam et!' : 'Bugün bir ders yap ve seriye başla!'}</div></div></div></div>
    <div class="card"><b>Günlük hedef</b><div class="goalbar"><div style="width:${pct}%"></div></div><div class="muted">${tx} / ${g} XP ${pct >= 100 ? '✅' : ''}</div></div>
    <div class="card"><b>⚡ ${S.xp} XP</b><div class="muted">${Object.keys(S.done).length} ders tamamlandı · En uzun seri ${S.best} gün</div></div>`;
}
const VIEWS = {
  learn() {
    const cur = currentLesson(); let html = ''; const offs = [0, 44, 70, 44, 0, -44, -70, -44];
    UNITS.forEach((u, ui) => {
      if (u.section) html += `<div class="section-h">${esc(u.section)}</div>`;
      const ud = u.lessons.every(l => S.done[l.key]);
      html += `<div class="unit" id="unit-${u.id}"><div class="unit-banner" style="--c:${u.color}"><div><div class="unit-num">ÜNİTE ${ui + 1}${ud ? ' · ✓' : ''}</div><div class="unit-title">${esc(u.title)}</div><div class="unit-sub">${esc(u.sub)}</div></div>
        <button class="tipbtn" data-tip="${u.id}">📖<span>İPUCU</span></button></div><div class="path">`;
      u.lessons.forEach((l, li) => {
        const done = !!S.done[l.key], open = isUnlocked(l), isCur = cur === l;
        const cls = isCur ? 'cur' : done ? 'done' : open ? 'open' : 'locked';
        html += `<div class="node-wrap" style="transform:translateX(${offs[li % offs.length]}px)">${isCur ? `<div class="start-tip">BAŞLA</div>` : ''}
          <button class="node ${cls} ${l.t === 'review' ? 'trophy' : ''}" style="--c:${u.color}" data-key="${l.key}" aria-label="${esc(l.name)}"><span>${!open ? '🔒' : done && l.t !== 'review' ? '✓' : esc(l.icon)}</span></button></div>`;
      });
      html += `</div></div>`;
    });
    html += `<div class="course-end">🎌 Yolun sonu… şimdilik! Yeni üniteler yolda.</div>`;
    return html;
  },
  practice() {
    const any = learnedUnits().length > 0; const nWeak = Object.keys(S.weak).length;
    const card = (mode, ico, t, d, dis) => `<button class="pcard-btn" data-mode="${mode}" ${dis ? 'disabled' : ''}><span class="pico">${ico}</span><span><b>${t}</b><span class="muted">${d}</span></span></button>`;
    return `<h1 class="page-h">Pratik</h1>${any ? '' : '<p class="muted">Pratik yapmak için önce Öğren sekmesinden bir ders bitir.</p>'}
      <div class="plist">
      ${card('weak', '🎯', 'Hatalarım', nWeak ? `${nWeak} zayıf nokta seni bekliyor` : 'Hata yaptığın kelimeler burada birikir', !any)}
      ${card('mix', '🔀', 'Karışık tekrar', 'Öğrendiğin her şeyden rastgele', !any)}
      ${card('kana', 'あ', 'Kana pratiği', 'Hiragana ve katakana okuma', !learnedUnits().some(u => u.kana))}
      ${card('listen', '🎧', 'Dinleme', 'Kulağını Japoncaya alıştır', !any || !('speechSynthesis' in window))}
      </div><p class="muted small">Her pratik 10 XP kazandırır ve serini korur.</p>`;
  },
  words() {
    return `<h1 class="page-h">Kelimeler</h1><input id="wsearch" class="search" placeholder="Ara: Türkçe, romaji veya Japonca…" autocomplete="off">
      <div id="wlist">${wordList('')}</div>`;
  },
  profile() {
    const s = S.settings; const tog = (k, t, d) => `<label class="setrow"><span><b>${t}</b>${d ? `<span class="muted">${d}</span>` : ''}</span><input type="checkbox" data-set="${k}" ${s[k] ? 'checked' : ''}><span class="sw"></span></label>`;
    const learned = learnedUnits().reduce((n, u) => n + u.words.length, 0);
    return `<h1 class="page-h">Profil</h1>
      <div class="card"><label class="muted small" for="pname">Adın</label><input id="pname" class="search" maxlength="24" value="${esc(s.name)}" placeholder="Adını yaz"></div>
      <div class="statgrid"><div class="sg"><span>🔥</span><b>${curStreak()}</b><small>Günlük seri</small></div><div class="sg"><span>⚡</span><b>${S.xp}</b><small>Toplam XP</small></div>
        <div class="sg"><span>📚</span><b>${Object.keys(S.done).length}/${ORDER.length}</b><small>Ders</small></div><div class="sg"><span>🈶</span><b>${learned}</b><small>Kelime</small></div></div>
      <h2 class="sub-h">Günlük hedef</h2><div class="goalpick">${[10, 20, 30, 50].map(g => `<button class="gp ${s.goal === g ? 'sel' : ''}" data-goal="${g}"><b>${g} XP</b><small>${{ 10: 'Rahat', 20: 'Normal', 30: 'Ciddi', 50: 'Çılgın' }[g]}</small></button>`).join('')}</div>
      <h2 class="sub-h">Ayarlar</h2><div class="card settings">
        ${tog('romaji', 'Romaji göster', 'Japoncanın Latin harfli okunuşu')}
        ${tog('furigana', 'Furigana göster', 'Kanjilerin üstündeki küçük okunuş')}
        ${tog('sfx', 'Ses efektleri')}
        ${tog('listen', 'Dinleme alıştırmaları', 'Kapalıysa dinleme soruları sorulmaz')}
        <label class="setrow"><span><b>Konuşma hızı</b><span class="muted">Japonca seslendirme</span></span><input type="range" id="rate" min="0.5" max="1.2" step="0.05" value="${s.rate}"></label>
        <button class="btn ghost small" id="testvoice">🔊 Sesi test et</button>
        ${tog('unlockAll', 'Tüm dersleri aç', 'Sırayla gitmek zorunda kalma')}
      </div>
      <h2 class="sub-h">Veriler</h2><div class="card col">
        <button class="btn blue" id="skipkana">あ Kanayı zaten biliyorum (Bölüm 1'i geç)</button>
        <button class="btn ghost" id="export">📤 İlerlemeyi yedekle (kodu kopyala)</button>
        <button class="btn ghost" id="import">📥 Yedekten geri yükle</button>
        <button class="btn ghost danger" id="reset">🗑️ Tüm ilerlemeyi sıfırla</button>
      </div>
      <p class="muted small center">Nihongo Yolu v${VERSION} · İlerleme bu cihazda saklanır.<br><button class="linkbtn" id="update">🔄 Güncellemeleri kontrol et</button></p>`;
  }
};
function wordList(q) {
  q = trLow(q.trim()); let html = '';
  UNITS.forEach(u => {
    const ws = u.words.filter(w => !q || trLow(w.tr).includes(q) || w.ro.includes(q) || w.jp.includes(q) || w.kana.includes(q) || trLow(trRead(w.ro)).includes(q));
    if (!ws.length) return;
    const started = unitStarted(u);
    html += `<div class="wunit ${started ? '' : 'dim'}"><div class="wunit-h" style="--c:${u.color}">${esc(u.title)} ${started ? '' : '<span class="muted small">· henüz başlamadın</span>'}</div>
      ${ws.map(w => `<button class="wrow" data-id="${w.id}"><span class="jp">${rb(w.jp, w.kana)}</span><span class="wro">${esc(w.ro)}</span><span class="wtr">${esc(w.tr)}</span><span class="wspk">🔊</span></button>`).join('')}</div>`;
  });
  return html || '<p class="muted">Sonuç yok.</p>';
}
function wireWords() {
  const inp = $('#wsearch'); inp.oninput = () => { $('#wlist').innerHTML = wordList(inp.value); };
  $('#wlist').onclick = e => { const r = e.target.closest('.wrow'); if (r) say(ITEMS[r.dataset.id]); };
}
function wirePractice() { $('#view').onclick = e => { const b = e.target.closest('[data-mode]'); if (b && !b.disabled) startLesson(null, b.dataset.mode); }; }
function wirePath() {
  $('#view').onclick = e => {
    const t = e.target.closest('[data-tip]'); if (t) { showTip(UNITS.find(u => u.id === t.dataset.tip)); return; }
    const n = e.target.closest('.node'); if (!n) return;
    const l = ORDER.find(x => x.key === n.dataset.key);
    if (!isUnlocked(l)) { toast('🔒 Önce önceki dersleri bitir'); return; }
    lessonSheet(l);
  };
}
function lessonSheet(l) {
  const u = l.unit; const done = S.done[l.key];
  modal(`<div class="sheet-h" style="--c:${u.color}"><div class="unit-num">ÜNİTE ${u.idx + 1} · ${esc(u.title)}</div><h3>${esc(l.name)}</h3><div class="muted">Ders ${l.li + 1} / ${u.lessons.length}${done ? ' · ✓ tamamlandı' : ''}</div></div>
    <div class="col"><button class="btn green" id="go">${done ? 'TEKRAR ET · +10 XP' : `BAŞLA · +${l.t === 'review' ? 15 : 10} XP`}</button><button class="btn ghost" id="tip2">📖 Ünite ipucunu oku</button></div>`, m => {
    $('#go', m).onclick = () => {
      closeModal();
      if (!S.tips[u.id] && l.li === 0) showTip(u, () => startLesson(l)); else startLesson(l);
    };
    $('#tip2', m).onclick = () => { closeModal(); showTip(u); };
  });
}
function showTip(u, then) {
  S.tips[u.id] = 1; save();
  modal(`<div class="tip"><div class="unit-num" style="color:${u.color}">ÜNİTE ${u.idx + 1} · İPUCU</div><h3>${esc(u.title)}</h3>${u.tip || ''}</div>
    <button class="btn green full" id="tipok">${then ? 'ANLADIM, BAŞLA' : 'TAMAM'}</button>`, m => {
    $('#tipok', m).onclick = () => { closeModal(); if (then) then(); };
  }, true);
}
function wireProfile() {
  const v = $('#view');
  $('#pname').onchange = e => { S.settings.name = e.target.value.trim(); save(); };
  v.onchange = e => { const k = e.target.dataset.set; if (k) { S.settings[k] = e.target.checked; save(); renderStats(); } };
  $('#rate').oninput = e => { S.settings.rate = +e.target.value; save(); };
  v.onclick = e => {
    const g = e.target.closest('[data-goal]'); if (g) { S.settings.goal = +g.dataset.goal; save(); render(); return; }
    const id = e.target.closest('button')?.id;
    if (id === 'testvoice') { speak('こんにちは。日本語を勉強しましょう。'); if (!jaVoice) toast('Japonca ses bulunamadı; cihazının varsayılan sesi kullanılıyor'); }
    if (id === 'skipkana') confirmBox('Bölüm 1 (hiragana + katakana) tamamlanmış sayılsın mı?', () => { UNITS.filter(u => u.kana).forEach(u => u.lessons.forEach(l => { S.done[l.key] = 1; })); save(); TAB = 'learn'; render(); scrollToCurrent(); toast('Bölüm 2 açıldı! 🎉'); });
    if (id === 'export') {
      const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
      (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject()).then(() => toast('Yedek kodu kopyalandı 📋')).catch(() => modal(`<h3>Yedek kodu</h3><textarea class="codebox" readonly>${code}</textarea><button class="btn green full" id="ok">TAMAM</button>`, m => { $('#ok', m).onclick = closeModal; $('textarea', m).select(); }));
    }
    if (id === 'import') modal(`<h3>Yedekten geri yükle</h3><p class="muted">Daha önce kopyaladığın yedek kodunu yapıştır.</p><textarea class="codebox" id="code"></textarea><div class="col"><button class="btn green" id="ok">YÜKLE</button><button class="btn ghost" id="no">VAZGEÇ</button></div>`, m => {
      $('#no', m).onclick = closeModal;
      $('#ok', m).onclick = () => { try { const d = JSON.parse(decodeURIComponent(escape(atob($('#code', m).value.trim())))); if (!d || typeof d.done !== 'object') throw 0; localStorage.setItem(KEY, JSON.stringify(d)); S = load(); closeModal(); render(); toast('İlerleme geri yüklendi ✅'); } catch (er) { toast('Kod geçersiz ❌'); } };
    });
    if (id === 'reset') confirmBox('Tüm ilerleme silinsin mi? Bu geri alınamaz.', () => { localStorage.removeItem(KEY); S = load(); render(); toast('Sıfırlandı'); });
    if (id === 'update') { if (navigator.serviceWorker) navigator.serviceWorker.getRegistrations().then(rs => Promise.all(rs.map(r => r.update()))).finally(() => location.reload()); else location.reload(); }
  };
}
function scrollToCurrent() {
  if (TAB !== 'learn') return;
  setTimeout(() => { const n = $('.node.cur'); if (n) n.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 80);
}

/* ═════════════ Modal / toast ═════════════ */
function modal(html, wire, tall) {
  const m = $('#modal'); m.innerHTML = `<div class="sheet ${tall ? 'tall' : ''}" role="dialog">${html}</div>`; m.classList.remove('hidden');
  m.onclick = e => { if (e.target === m) closeModal(); };
  if (wire) wire(m);
}
function closeModal() { $('#modal').classList.add('hidden'); $('#modal').innerHTML = ''; }
function confirmBox(msg, yes) {
  modal(`<h3>${esc(msg)}</h3><div class="col"><button class="btn red" id="yes">EVET</button><button class="btn ghost" id="no">VAZGEÇ</button></div>`, m => {
    $('#yes', m).onclick = () => { closeModal(); yes(); }; $('#no', m).onclick = closeModal;
  });
}
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200); }

/* ═════════════ Başlat ═════════════ */
function welcome() {
  modal(`<div class="welcome"><div class="end-emoji">🐱🇯🇵</div><h3>Nihongo Yolu'na hoş geldin!</h3>
    <p>Sıfırdan başlayıp hiragana, katakana ve N5 seviyesi Japoncayı öğreneceksin. Sonunda basit cümleler kurabileceksin.</p>
    <p class="muted">Her gün 10 dakika yeter. 🔥</p></div>
    <div class="col"><button class="btn green" id="w1">SIFIRDAN BAŞLA</button><button class="btn ghost" id="w2">Kanayı zaten biliyorum</button></div>`, m => {
    const done = () => { S.welcomed = true; save(); closeModal(); render(); scrollToCurrent(); };
    $('#w1', m).onclick = done;
    $('#w2', m).onclick = () => { UNITS.filter(u => u.kana).forEach(u => u.lessons.forEach(l => { S.done[l.key] = 1; })); done(); };
  }, true);
}
document.addEventListener('DOMContentLoaded', () => {
  $$('.nav-btn').forEach(b => b.onclick = () => { TAB = b.dataset.tab; render(); window.scrollTo(0, 0); if (TAB === 'learn') scrollToCurrent(); });
  $('#mainBtn').onclick = onMain;
  $('#skipBtn').onclick = onSkip;
  $('#lclose').onclick = () => { if (L && (L.state === 'end')) return closeLesson(); confirmBox('Dersten çıkmak istiyor musun? İlerlemen kaybolacak.', closeLesson); };
  document.addEventListener('keydown', e => {
    if (!L || !$('#modal').classList.contains('hidden')) return;
    if (e.key === 'Enter') { e.preventDefault(); const b = $('#mainBtn'); if (!b.disabled) b.click(); return; }
    if (/^[1-9]$/.test(e.key) && document.activeElement?.id !== 'tin') { const o = $$('#lbody .opt:not(.done)')[+e.key - 1]; if (o) o.click(); }
  });
  render();
  if (!S.welcomed) welcome(); else scrollToCurrent();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => { });
});
