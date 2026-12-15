# Startlist — the slice

Shell is running ([`startlist-shell.md`](startlist-shell.md)). Now do the Excel job.

Sheet: [`race-planner-season-example.xlsx`](race-planner-season-example.xlsx).

Change id: `add-race-startlist`. Propose → review → apply.

## Keep working like today

- All three categories: **Amateure**, **Elite-Amateure**, **Frauen**.
- Race: name, weekday, date, **Meldeschluss** (deadline — not an entry-form link).
- Start list = names on that race in that category. Count = how many names.
- Rider = a name. No interested / registered / DNS.
- Cancelled races stay listed; no add/remove.
- Official list: rad-net.de. Persist on disk (SQLite). No Sheets sync.

## This change

Calendars for all three. Open a race → see riders → add/remove → count updates → persists.

**Seed:** Amateur *Rund um Merken* (29.03.), 6 riders. Also *Rund in Rheinbach*, cancelled.

**Pass:** add Leo K. to Merken → he shows; count 6 → 7.  
**Fail:** add Jonas B. to Rheinbach → list unchanged; cancelled is obvious.

## Not this change

Startgeld + club login → [`startlist-next.md`](startlist-next.md) (Live 2 / Linear). Hosting, entry-form URLs, Stichtage, rad-net polish, CI suite — later.

Keep the shell look and sticky header. Do not invent a new brand.
