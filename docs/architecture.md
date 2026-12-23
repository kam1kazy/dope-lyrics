# Архитектура

## Поток

```
Telegram-чат
  → user-сеанс mtcute читает историю
  → filterHistory (слова, абзацы, хештеги, реакции)
  → chatHistory.json
  → Prisma seed (source = TELEGRAM)
  → Postgres
  → GraphQL `lyrics`
  → карусель на Next

Apple Notes
  → AppleScript (папка Notes → Desktop/Dope Notes Export)
  → zip или папка .txt
  → importAppleNotesFromFiles (CLI или бот /notes)
  → source = APPLE_NOTES
```

Команды бота: `/chatid`, `/app`, `/bd` (статистика, парсинг, посев, очистка), `/notes` (скрипт и zip Apple Notes).
Кнопки `/bd` и `/notes` проверяют `BOT_ADMIN_ID`.

Клиент: Next 16, React 19, Apollo Client 4 (`HttpLink`, хуки из `@apollo/client/react`), FSD, shadcn (Chakra снят). Фразы режутся по `\n`; скорость карусели — слайдер в drawer.
Пауза — клик по экрану. На паузе у текущей фразы кнопка «Открыть» → диалог (полный текст, скрыть, избранное, эталон). Порядок на клиенте; теги, реакции, период, полки и ключевые слова — в GraphQL. Эталон — `isReference` в базе, не тег. Drawer закрывается свайпом вниз.

Слои в `client/src`: `app` (роутер Next) → `widgets` → `features` → `entities` → `shared`.
Импорт только вниз. Публичный API слайса — `index.ts`. Слой `pages` не используем: конфликт с Next `src/pages`.

## Сервер: модули (не FSD)

Два процесса: `bun src/app/index.ts` (HTTP) и `bun src/mtcute/index.ts` (Telegram).

```
server/src/
  app/           — HTTP entry, Elysia, shutdown
  config/        — env (http + parseBotEnv), cors, security
  infrastructure/ — Prisma singleton
  graphql/       — typeDefs, тонкие resolvers → modules
  modules/
    lyrics/      — service, parse (mt→JSON), persist (seed)
    users/       — service (owner, loadUsers, GraphQL list)
    ai/          — polza-клиент, промпт автора, учёт расхода, правка склейки
    track-texts/ — тексты из генератора (три снимка, «Готово»)
  mtcute/        — bot + admin client, commands, guards
```

GraphQL resolvers только вызывают `lyricsService` / `usersService`. Бот — те же service, не дублирует Prisma.

## Telegram: бот и домен

Публичный сервер не нужен, чтобы забрать заметки.

| Задача | Нужен домен |
| --- | --- |
| Прочитать историю чата | Нет. Нужен user-сеанс и процесс на компе |
| Команды `/bd`, `/notes`, `/chatid` | Нет. mtcute по MTProto, не webhook |
| Mini App `/app` внутри Telegram | Да, HTTPS в BotFather |
| Бот, когда комп выключен | Да |

Парсинг делает `tgAdmin` (аккаунт), не бот. Токен — для кнопок.
История чата типизирована через `Message` / `MessageEntity` / `Peer` из `@mtcute/core`. `getChatHistory` собирает `ILyric[]`. `editDate` — `Date | null`. FLOOD_WAIT — `unknown` + сужение.

Два клиента в `server/src/mtcute/index.ts`:

1. Бот — `BOT_TOKEN`
2. Админ — телефон + 2FA + код. Нужен для `getHistory`

`parseBotEnv()` в `config/env.ts` — только для mtcute. HTTP не требует TG-секретов.

## Проверка бота

Из репо токен не достать.

1. @BotFather → список ботов.
2. Написать `/start`: ответ = где-то ещё крутится процесс; тишина = токена, скорее всего, хватает, слушателя нет; deleted — создавать заново.
3. В BotFather: токен, Mini App URL, права в чате заметок.
4. Когда токен будет в окружении пользователя: `getMe` → `"ok": true`.

