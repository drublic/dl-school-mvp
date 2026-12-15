# Startlist — after Live 1

Live 1: [`startlist-shell.md`](startlist-shell.md) → [`startlist-slice.md`](startlist-slice.md). Sheet: [`race-planner-season-example.xlsx`](race-planner-season-example.xlsx).

Live 2 hangs off `add-race-startlist`. **No new OpenSpec change.** Own Linear issue, own agent, own PR each.

## Startgeld

Every rider can ask for reimbursement of the entry fee for a race they were on.

- Rider: request + see own requests.
- Admin: everyone’s — who, which race, how much, what’s open.
- Persist (SQLite). Refresh keeps it.
- No Startgeld on cancelled / non-run races.

**Example:** Leo K. on *Rund um Merken* can ask; use a real-looking fee from the sheet. Admin sees Leo’s request.

## Club login

Club members only. One hardcoded rider + one hardcoded admin is enough. No OAuth, magic links, or member directory.

After login: riders see start lists and can ask for Startgeld; admin gets the overview. Before login: not a public internet app.
