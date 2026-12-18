const endpoint = 'https://graphql.anilist.co';

async function request(query, variables, signal) {
  const timeout = AbortSignal.timeout(20000);
  const r = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ query, variables }),
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  });

  if (!r.ok) throw Error(`AniList HTTP ${r.status}`);

  const j = await r.json();
  if (j.errors?.length || !j.data) {
    throw Error(j.errors?.[0]?.message || 'Ошибка AniList');
  }
  return j.data;
}

const query = `query($genre:String,$page:Int,$tags:[String]){
  Page(page:$page,perPage:50){
    media(type:MANGA,genre:$genre,isAdult:false,tag_in:$tags,sort:POPULARITY_DESC){
      id idMal title{romaji english native} coverImage{large}
      description(asHtml:false) genres tags{name rank isAdult} siteUrl
    }
  }
}`;

export async function recommendations(result, signal) {
  // Словарь допустимых (не взрослых) тегов AniList
  const vocabulary = await request('{GenreCollection MediaTagCollection{name isAdult}}', {}, signal);
  const valid = new Set(vocabulary.MediaTagCollection.filter((t) => !t.isAdult).map((t) => t.name));

  // Теги пользователя по убыванию веса
  const tags = Object.entries(result.tags)
    .filter(([t]) => valid.has(t))
    .sort((a, b) => b[1] - a[1])
    .map(([t]) => t);

  const used = new Set(); // чтобы одна манга не попала в обе группы
  const groups = [];

  for (const genre of result.genres) {
    const pool = new Map();

    const load = async (page, filter) => {
      const d = await request(query, { genre, page, tags: filter }, signal);
      for (const m of d.Page.media || []) {
        if (!used.has(m.id)) pool.set(m.id, m);
      }
    };

    if (tags.length) await load(1, tags.slice(0, 12));
    if (pool.size < 5) await load(1, null);
    if (pool.size < 5) await load(2, null);

    // Насколько манга подходит под теги пользователя
    const relevance = (m) =>
      (m.tags || []).reduce(
        (sum, t) =>
          sum + (!t.isAdult && valid.has(t.name) ? ((result.tags[t.name] || 0) * (t.rank || 0)) / 100 : 0),
        0
      );

    const list = [...pool.values()].sort((a, b) => relevance(b) - relevance(a)).slice(0, 5);
    list.forEach((m) => used.add(m.id));
    groups.push(list);
  }

  return groups;
}
