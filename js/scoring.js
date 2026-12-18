import { genres, rankWeights, tagWeight } from './data/Question.js';
import { getMood } from './data/moods.js';

export function score(questions, selections) {
  const totals = Object.fromEntries(genres.map((g) => [g, 0]));
  const first = { ...totals };
  const second = { ...totals };
  const tags = {};

  for (const q of questions) {
    const ids = selections.get(q.id) || [];

    if (ids.length < 1 || ids.length > 3 || new Set(ids).size !== ids.length) {
      throw Error('Необходимо ответить на каждый вопрос');
    }

    ids.forEach((id, i) => {
      const a = q.answers.find((a) => a.id === id);
      if (!a) throw Error('Неизвестный ответ');

      for (const g of a.genres) {
        totals[g] += rankWeights[i];
        if (i === 0) first[g]++;
        if (i === 1) second[g]++;
      }

      for (const t of a.tags) {
        tags[t] = (tags[t] || 0) + tagWeight;
      }
    });
  }

  // Сортировка: сумма баллов → число первых мест → число вторых мест → порядок в списке жанров
  const ranked = [...genres].sort(
    (a, b) =>
      totals[b] - totals[a] ||
      first[b] - first[a] ||
      second[b] - second[a] ||
      genres.indexOf(a) - genres.indexOf(b)
  );

  return {
    genres: ranked.slice(0, 2),
    totals,
    tags,
    mood: getMood(...ranked.slice(0, 2)),
  };
}
