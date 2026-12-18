import { score } from './scoring.js';
import { questions } from './data/Question.js';
import { illustrations } from './data/illustrations.js';

const shuffle = (items) => {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

let order;
let index = 0;
let selections = new Map();

export function reset() {
  order = shuffle(questions).map((q) => ({ ...q, answers: shuffle(q.answers) }));
  index = 0;
  selections = new Map();
}

function el(tag, text, cls) {
  const n = document.createElement(tag);
  if (text) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}

export function renderQuiz(root, onFinish, animate = true) {
  if (!order) reset();

  const q = order[index];
  const selected = selections.get(q.id) || [];
  const isLast = index === order.length - 1;

  // ---------- Каркас страницы ----------
  const page = el('section', null, 'quiz-page' + (animate ? ' turn' : ''));
  const meta = el('div', `❦  Страница ${index + 1} из ${order.length}  ❦`, 'quiz-meta');

  const progress = el('div', null, 'quiz-progress');
  const bar = el('span');
  bar.style.width = `${((index + 1) / order.length) * 100}%`;
  progress.append(bar);

  const img = el('img', null, 'quiz-art');
  img.src = `assets/illustrations/question-${String(illustrations[q.id]).padStart(2, '0')}.webp`;
  img.alt = '';

  const title = el('h1', q.text, 'question-title');
  title.tabIndex = -1;

  const hint = el('p', 'Выбери от одного до трёх ответов в порядке важности: I, II, III.', 'quiz-hint');
  const answers = el('div', null, 'answers');

  const status = el('p', null, 'quiz-status');
  status.setAttribute('aria-live', 'polite');

  const nav = el('div', null, 'quiz-nav');
  const back = el('button', '← Назад');
  const next = el('button', isLast ? 'Завершить →' : 'Далее →');
  back.disabled = index === 0;
  next.disabled = !selected.length;

  // ---------- Обновление кнопок ответов ----------
  const buttons = [];

  function update() {
    buttons.forEach(([a, b, r]) => {
      const i = selected.indexOf(a.id);
      b.setAttribute('aria-pressed', String(i >= 0));
      r.textContent = i >= 0 ? ['I', 'II', 'III'][i] : '○';
    });
    next.disabled = !selected.length;
    status.textContent = `Выбрано: ${selected.length} из 3`;
  }

  // ---------- Ответы ----------
  for (const a of q.answers) {
    const b = el('button', null, 'answer');
    const r = el('span', null, 'rank');
    r.setAttribute('aria-hidden', 'true');
    b.append(r, el('span', a.text));
    buttons.push([a, b, r]);

    b.addEventListener('click', () => {
      const i = selected.indexOf(a.id);

      if (i >= 0) {
        selected.splice(i, 1);
      } else if (selected.length < 3) {
        selected.push(a.id);
      } else {
        status.textContent = 'Можно выбрать только три ответа. Сними один из выбранных.';
        return;
      }

      selections.set(q.id, selected);
      update();
    });

    answers.append(b);
  }

  update();

  // ---------- Навигация ----------
  back.addEventListener('click', () => {
    index--;
    renderQuiz(root, onFinish);
  });

  next.addEventListener('click', () => {
    if (!selected.length) return;

    if (index < order.length - 1) {
      index++;
      renderQuiz(root, onFinish);
    } else {
      onFinish(score(order, selections));
    }
  });

  nav.append(back, next);
  page.append(meta, progress, img, title, el('div', '❦', 'ornament'), hint, answers, status, nav);
  root.replaceChildren(page);

  if (animate) {
    title.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}
