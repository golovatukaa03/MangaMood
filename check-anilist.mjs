import { validateAniListVocabulary } from './js/data/Question.js';

try {
  const result = await validateAniListVocabulary();
  console.log(result);
  if (!result.ok) process.exitCode = 1;
} catch (e) {
  console.error('Не удалось проверить AniList:', e.message);
  process.exitCode = 1;
}
