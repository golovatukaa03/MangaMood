// MangaMood — 136 контурных эмблем. Без библиотек и innerHTML.
const NS = 'http://www.w3.org/2000/svg';

// Каждый мотив задан в собственной системе координат 0–100.
const motifs = {
  sword: 'M50 7 L60 23 L54 65 H68 V72 H54 V91 H46 V72 H32 V65 H46 L40 23 Z M50 15 V62',
  compass: 'M50 8 A42 42 0 1 0 50 92 A42 42 0 1 0 50 8 M50 17 L61 39 L83 50 L61 61 L50 83 L39 61 L17 50 L39 39 Z M50 17 V83 M17 50 H83',
  smile: 'M22 35 Q28 26 34 35 M66 35 Q72 26 78 35 M20 54 Q50 85 80 54',
  shield: 'M50 8 Q72 20 87 20 V48 Q87 75 50 92 Q13 75 13 48 V20 Q28 20 50 8 Z',
  crack: 'M57 8 L42 34 L59 47 L39 68 L48 92',
  star: 'M50 7 L60 36 L91 50 L60 62 L50 93 L39 62 L9 50 L39 36 Z',
  shadow: 'M17 86 Q4 61 24 42 Q39 26 35 8 Q73 19 83 48 Q97 73 79 88 Q50 72 17 86 Z',
  wings: 'M48 72 Q17 75 7 22 Q30 24 48 52 M52 72 Q83 75 93 22 Q70 24 52 52 M15 40 L43 62 M85 40 L57 62',
  heart: 'M50 88 C35 75 5 54 8 31 C11 8 38 8 50 29 C62 8 89 8 92 31 C95 54 65 75 50 88 Z',
  gear: 'M40 8 H60 L64 20 L74 24 L86 19 L96 36 L87 46 V54 L96 64 L86 81 L74 76 L64 80 L60 92 H40 L36 80 L26 76 L14 81 L4 64 L13 54 V46 L4 36 L14 19 L26 24 L36 20 Z M50 30 A20 20 0 1 0 50 70 A20 20 0 1 0 50 30',
  note: 'M36 72 V17 L78 8 V63 M36 72 C36 54 9 59 9 76 C9 93 36 88 36 72 M78 63 C78 45 51 50 51 67 C51 84 78 79 78 63 M36 30 L78 21',
  lens: 'M42 8 A34 34 0 1 0 42 76 A34 34 0 1 0 42 8 M66 66 L92 92',
  mirror: 'M50 6 C17 6 12 68 50 72 C88 68 83 6 50 6 Z M45 72 V92 H55 V72 M50 14 C27 14 24 61 50 64 C76 61 73 14 50 14 Z',
  bolt: 'M58 5 L20 55 H47 L39 95 L80 39 H53 Z',
  orbit: 'M12 70 C-3 49 73 5 88 30 C103 51 27 95 12 70 Z M76 17 L80 9 L84 17 L92 21 L84 25 L80 33 L76 25 L68 21 Z',
  twig: 'M15 88 Q50 60 83 12 M35 70 Q10 67 15 43 Q38 43 35 70 M52 52 Q75 58 83 36 Q60 30 52 52 M65 34 Q45 31 48 11 Q68 13 65 34',
  cup: 'M20 20 H80 L75 46 Q70 65 50 65 Q30 65 25 46 Z M20 25 H7 Q7 49 28 49 M80 25 H93 Q93 49 72 49 M50 65 V85 M30 90 H70',
  moon: 'M66 8 A43 43 0 1 0 88 76 A40 40 0 0 1 66 8 Z',
  hour: 'M18 8 H82 M18 92 H82 M25 8 V24 Q25 37 50 50 Q75 63 75 76 V92 M75 8 V24 Q75 37 50 50 Q25 63 25 76 V92 M32 82 L50 65 L68 82 Z',
  letter: 'M8 23 H92 V79 H8 Z M8 23 L50 55 L92 23 M8 79 L37 49 M92 79 L63 49',
  trail: 'M13 85 Q82 75 44 52 Q9 31 84 13 M26 88 Q93 75 57 51 Q27 32 92 23',
  map: 'M7 18 L35 8 L65 20 L93 10 V82 L65 92 L35 80 L7 90 Z M35 8 V80 M65 20 V92 M17 58 L28 38 L48 48 L78 32',
  planet: 'M50 13 A37 37 0 1 0 50 87 A37 37 0 1 0 50 13 M18 34 Q49 58 84 47 M19 66 Q48 48 79 71',
  flower: 'M50 47 C15 49 12 20 35 23 C28 0 65 0 65 23 C88 20 85 49 50 47 Z M50 47 V92 M50 75 Q18 74 22 56 Q45 56 50 75 M50 82 Q80 79 79 60 Q58 60 50 82',
  mountain: 'M5 87 L39 19 L54 48 L69 32 L95 87 Z M27 43 L39 35 L49 45',
  laurel: 'M50 92 Q6 72 14 18 M50 92 Q94 72 86 18 M15 31 Q0 24 8 12 Q22 17 15 31 M17 49 Q3 43 4 30 Q23 32 17 49 M25 66 Q7 63 9 49 Q28 48 25 66 M85 31 Q100 24 92 12 Q78 17 85 31 M83 49 Q97 43 96 30 Q77 32 83 49 M75 66 Q93 63 91 49 Q72 48 75 66',
  gate: 'M15 92 V43 A35 35 0 0 1 85 43 V92 M26 92 V43 A24 24 0 0 1 74 43 V92 M8 92 H92',
  drop: 'M50 8 Q12 52 22 72 A30 30 0 0 0 78 72 Q88 52 50 8 Z',
  wand: 'M14 86 L65 35 M20 92 L71 41 M68 8 L74 23 L91 29 L74 35 L68 52 L62 35 L45 29 L62 23 Z',
  ghost: 'M13 88 V42 A37 37 0 0 1 87 42 V88 L69 73 L50 88 L31 73 Z M33 40 V47 M67 40 V47',
  masks: 'M8 10 Q28 20 48 10 V43 Q28 72 8 43 Z M16 29 H23 M33 29 H40 M17 39 Q28 50 39 39 M52 42 Q72 52 92 42 V75 Q72 104 52 75 Z M60 61 H67 M77 61 H84 M61 79 Q72 66 83 79',
  tea: 'M12 35 H72 V57 Q72 82 42 82 Q12 82 12 57 Z M72 40 H82 Q98 40 90 58 Q85 65 72 65 M7 90 H84 M34 25 Q23 15 34 5 M51 25 Q40 15 51 5',
  crystal: 'M50 5 L83 31 L74 72 L50 95 L26 72 L17 31 Z M17 31 H83 M50 5 L35 31 L50 95 L65 31 Z',
  candle: 'M30 43 H70 V91 H30 Z M50 43 V32 M50 6 Q28 25 50 35 Q72 25 50 6 Z M18 91 H82',
  rain: 'M15 12 L7 30 M40 5 L32 23 M65 12 L57 30 M90 5 L82 23 M28 42 L20 60 M78 42 L70 60',
  thorn: 'M10 88 Q50 70 90 12 M28 76 L18 51 L43 64 M55 48 L48 22 L69 35 M70 32 L92 37',
  rune: 'M25 90 V10 L75 40 L25 62 M75 90 V55 L25 28',
  lyre: 'M24 10 Q4 10 12 39 L30 83 Q50 100 70 83 L88 39 Q96 10 76 10 M20 28 H80 M36 28 V83 M50 28 V90 M64 28 V83',
  book: 'M7 19 Q29 10 50 26 Q71 10 93 19 V82 Q71 73 50 89 Q29 73 7 82 Z M50 26 V89 M16 34 Q31 28 42 39 M58 39 Q69 28 84 34',
  rose: 'M50 50 C12 50 10 10 45 12 C80 0 95 40 60 50 C30 63 22 29 48 23 C72 18 76 45 50 40 M50 50 V93 M50 74 Q17 75 20 56 Q40 56 50 74 M50 83 Q80 81 80 62 Q60 63 50 83',
  flask: 'M36 7 H64 M40 7 V38 L13 78 Q8 93 25 93 H75 Q92 93 87 78 L60 38 V7 M25 64 H75 M40 77 H41 M58 83 H59',
  pot: 'M22 48 H78 L68 91 H32 Z M50 48 V10 M50 30 Q15 30 20 10 Q45 10 50 30 M50 39 Q85 39 80 19 Q55 19 50 39',
  horns: 'M18 48 Q3 25 17 5 Q18 30 40 39 M82 48 Q97 25 83 5 Q82 30 60 39',
  seal: 'M50 6 A44 44 0 1 0 50 94 A44 44 0 1 0 50 6 M50 17 L80 72 H20 Z M50 83 L20 28 H80 Z',
  eclipse: 'M50 9 A41 41 0 1 0 50 91 A41 41 0 1 0 50 9 M64 13 A37 37 0 0 0 64 87',
  antenna: 'M50 48 V90 M29 90 H71 M50 48 A5 5 0 1 0 50 38 A5 5 0 1 0 50 48 M32 26 Q15 43 32 60 M68 26 Q85 43 68 60 M18 12 Q-8 43 18 74 M82 12 Q108 43 82 74',
  house: 'M5 45 L50 7 L95 45 M15 38 V91 H85 V38 M40 91 V62 H60 V91 M24 45 H37 V58 H24 Z M65 45 H78 V58 H65 Z',
  eye: 'M5 50 Q50 6 95 50 Q50 94 5 50 Z M50 32 A18 18 0 1 0 50 68 A18 18 0 1 0 50 32',
  medal: 'M30 5 L50 30 L70 5 M50 30 A30 30 0 1 0 50 90 A30 30 0 1 0 50 30 M50 43 L55 55 L68 60 L55 65 L50 77 L45 65 L32 60 L45 55 Z',
  reflection: 'M25 85 L75 15 M47 85 L85 47 M15 53 L53 15',
  person: 'M50 9 A15 15 0 1 0 50 39 A15 15 0 1 0 50 9 M18 88 Q18 48 50 48 Q82 48 82 88 Z',
  clock: 'M50 8 A42 42 0 1 0 50 92 A42 42 0 1 0 50 8 M50 20 V50 L72 62 M50 8 V15 M92 50 H85 M50 92 V85 M8 50 H15',
  clef: 'M56 90 C85 88 75 46 48 49 C16 52 25 86 52 76 C83 62 28 30 52 7 C73 -9 72 26 48 42 C8 68 24 91 56 90 Z',
  staff: 'M5 24 H95 M5 36 H95 M5 48 H42 M58 48 H95 M5 60 H42 M58 60 H95 M5 72 H95 M45 37 L55 63',
  maze: 'M8 92 V8 H92 V92 H30 V30 H70 V70 H48 V48 H59 M8 70 H19 M81 19 H19 V59',
  sprout: 'M50 92 V42 M50 55 Q12 55 10 18 Q48 18 50 55 M50 42 Q88 42 90 5 Q52 5 50 42 M25 92 H75',
  door: 'M18 92 V8 H82 V92 M28 92 V18 L69 28 V92 Z M57 57 H60 M8 92 H92',
  finish: 'M10 92 V10 M90 92 V10 M10 30 Q50 55 90 30 M10 48 Q50 73 90 48',
  steam: 'M20 90 Q5 62 35 47 Q62 32 42 10 Q83 25 70 51 Q53 75 80 90 M42 48 V54 M59 48 V54',
};

