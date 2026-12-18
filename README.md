# MangaMood

Учебное SPA для рекомендаций манги, манхвы и маньхуа по литературному настроению. HTML5, CSS3, JavaScript ES modules, DOM API, Fetch API, SVG. Без фреймворков, аккаунтов и секретных ключей.

## Запуск
Распакуйте архив. В терминале из папки с index.html выполните `python -m http.server 8000` (или `python3 -m http.server 8000`), затем откройте http://localhost:8000. Можно использовать Live Server в VS Code. Не открывайте index.html через file://: ES modules требуют HTTP. Для рекомендаций и Marck Script необходим интернет. Так же с помощью GitHubPages - https://golovatukaa03.github.io/MangaMood/

## Структура
- index.html — шапка, меню, контейнер приложения, подвал.
- css/main.css, quiz.css, results.css — оформление, адаптивность, анимация.
- js/index.js — маршруты #home, #quiz, #results, меню.
- js/quiz.js — перемешивание, ранжирование, переходы.
- js/data/Question.js — 20 вопросов, 160 ответов, жанры и теги.
- js/data/illustrations.js — постоянная привязка изображений.
- js/data/moods.js, js/moodIcons.js — 136 настроений и SVG.
- js/scoring.js — подсчёт баллов.
- js/anilist.js — публичный GraphQL API, проверка доступных тегов и подбор.
- js/shikimori.js, localization.js — сопоставление по idMal, русские названия и описания, резервный оригинал.
- js/results.js — карточки двух подборок.
- assets/ — дерево, пергамент, 20 WebP, резервная обложка.

## DOM-дерево
```
document
└── html
    ├── head (meta, title, CSS, module)
    └── body
        ├── header (a.brand, button#menu, nav#nav)
        ├── main#app
        │   ├── section.hero / section.features (главная)
        │   ├── section.quiz-page (вопрос, img, answers, buttons)
        │   └── section.result-page (SVG, h1, описание, 2 section.recommendations, article.work-card)
        └── footer
```
Динамические элементы создаются через createElement/createElementNS, append/appendChild, replaceChildren, textContent, setAttribute; события — addEventListener, выбор узлов — querySelector. Навигация через hashchange. Ответы сохраняются в памяти при переходах назад; обновление браузера сбрасывает тест.

## Алгоритм
1–3 ответа на вопрос, в порядке выбора. Жанры получают 3/2/1 балла, каждый тег — 1. При равенстве учитывается число первых, затем вторых выборов, затем фиксированный порядок жанров. Два ведущих жанра определяют настроение. AniList возвращает кандидатов по каждому жанру и до 12 наиболее весомых доступных тегов; сортировка учитывает вес тегов и их rank в каталоге. При нехватке кандидатов фильтр тегов ослабляется. Повторы исключаются по AniList ID. Shikimori запрашивается последовательно по idMal, без секретов; при отсутствии данных сохраняется оригинал. Описания сокращаются до 190 символов. При ошибке AniList показывается настроение и кнопка повторного запроса.



## Исправленная сборка
Сверены все 20 вопросов и 160 текстов ответов с исходным DOCX; файл настроений и SVG совпадает с сохранёнными исходниками. Исправлена привязка иллюстраций 9–10 и 13–17, добавлены тайм-ауты запросов и сообщение при запуске без HTTP. Автоматические тесты и проверка синтаксиса пройдены. Проверка Chromium не завершилась за отведённое время; живые API не подтверждены.
