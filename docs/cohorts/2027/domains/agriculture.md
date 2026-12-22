# Agriculture

The reference demo, the [Kisan helper](../reference-demo.md), is in this domain. If a group picks agriculture, you
must build something clearly **different** from the demo: a different user, crop set, region or question.

## Who it helps

Farmers, farmer-producer groups and agri-traders who ask: *where and when should I sell, and what does the weather
mean for my crop?*

!!! note "Safety stance"
    Prices and weather change. The agent gives information with the market, date and source. It never promises a
    profit.

## Free data sources

| Source | What | Auth | Limit | Licence and notes |
|---|---|---|---|---|
| [Agmarknet mandi prices](https://data.gov.in/apis/9ef84268-d588-465a-a308-a864a43d0070) on data.gov.in | Daily market prices (resource `9ef84268-d588-465a-a308-a864a43d0070`) | Free **personal key** from a data.gov.in login (the shared sample key returns only 10 rows) | Up to 1,000 rows per call | GODL-India: attribution required |
| [Open-Meteo](https://open-meteo.com/en/pricing) forecast | Weather forecast, no key | None | 10,000 calls per day, free for non-commercial use | CC BY 4.0, no uptime guarantee |
| [NASA POWER](https://power.larc.nasa.gov/docs/services/api/) | Solar, temperature and rainfall history | None | Fair use | Public |
| IMD gridded rainfall (`imdlib` Python package) | Historical rainfall grids | None (download) | n/a | Check IMD terms |

Live API + dataset: **Agmarknet or Open-Meteo** (live) plus **IMD rainfall grids**, a **soil or crop CSV** from
data.gov.in, or your own cached price history.

## Example agent ideas

**Mandi advisor.** The farmer names a crop and a district.

| Tool | Does | Type |
|---|---|---|
| `get_mandi_prices(commodity, state, district)` | Prices by market from Agmarknet | Read, live + cached |
| `get_weather_forecast(place, days)` | 7 day forecast from Open-Meteo | Read |
| `price_history(commodity, market, days)` | Trend from your own cached rows | Read (Postgres) |
| `rainfall_history(district, years)` | Past rainfall from a dataset | Read (dataset) |
| `best_market(commodity, state)` | Sorts markets by modal price | Pure Python |

**Other ideas:** an irrigation planner using rainfall history; a "price alert" agent; a crop calendar helper. As a
stretch goal, answer in Odia or Hindi (check that your model handles the script well, and test it).

## Safe write idea

`propose_price_alert(crop, market, target_price)` saves an alert after Confirm. A scheduled job later checks the
price and shows a message (no SMS in this course).

## First test questions

1. "What is the modal price of tomato in Ganjam?"
2. "Which Odisha market pays most for onion today?"
3. "Will it rain in Berhampur this weekend?"
4. "Should I sell now or wait?" (must use two sources and say it is not a guarantee)

## Watch out

- The sample data.gov.in key returns 10 rows. Everyone needs a personal key.
- Field names and filters differ by resource. Call the API once with `curl` and read the real JSON.
- Prices are in **Rs per quintal** (100 kg). Show the unit.
- Some days have no rows for a market. Handle empty results.
- Cache daily so the demo works without the network.
