import assert from 'node:assert/strict';
import fs from 'node:fs';
import { questions, genres } from './js/data/Question.js';
import { moods, getMood } from './js/data/moods.js';
import { score } from './js/scoring.js';
import { illustrations } from './js/data/illustrations.js';
import { moodIconIds, createMoodIcon } from './js/moodIcons.js';

// ---------- Данные ----------
assert.equal(questions.length, 20);
assert.equal(genres.length, 17);
assert.equal(moods.length, 136);
assert.equal(new Set(Object.values(illustrations)).size, 20);

const pairs = new Set();

for (const q of questions) {
  assert.equal(q.answers.length, 8);
  assert.equal(new Set(q.answers.flatMap((a) => a.genres)).size, 16);
  assert.ok(
    fs.existsSync(`assets/illustrations/question-${String(illustrations[q.id]).padStart(2, '0')}.webp`)
  );

  for (const a of q.answers) {
    assert.equal(a.tags.length, 3);
    pairs.add([...a.genres].sort().join('|'));
    assert.ok(getMood(...a.genres));
  }
}

assert.equal(pairs.size, 136);

// getMood не зависит от порядка жанров
for (let i = 0; i < genres.length; i++) {
  for (let j = i + 1; j < genres.length; j++) {
    assert.equal(getMood(genres[i], genres[j]), getMood(genres[j], genres[i]));
  }
}

// ---------- Подсчёт баллов ----------
const s = score(
  questions,
  new Map(questions.map((q) => [q.id, q.answers.slice(0, 3).map((a) => a.id)]))
);
assert.equal(Object.values(s.totals).reduce((a, b) => a + b), 240);
assert.equal(Object.values(s.tags).reduce((a, b) => a + b), 180);
assert.ok(s.mood);

// ---------- SVG-значки (с заглушкой DOM) ----------
class N {
  constructor() {
    this.children = [];
    this.dataset = {};
  }
  setAttribute(k, v) {
    assert.notEqual(v, undefined);
  }
  appendChild(n) {
    this.children.push(n);
  }
}
globalThis.document = { createElementNS: () => new N() };

assert.equal(moodIconIds.length, 136);
for (const m of moods) {
  assert.ok(createMoodIcon(m.iconId).children.length);
}

console.log('OK: 20 questions, 160 answers, 136 pairs and icons, scoring, 20 images');
