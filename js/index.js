import { renderQuiz, reset } from './quiz.js';
import { renderResults, cancelResults } from './results.js';

let result = null;

function finish(value) {
  result = value;
  location.hash = '#results';
}

function restart() {
  reset();
  result = null;
  location.hash = '#quiz';
}

const app = document.querySelector('#app');
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');

function element(tag, text, cls) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}

// ---------- Меню ----------
function closeMenu() {
  nav.hidden = true;
  menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
  nav.hidden = !nav.hidden;
  menu.setAttribute('aria-expanded', String(!nav.hidden));
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
});

nav.addEventListener('click', closeMenu);

// ---------- Главная ----------
function link(text, href) {
  const a = element('a', text, 'cta');
  a.href = href;
  return a;
}

function home() {
  const hero = element('section', null, 'hero');
  const copy = element('div');
  copy.append(
    element('div', '✧ ❦ ✧', 'ornament'),
    element('h1', 'Найди историю, которая тебе откликнется'),
    element('p', 'Иногда подходящая история начинается с понимания собственного настроения.'),
    link('Пройти тест →', '#quiz'),
    element('p', '20 вопросов · Персональная подборка', 'small')
  );

  const img = element('img');
  img.src = 'assets/tree.webp';
  img.alt = 'Акварельное сказочное дерево с цветами и книгами';
  hero.append(copy, img);

  const features = element('section', null, 'features');
  for (const text of [
    '♡  Почувствуй своё настроение',
    '❦  Открой новые истории',
    '✧  Получи персональную подборку',
  ]) {
    features.append(element('span', text));
  }

  app.replaceChildren(hero, features);
}

// ---------- Роутинг по hash ----------
function render() {
  closeMenu();
  cancelResults();

  if (location.hash === '#quiz') {
    renderQuiz(app, finish);
  } else if (location.hash === '#results' && result) {
    renderResults(app, result, restart);
  } else {
    home();
  }
}

window.addEventListener('hashchange', render);
render();
