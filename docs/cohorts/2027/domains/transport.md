# Transport

## Who it helps

Daily commuters who want to compare two routes, count stops and see timings.

!!! note "Safety stance"
    Timetable data can be a rough estimate. The Delhi Open Transit Data site says so itself. Say "estimated" in every
    answer and tell the user to check the live board.

## Free data sources

| Source | What | Auth | Limit | Licence and notes |
|---|---|---|---|---|
| [Delhi Open Transit Data](https://otd.delhi.gov.in/documentation) | Static GTFS: about 3,464 stops and 543 routes | Static files: download. **Real-time vehicle feed needs a private key** through a form | n/a | Check the site's terms; static data is the safe base |
| OpenStreetMap Overpass and Nominatim | Places, roads, geocoding | None | Nominatim: **1 request per second absolute maximum** and a real User-Agent ([policy](https://operations.osmfoundation.org/policies/nominatim/)) | ODbL: credit OpenStreetMap |
| data.gov.in road-accident and transport tables | Accident statistics | Personal key | Per resource | GODL-India: attribution |

Live API + dataset: **Nominatim** (live, slow, cache every result) or the real-time feed if your key arrives, plus
the **static GTFS** (downloaded). Static data is enough if the real-time key is slow.

## Example agent ideas

**Commute planner.** Load GTFS into Postgres (tables: `stops`, `routes`, `trips`, `stop_times`).

| Tool | Does | Type |
|---|---|---|
| `find_stops(name)` | Search stops by name | Read |
| `routes_between(stop_a, stop_b)` | Routes that serve both stops (a SQL join) | Read |
| `estimate_duration(route, stop_a, stop_b)` | Time from `stop_times` | Read |
| `count_stops(route, stop_a, stop_b)` | Number of stops between | Read |
| `accident_hotspots(state)` | Top corridors from data.gov.in tables | Read (dataset) |

**Other ideas:** a "late-night safe route" explainer; a student pass-cost comparer.

## Safe write idea

`propose_saved_route(name, stop_a, stop_b)` saves a favourite route after Confirm.

## First test questions

1. "Which bus routes go from <stop A> to <stop B>?" (check with a SQL query)
2. "How many stops between <stop A> and <stop B> on route <X>?"
3. "Compare route <X> and <Y> for time."
4. "Where is bus 543 right now?" (needs the real-time feed; say so if you do not have it)

## Watch out

- Many cities have no open GTFS. This course uses **Delhi** as the example: say so in your UI.
- GTFS files are big. Load only what you need and add indexes on `stop_id` and `route_id`.
- Obey the Nominatim 1 request per second rule. Cache every result.
- Real-time data may need a form and a wait. Start the request in Unit 5 (project kickoff).