// Порядок соответствует id в moods.js. + = рядом, / = вложение, ^ = акцент.
// Дизайны разделены пробелами/переносами строк (по 16 штук в строке для удобства).
const designs = `
  sword+compass sword+smile shield/crack sword^star sword+shadow wings/star gear/heart sword+note
  sword+lens sword+mirror/crack shield/heart orbit/bolt sword+twig wings/cup sword+moon sword+hour

  compass+smile compass+letter compass^rune compass+trail^ghost compass^star compass+gear note+trail map+lens
  mirror/compass compass^heart^heart planet+compass trail+flower mountain+laurel gate/compass^moon compass+hour

  smile+drop wand+smile ghost/smile star+smile gear/smile note+smile lens+smile masks
  heart/smile planet/smile tea/smile cup/smile ghost^star smile+hour

  crystal/crack candle^shadow star+drop gear/crack note+drop lens/crack mirror/crack heart/bolt
  planet+drop flower^rain cup/crack moon+drop hour/crack thorn^star flower/star gear/rune

  lyre+twig book+lens mirror/rune rose+moon orbit/flask pot^star cup/rune moon^horns
  seal/crack laurel/star gear/ghost note+eclipse lens+shadow mirror/shadow heart^thorn antenna+eclipse
  house^shadow cup/crack^shadow moon+eye hour+shadow

  wings/gear note^star medal+lens crystal/reflection heart^star^star orbit/star tea^star wings/cup^star
  moon/star star+hour gear/note gear+lens gear/person wings/heart^gear orbit/gear tea+gear
  cup+gear gear+moon gear+clock

  note+lens clef+mirror heart/note orbit/note note+tea note+laurel note+moon staff^note
  eye+lens letter/heart orbit/lens tea+lens cup+lens lens+moon maze/hour mirror/heart
  orbit/mirror mirror+twig laurel/mirror mirror+moon mirror/eye^crack orbit/heart book^heart heart+laurel
  heart+moon heart+hour planet+tea orbit/cup planet^star antenna+hour sprout+laurel tea^steam
  door+hour cup+moon finish+clock moon+hour
`.trim().split(/\s+/);

