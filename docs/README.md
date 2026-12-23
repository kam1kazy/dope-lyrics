# Документация

Это бэклог и память проекта. Jira нет.

Новый чат начинает отсюда: **[00_vision.md](./00_vision.md)**.

| Папка | Зачем |
| --- | --- |
| `docs/` | Продукт, задачи, решения. Сюда писать. |
| `docs/tasks/` | Текущая работа. Как доска. |
| `docs/decisions/` | Почему так решили. |
| `docs/journal.md` | Журнал: выводы и логика, повлиявшие на разработку. |
| `docs/ideas.md` | Карточки идей, ещё не в работе: суть, связи, вопросы. |
| `docs/cut_features.md` | Что вырезали или отложили — с причиной. |
| `docs/glossary.md` | Слова проекта: склейка, эталон, шов, рамка. |
| `docs/research/` | Сырьё и выводы из обсуждений, не план. |
| `docs/versions.md` | Дневник версии 0.x. |
| `docs/.ai/` | Как агенту читать проект. |
| `openspec/` | Спеки фич (propose → apply → archive). |
| `guide/` | Косметика GitHub. Не править без просьбы. |

## Сейчас в работе

[007 · Проверка Musical Core v0.1](tasks/007_musical_core.md) · [План дорожки E](roadmap.md#generation-roadmap) · [Последние куплеты](research/artifacts/musical-core-2026-12-23/verses.md) · [Оценка автора и повторы](research/artifacts/musical-core-2026-12-23/review.md)

## С чего читать

1. [Vision](./00_vision.md) — что это и зачем
2. [Pillars](./01_pillars.md) — правила продукта
3. [Цикл](./02_loop.md) — как живут автор и данные
4. [Текущая задача](./tasks/current_task.md)
5. [Состояние машины](./status.md)
6. [Версии](./versions.md) — дневник 0.x
7. [Ветки](./git.md) — ствол `develop`, прод `main`
8. [Дорожки](./roadmap.md)
9. [Архитектура](./architecture.md)
10. [Локальный .env](./local.md)
11. [База с youways](./youways-baseline.md) — auth, защита, `fix`, свежие пакеты

Команды: `/opsx-explore`, `/opsx-propose`, `/opsx-apply`, `/opsx-archive`.