User-сеанс в клоне мёртв. `API_ID` / `API_HASH` — [my.telegram.org/apps](https://my.telegram.org/apps).

## Схема

`Users` → `Lyrics` → `Message` + `Hashtags` / `Reactions` / `Chat` / `Media`.
`lyric_id` без unique в схеме; дедуп Telegram — пара `(source, lyric_id)`. Повторный seed пропускает уже существующие id. Индексы по `lyric_id`, `date` и `(source, lyric_id)`. Поле `source`: `TELEGRAM` | `APPLE_NOTES`.
Seed ищет `Users.id = 1`.
Хештеги — `String[]` на сообщение. GraphQL `lyrics(limit, offset, tags, keyword)` и `lyricTags`; без `password` / `email`, глубина запроса ограничена.

HTTP: Elysia 1.4 + GraphQL Yoga 5 (не `@elysiajs/graphql-yoga`). Zod env, CORS, security headers, rate limit, лимит тела, `/health`, GraphiQL/Swagger только не в production, 500 без stack, graceful shutdown. Один PrismaClient 7 (`@prisma/adapter-pg`, выход генерации `server/src/generated/prisma`, URL в `prisma.config.ts`).

После чистой установки: `bun prisma generate` из `server/` (корневой `setup`).

<a id="scratch-contract"></a>

## «С нуля» · фактический технический контракт на 21.12.2026

Источник — текущий код приложения. Исследовательский [контракт музыкального ядра](research/musical-core-design.md#generation-contract) проверяется отдельно. [Опыты 21 декабря](research/creative-research.md#experiments-2026-12-21) и [серия 23 декабря](research/artifacts/musical-core-2026-12-23/README.md) отправлялись напрямую в Polza. В последней серии System — Musical Core v0.1, в User вручную заданы имя и подписанные отрывки. Эти ответы не проходили через штатный подбор и не записывались в AiUsage приложения.

### GraphQL и клиентский запрос

Мутация `WriteFromScratch` передаёт `variables: request` из `useScratchSession`. Фактические GraphQL variables, включая вложенные структуры:

```graphql
$theme: String!
$form: TrackFormQuotas!
$facets: ScratchFacetsInput
$references: ReferenceFilterInput
$mode: ScratchMode

input TrackFormQuotas {
  intro: Int!
  verse: Int!
  hook: Int!
  bridge: Int!
}
input ScratchFacetsInput {
  moods: [LyricMood!]
  deliveries: [LyricDelivery!]
  energies: [LyricEnergy!]
}
input ReferenceFilterInput {
  artistIds: [Int!]
  textIds: [Int!]
}
enum ScratchMode { SHELF ANCHORS }
```

На клиенте `ScratchRequest` содержит все пять полей: `theme: string`, `form: TrackFormQuotas`, `facets: ScratchFacets` (три массива перечислений), `references: ReferenceFilter` (два массива числовых ID) и `mode: ScratchMode`. Серверная сигнатура `writeFromScratch` задаёт `mode: ScratchMode = ANCHORS`; сервис также использует ANCHORS при `null`. Тема обязательна: `requireScratchTheme` отклоняет пустую строку после `trim`. Нулевая форма (все квоты равны нулю) отклоняется. У клиента нет поля выбора модели, прямого System, произвольных инструментов или температуры. Источники: [мутация](../client/src/features/from-scratch/api/queries.ts), [клиентский сеанс](../client/src/features/from-scratch/lib/use-scratch-session.ts), [GraphQL schema](../server/src/graphql/typeDefs.ts), [реализация сервиса](../server/src/modules/ai/scratch/scratch.service.ts).

**Форма.** Квоты — целые неотрицательные количества четырёхстрочных строф для каждого появления части. В коде `TRACK_FRAME`: интро → куплет → хук → куплет → бридж → хук. Нулевые части пропускаются, второй хук обозначается как повтор первого. Например, `verse: 4` задаёт 16 строк в каждом из двух куплетов. Ручная экспериментальная форма «Куплет — 16 строк» задавала один куплет напрямую в HTTP User. [Квоты и порядок частей](../server/src/modules/lyrics/track-assemble.ts) · [Формирование User](../server/src/modules/ai/scratch/request.ts).

**Фильтры.** `artistIds` и `textIds` ограничивают полку текущего пользователя, максимум по три ID каждого вида. Без выбора доступна вся его полка. При активном фильтре пул состоит из выбранных артистов и артистов выбранных текстов. Если у артиста явно выбраны конкретные тексты, остаются только они. У артиста, выбранного без конкретных текстов, доступен его набор эталонов. [Загрузка и фильтр](../server/src/modules/ai/artists/load.ts) · [Клиентский фильтр](../client/src/shared/lib/reference-filter.ts).

### Выход и сохранение

Результат `writeFromScratch` соответствует GraphQL `ScratchResult!`:

```graphql
type ScratchSource {
  textId: Int!
  artistName: String!
  title: String
}
type ScratchCloseLine {
  line: Int!
  sourceLine: String!
  artistName: String!
}
type ScratchResult {
  aiText: String!
  usageId: Int!
  sources: [ScratchSource!]!
  collage: String!
  close: [ScratchCloseLine!]!
}
```

`aiText` — текст генерации, `usageId` — запись расхода, `sources` — использованные эталоны, `collage` — склейка для показа, `close` — результаты проверки близости (индекс строки с нуля, без пустых строк и меток частей). [Схема](../server/src/graphql/typeDefs.ts) · [Типы клиента](../client/src/features/from-scratch/api/queries.ts) · [Сервис](../server/src/modules/ai/scratch/scratch.service.ts).

При сохранении клиент формирует `ScratchTextGeneration`:

```ts
type ScratchTextGeneration = {
  kind: 'scratch';
  mode: ScratchMode | null;
  form: TrackFormQuotas;
  facets: ScratchFacets;
  references: ReferenceFilter;
  picked: ScratchPickedReference[];
};
// ScratchPickedReference = { textId: number; artistName: string; title: string | null }
```

`picked` формируется по `sources` ответа. Объект сериализуется в строку `generation` и передаётся вместе с `theme`, `aiText`, `usageId` в `CreateScratchTrackText`. `theme` передаётся отдельным обязательным полем. `mode: null` поддерживается для старых сохранённых текстов. [Определение и парсинг](../client/src/features/track-texts/lib/generation.ts) · [Сохранение на клиенте](../client/src/features/from-scratch/lib/use-scratch-session.ts) · [Хранение на сервере](../server/src/modules/track-texts/track-texts.service.ts).

### Серверный запрос к модели

`writeFromScratch` через resolver строит запрос: загружает собственную полку пользователя и текущий промпт из настроек, подбирает отрывки, формирует System и User, вызывает `callModel` с `kind: 'SCRATCH'`, версией рамки и `env.AI_MAX_TOKENS`. Модель берётся из серверного `env.AI_MODEL` внутри `buildCompletionBody`; выбор Opus для дальнейших исследований не означает изменения этой настройки. HTTP-тело для обычного scratch-вызова содержит `model`, `max_tokens`, два `messages` (`system`, `user`). Карточки артистов загружаются с полкой, но в штатный User попадают склейка, тема, грани, форма и при наличии авторский промпт. [Сервис](../server/src/modules/ai/scratch/scratch.service.ts) · [Polza-клиент](../server/src/modules/ai/model/polza.client.ts) · [Сборка User](../server/src/modules/ai/scratch/request.ts).

Оба существующих режима используют общий System с разными подходами к эталонам:

| `ScratchMode` | Название в UI | Версия действующей рамки | Назначение |
| --- | --- | --- | --- |
| `ANCHORS` | Якоря | `anchors-2.0.0` | Поиск и перенос эффекта конкретной находки |
| `SHELF` | Приёмы | `4.0.0` | Общий художественный язык склейки и свободное развитие темы |

[Рамки](../server/src/modules/ai/scratch/frame.ts) · [Названия режимов](../client/src/features/track-texts/lib/generation.ts). Экспериментальный System 1399 символов и ручной User 21 декабря находятся в сохранённых HTTP-запросах. В частности, отсутствие темы в опыте B допустимо в этом ручном запросе, тогда как текущий GraphQL-сервис требует непустую тему. Связь экспериментального Musical Core v0.1 с режимами и контрактом приложения будет предметом отдельного проектирования после художественной проверки.

## Техдолг

| Тема | Зачем помнить |
| --- | --- |
| Миграции не в репо | Новые — коммитить, не возвращать в gitignore |
| Apollo → `/graphql` | Без прокси локальный клиент не увидит API |
| Жёсткий env бота | `parseBotEnv()` без секретов бот не стартует |
| `password` / `email` в GraphQL | Схема больше не отдаёт; в Prisma-типе User могут остаться |
| Auth / cookie-сессии | Telegram-учётка + httpOnly cookie; роли OWNER/ADMIN/USER; [ADR 0009](./decisions/0009-user-auth-roles.md) |
| Linux-хост | Когда будет свой сервер: TLS, закрытый SSH, не светить Postgres |
| Prisma generate | После клона без `setup` клиент не появится в `src/generated/prisma` |
| Прод-Docker seed | Контейнер больше не сидит на каждый старт |
| Фильтр каталога | `lyrics(...)`, `lyricDemos`, `lyricTags`, `lyricEmojis`; mutation `updateLyricFlags`; флаги `isReference`, `isFavorite`, `isHidden` |
| TS 7 / Prisma 8 | Не ставить: eslint peer `<6.1.0`, клиента Prisma 8 в реестре нет |
