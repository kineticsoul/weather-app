# Weather App

A React + TypeScript weather app: current conditions plus a 3-day forecast and 3-day history as interactive day tiles. Click a tile to see that day's details.

## Setup

   npm install
   cp .env.example .env   # optional: add a WeatherStack key

`VITE_WEATHERSTACK_KEY` is optional. Without it, the app still works — it falls back to Open-Meteo's current weather.

## Run

   npm run dev     # start the dev server (printed URL)
   npm run build   # production build
   npm test        # run the test suite (vitest)

## How it works

- **Current weather** comes from **WeatherStack** (the brief's required API).
- **3-day forecast + 3-day history** come from **Open-Meteo** (`past_days=3&forecast_days=4`), which returns 7 daily entries in one call (index 3 = today).
- **Geocoding** (city name → lat/lon) uses Open-Meteo's free geocoding API.
- **State** lives in a single React Context backed by a pure `useReducer`.
- **Networking** uses the native `fetch` API only.

## Design decisions & trade-offs

- **Two APIs.** WeatherStack's free tier only returns *current* weather and is HTTP-only, so it can't supply forecast/history. Open-Meteo (free, keyless, HTTPS) supplies those and a current-weather fallback. WeatherStack's HTTP endpoint works fine from `http://localhost`.
- **Graceful fallback.** If the WeatherStack key is missing or its call fails, the app uses Open-Meteo's current weather, so it always renders as long as Open-Meteo is up.
- **Celsius only.** Kept scope tight; a unit toggle was intentionally left out.
- **No caching.** Out of scope for this build.
- **Testing.** Pure parsers/reducers/formatters are unit-tested in isolation; components are tested via role/label queries; one integration test proves the end-to-end wiring.

## Tests

`npm test` runs Vitest + React Testing Library. Coverage spans the weather-code map, the formatters, all three API parsers, the reducer, each component, the Context (including the fallback path), and an App integration test (load default city → 7 tiles → click a tile → main panel updates).

