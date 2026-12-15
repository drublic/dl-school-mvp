# Startlist

Local club race planner. Replaces the season Excel.

## How we work

- Keep this file a map. Point at specs, decisions, commands, constraints — do not paste the whole manual here.
- Always OpenSpec. Every change lives in `openspec/`: propose → review → apply one slice. Code only from a change.
- Specs in English.

## Changes

| Id | Brief | Done when |
| --- | --- | --- |
| `add-startlist-shell` | [`docs/startlist-shell.md`](docs/startlist-shell.md) | Club look + sticky header; app runs empty |
| `add-race-startlist` | [`docs/startlist-slice.md`](docs/startlist-slice.md) | Calendars, start lists, SQLite; seed from the sheet |

Each change: propose, wait for review, then apply.

## Stack

- TypeScript throughout, `strict`. Local web app. Persist with SQLite on disk so a refresh keeps the data.
- A slice is done when lint, typecheck, and tests all pass. Drive them from `package.json` scripts; add those scripts if they are missing.
- Tests cover the spec scenarios you just shipped.

## Product

Three categories: Amateure, Elite-Amateure, Frauen. A race has a name, weekday, date, and Meldeschluss. The start list is the names on that race. Cancelled races stay listed; riders stay as they are.

Look: DSD wordmark, Bricolage headings, Lato body. Colours and chrome in [`docs/startlist-shell.md`](docs/startlist-shell.md).

## Later

[`docs/startlist-next.md`](docs/startlist-next.md) — Startgeld (riders ask; admin overview) and club login (one hardcoded rider + one hardcoded admin).

No new OpenSpec change. Linear issues use this file plus `openspec/changes/add-race-startlist/` as product context.
