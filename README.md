# Election Control Room (demo)

Next.js (App Router) + TypeScript. All data is mock and generated in the browser.

## Run

    npm install
    npm run dev        # http://localhost:3000

## Screens

| Route | Screen |
|---|---|
| /login | Control room or agent sign-in |
| /dashboard | Leading party, donut, lead over time, area tiles, latest submissions, needs attention |
| /lgas | LGAs ranked, green / amber / red |
| /lgas/[lga] | Wards in an LGA |
| /lgas/[lga]/[ward] | Polling units in a ward |
| /pu/[id] | INEC vs agent figures, who submitted, who to call, assign and resolve |
| /clashes | Every mismatch, filter by LGA |
| /agents | All agents, search, filter, call |
| /agents/new | Add an agent to a polling unit |
| /agent | Agent phone entry screen |

## Where things live

- `lib/geo.ts`  states, LGAs, wards (illustrative; replace with the official INEC lists)
- `lib/mock.ts` data generator, status and health rules (green / amber / red)
- `components/Providers.tsx` app state: source switch, year, category, state, theme, live ticks
- `components/Shell.tsx` sidebar and header controls
- `app/globals.css` all styling and light / dark tokens

## Going from demo to real

Replace `build()` in `lib/mock.ts` with a fetch to your API. The rest of the UI only reads
`LGA > Ward > PU` objects, so keep that shape and nothing else changes.
# control-room
