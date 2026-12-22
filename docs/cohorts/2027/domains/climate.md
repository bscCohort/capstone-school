# Climate and air

## Who it helps

City residents, runners and parents who ask: *should I go out today, do I need a mask, will it flood?*

!!! note "Safety stance"
    The agent gives information, not a health warning service. Show the **station name, time and source** with every
    AQI value. For a real emergency, people follow official alerts.

## Free data sources

| Source | What | Auth | Limit | Licence and notes |
|---|---|---|---|---|
| [Open-Meteo](https://open-meteo.com/en/pricing) ([terms](https://open-meteo.com/en/terms)) | Weather forecast and history | None | 10,000 calls per day; free for **non-commercial** use | CC BY 4.0; no uptime guarantee |
| CPCB real-time AQI on data.gov.in (resource `3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69`) | Hourly PM2.5, PM10, NO2 per station | Personal data.gov.in key | Per key | GODL-India: attribution |
| [OpenAQ v3](https://docs.openaq.org/using-the-api/rate-limits) | Air quality from many stations | Free key | 60 per minute and 2,000 per hour | Open data; check each source |
| [NASA FIRMS](https://firms.modaps.eosdis.nasa.gov/api/area/) | Active fire data | Free MAP_KEY | Per key | Open |
| [IMD API](https://api.imd.gov.in/public/api_reference.html) | Indian weather | Registration; IMD asks organisations to contact the nodal officer | n/a | **Optional**; plan without it |

Live API + dataset: **Open-Meteo or CPCB** (live) plus a **history table** your scheduled job fills hourly in
Postgres (and a downloaded AQI CSV for the fallback).

## Example agent ideas

**City advisory.** The user gives a city.

| Tool | Does | Type |
|---|---|---|
| `get_aqi(city)` | Latest PM2.5 and AQI from CPCB or OpenAQ | Read, live + cached |
| `get_forecast(city, days)` | Rain and temperature from Open-Meteo | Read |
| `aqi_trend(city, hours)` | Chart data from your own stored hourly rows | Read (Postgres) |
| `outing_advice(aqi, rain_mm, temp)` | Rule-based advice you can test | Pure Python |
| `nearby_fires(lat, lon, km)` | Fire hotspots from FIRMS (stretch) | Read |

**Other ideas:** a "waterlogging risk" explainer; a school-day planner for monsoon weeks.

## Safe write idea

`propose_alert(city, aqi_above)` saves an alert rule after Confirm. A scheduled job marks matches in the database
and the UI shows them (no SMS needed).

## First test questions

1. "What is the air quality in Bhubaneswar now?" (show station and time)
2. "Is it safe to run outside this evening?" (needs AQI + forecast)
3. "Will it rain in Berhampur on Saturday?"
4. "Is the air getting better or worse this week?" (from your stored rows)

## Watch out

- Station data has gaps and delays. Show "last updated at".
- Open-Meteo's free tier is for non-commercial use. Keep the project non-commercial and credit the data.
- A **scheduled job** needs something that runs. On Render free, use a GitHub Actions cron that calls a protected
  endpoint, or run the job on your laptop for the demo. Do not leave an open endpoint without a secret.
- Different sources use different AQI scales. Say which one you show.
