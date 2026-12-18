import { russianMedia } from './shikimori.js';

export const genreNames = {
  Action: 'Боевик',
  Adventure: 'Приключения',
  Comedy: 'Комедия',
  Drama: 'Драма',
  Fantasy: 'Фэнтези',
  Horror: 'Ужасы',
  'Mahou Shoujo': 'Махо-сёдзё',
  Mecha: 'Меха',
  Music: 'Музыка',
  Mystery: 'Детектив',
  Psychological: 'Психология',
  Romance: 'Романтика',
  'Sci-Fi': 'Научная фантастика',
  'Slice of Life': 'Повседневность',
  Sports: 'Спорт',
  Supernatural: 'Сверхъестественное',
  Thriller: 'Триллер',
};

// Убирает HTML/BBCode-разметку и обрезает описание до ~190 символов
export function shortText(value) {
  const cleaned = String(value || '')
    .replace(/<br\s*\/?\s*>/gi, ' ')
    .replace(/\[\/?[^\]]+\]/g, '');

  const plain = new DOMParser()
    .parseFromString(cleaned, 'text/html')
    .body.textContent.replace(/\s+/g, ' ')
    .trim();

  if (!plain) return 'Описание пока отсутствует.';
  if (plain.length <= 190) return plain;

  const cut = plain.slice(0, 190);
  return cut.slice(0, Math.max(cut.lastIndexOf(' '), 100)) + '…';
}

export async function localize(m, signal) {
  const ru = await russianMedia(m.idMal, signal);
  const original = m.title?.romaji || m.title?.english || m.title?.native || 'Без названия';

  return {
    title: ru?.russian || original,
    original,
    description: shortText(ru?.description || m.description),
    localized: Boolean(ru?.russian && ru?.description),
  };
}