export const moodIconIds = Object.freeze(
  designs.map((_, i) => `mood-${String(i + 1).padStart(3, '0')}`)
);

// Превращает строку-дизайн в список мотивов с позицией и размером
function layout(design) {
  const [base, ...accents] = design.split('^');
  const parts = base.split('+');
  const result = [];

  parts.forEach((part, i) => {
    const [outer, inner] = part.split('/');
    const single = parts.length === 1;
    const size = single ? (accents.length ? 70 : 82) : 53;
    const x = single ? (100 - size) / 2 : i === 0 ? 4 : 43;
    const y = single ? (100 - size) / 2 : i === 0 ? 13 : 37;

    result.push({ motif: outer, x, y, size });
    if (inner) {
      result.push({ motif: inner, x: x + size * 0.28, y: y + size * 0.28, size: size * 0.44 });
    }
  });

  accents.forEach((motif, i) => {
    result.push({ motif, x: i === 0 ? 69 : 7, y: i === 0 ? 5 : 69, size: 25 });
  });

  return result;
}

export function createMoodIcon(iconId, { color = 'currentColor', size = 100, label = '' } = {}) {
  const index = moodIconIds.indexOf(
    typeof iconId === 'number' ? `mood-${String(iconId).padStart(3, '0')}` : iconId
  );
  if (index < 0) throw new RangeError(`Unknown mood icon: ${iconId}`);

  const svg = document.createElementNS(NS, 'svg');
  const attrs = {
    viewBox: '0 0 100 100',
    width: size,
    height: size,
    fill: 'none',
    stroke: color,
    'stroke-width': '1.45',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    class: 'mood-icon',
    focusable: 'false',
  };
  for (const [key, value] of Object.entries(attrs)) {
    svg.setAttribute(key, String(value));
  }

  if (label) {
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', label);
  } else {
    svg.setAttribute('aria-hidden', 'true');
  }
  svg.dataset.iconId = moodIconIds[index];

  for (const { motif, x, y, size: s } of layout(designs[index])) {
    const group = document.createElementNS(NS, 'g');
    group.setAttribute('transform', `translate(${x} ${y}) scale(${s / 100})`);

    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', motifs[motif]);
    path.setAttribute('vector-effect', 'non-scaling-stroke');

    group.appendChild(path);
    svg.appendChild(group);
  }

  return svg;
}

export function renderMoodIcon(container, iconId, options) {
  const icon = createMoodIcon(iconId, options);
  container.replaceChildren(icon);
  return icon;
}
