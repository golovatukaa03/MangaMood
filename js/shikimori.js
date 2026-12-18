// Публичный каталог. Браузер сам управляет User-Agent; секреты не используются.
const endpoint = 'https://shikimori.one/api/mangas/';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Очередь: запросы идут по одному, с паузой между ними
let queue = Promise.resolve();

export function russianMedia(id, signal) {
  if (!Number.isInteger(id) || id <= 0) return Promise.resolve(null);

  const job = queue.then(async () => {
    if (signal?.aborted) return null;

    try {
      const timeout = AbortSignal.timeout(8000);
      const r = await fetch(endpoint + id, {
        headers: { Accept: 'application/json' },
        signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
      });

      if (!r.ok) return null;

      const m = await r.json();
      return Number(m.id) === id ? m : null;
    } catch {
      return null;
    } finally {
      await wait(750);
    }
  });

  queue = job.catch(() => null);
  return job;
}
