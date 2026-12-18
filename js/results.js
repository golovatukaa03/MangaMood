import { createMoodIcon } from './moodIcons.js';
import { recommendations } from './anilist.js';
import { genreNames, localize, shortText } from './localization.js';

function el(tag, text, cls) {
  const n = document.createElement(tag);
  if (text) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}

let controller;

export function cancelResults() {
  controller?.abort();
}

export function renderResults(root, result, restart) {
  cancelResults();
  controller = new AbortController();
  const signal = controller.signal;

  const page = el('section', null, 'quiz-page result-page');
  const mood = result.mood;

  page.append(
    el('div', '❦ Твоё литературное настроение ❦', 'quiz-meta'),
    createMoodIcon(mood.iconId, { size: 112, color: '#967d68', label: mood.iconConcept }),
    el('h1', mood.title, 'question-title'),
    el('p', mood.description, 'mood-description'),
    el('p', result.genres.map((g) => genreNames[g]).join(' · '), 'genre-label'),
    el('div', '❦', 'ornament')
  );

  const content = el('div');
  const again = el('button', 'Пройти тест заново', 'cta');
  again.addEventListener('click', restart);
  page.append(content, again);

  root.replaceChildren(page);
  window.scrollTo(0, 0);

  async function load() {
    content.replaceChildren(el('p', 'Подбираем истории…', 'loading'));

    try {
      const groups = await recommendations(result, signal);
      if (signal.aborted) return;

      content.replaceChildren();

      groups.forEach((list, i) => {
        const section = el('section', null, 'recommendations');
        section.append(
          el('h2', i ? 'Возможно, тебе тоже понравится' : 'Истории для твоего настроения', 'question-title'),
          el('p', genreNames[result.genres[i]], 'genre-label')
        );

        if (list.length < 5) {
          section.append(el('p', `Найдено произведений: ${list.length} из 5.`));
        }

        for (const m of list) {
          const card = el('article', null, 'work-card');

          const img = el('img');
          img.src = m.coverImage?.large || 'assets/cover-placeholder.svg';
          img.alt = 'Обложка';
          img.loading = 'lazy';
          img.addEventListener(
            'error',
            () => {
              img.src = 'assets/cover-placeholder.svg';
            },
            { once: true }
          );

          const copy = el('div');
          const title = el('a', m.title?.romaji || m.title?.english || 'Без названия', 'work-title');
          title.href = `https://anilist.co/manga/${m.id}`;
          title.target = '_blank';
          title.rel = 'noopener noreferrer';

          const original = el('p', null, 'original');
          const desc = el('p', shortText(m.description));

          copy.append(
            title,
            original,
            el('p', (m.genres || []).map((g) => genreNames[g] || g).join(' · '), 'genre-label'),
            desc
          );
          card.append(img, copy);
          section.append(card);

          // Подменяем текст русской версией, когда она загрузится
          localize(m, signal)
            .then((l) => {
              if (signal.aborted) return;
              title.textContent = l.title;
              original.textContent = l.title !== l.original ? l.original : '';
              desc.textContent = l.description;
            })
            .catch(() => {});
        }

        content.append(section);
      });
    } catch (e) {
      if (signal.aborted) return;

      const retry = el('button', 'Повторить запрос', 'cta');
      retry.addEventListener('click', load);
      content.replaceChildren(
        el('p', 'Не удалось получить рекомендации. Твоё настроение сохранено на этой странице. Проверь интернет и повтори запрос.'),
        retry
      );
    }
  }

  load();
}
