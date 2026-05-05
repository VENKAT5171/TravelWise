# TravelWise

TravelWise is a frontend-only smart travel planner built with React, Vite, React Router, and Tailwind CSS. It combines live flight data from Aviationstack with destination weather data from WeatherAPI so users can search routes, compare flights, preview weather conditions, and save trip plans in a privacy-aware workflow.

The app is designed to keep the experience simple and transparent:

- Flight search starts with origin, destination, and date.
- Flight results are narrowed client-side to stay compatible with Aviationstack free-tier restrictions.
- Destination weather is shown before the user commits to planning.
- Booking requests are validated locally and saved in browser storage only.
- Consent and privacy messaging are surfaced clearly in the UI.

## Table of Contents

- Overview
- Features
- Tech Stack
- Project Structure
- Application Flow
- Local Setup
- Environment Variables
- Available Scripts
- API Integration
- State Management
- Local Storage Behavior
- Privacy Notes
- Known Limitations
- Troubleshooting
- Future Improvements

## Overview

TravelWise helps users move from route discovery to trip planning in a single interface. Instead of forcing users to check flights in one tool and weather in another, the app connects both steps:

1. The user enters a route and departure date.
2. The app loads live flight and airline data.
3. Matching flights are filtered on the client.
4. The app previews destination weather for the selected or first relevant result.
5. The user can continue to a booking form with the route prefilled.
6. Saved trip plans are stored locally in the browser.

Because the project is frontend-only, there is no backend server, database, or authentication layer. This keeps the architecture lightweight and also supports the privacy-first positioning of the product.

## Features

### Core travel planning features

- Route-based search using origin, destination, and date.
- Flight comparison view with airline, time, and mock price filters.
- Destination weather preview using current conditions plus forecast data.
- Trip planning form with validation and explicit consent.
- Saved trips page backed by local browser storage.
- Privacy policy page explaining how data is handled.

### UX features

- Responsive multi-page flow with React Router.
- Reusable search form available from the home page and flights page.
- Mobile-friendly navigation with bottom navigation support.
- Loading, empty, and error states for API-backed screens.
- Clear notice when free-tier API restrictions limit flight data.

### Privacy-aware behavior

- Cookie consent stored locally.
- Search state persisted in localStorage.
- Trip plans stored locally in localStorage.
- No backend persistence for planning requests.
- Minimal data collection model documented in the UI.

## Tech Stack

- React 18
- Vite 5
- React Router DOM 6
- Tailwind CSS 3
- Lucide React for icons
- Aviationstack API for flight and airline data
- WeatherAPI for current weather and forecast data

## Project Structure

```text
.
|-- public/
|-- src/
|   |-- components/
|   |   |-- BookingForm.jsx
|   |   |-- CookieBanner.jsx
|   |   |-- FilterPanel.jsx
|   |   |-- FlightCard.jsx
|   |   |-- Footer.jsx
|   |   |-- MobileBottomNav.jsx
|   |   |-- Navbar.jsx
|   |   |-- SearchForm.jsx
|   |   `-- WeatherCard.jsx
|   |-- context/
|   |   `-- TravelContext.jsx
|   |-- data/
|   |   `-- trips.json
|   |-- pages/
|   |   |-- DestinationPage.jsx
|   |   |-- FlightsPage.jsx
|   |   |-- HomePage.jsx
|   |   |-- NotFoundPage.jsx
|   |   |-- PlanPage.jsx
|   |   |-- PrivacyPolicyPage.jsx
|   |   `-- TripsPage.jsx
|   |-- services/
|   |   |-- api.js
|   |   |-- aviationstack.js
|   |   |-- formatters.js
|   |   `-- weather.js
|   |-- App.jsx
|   |-- index.css
|   `-- main.jsx
|-- .env.example
|-- package.json
|-- tailwind.config.js
|-- vite.config.js
`-- README.md
```

## Application Flow

### 1. Home page

The home page introduces the product, displays a reusable search form, and shows a small live-flight feed. This gives users a quick way to start the planning journey without leaving the landing page.

### 2. Flights page

The flights page is the main comparison screen. It:

- Reads the active route from shared context.
- Requests live flight and airline data.
- Filters the returned flight feed by origin, destination, and date on the client.
- Applies additional filters such as airline, time bucket, and mock price.
- Loads weather information for the currently previewed destination.

### 3. Destination page

After a user selects a flight, the destination page shows the chosen route context and fetches weather details for the selected destination. This page acts as the bridge between comparison and planning.

### 4. Plan page

The plan page displays the booking form with route details prefilled from the shared search state. Validation happens entirely on the client. A user must provide consent before the planning request is saved locally.

### 5. Trips page

The trips page lists locally saved trip plans. Initial data can come from a local JSON seed file, and user-added trips are stored in localStorage.

### 6. Privacy page

The privacy page explains what the app stores, how external APIs are used, and what control the user has over locally stored data.

## Local Setup

### Prerequisites

- Node.js 18 or newer recommended
- npm
- An Aviationstack API key
- A WeatherAPI key

### Installation

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file from the example:

```bash
cp .env.example .env
```

If you are on Windows PowerShell and `cp` is not available in your shell configuration, you can use:

```powershell
Copy-Item .env.example .env
```

3. Add your API keys to `.env`:

```env
VITE_FLIGHT_KEY=your_aviationstack_api_key
VITE_WEATHER_KEY=your_weatherapi_key
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL shown by Vite in your terminal, usually:

```text
http://localhost:5173
```

## Environment Variables

The application expects the following Vite environment variables:

### `VITE_FLIGHT_KEY`

- Required for Aviationstack requests
- Used for `/flights` and `/airlines`

### `VITE_WEATHER_KEY`

- Required for WeatherAPI requests
- Used for current weather and forecast endpoints

If either variable is missing, the app throws a descriptive client-side error when the related feature is used.

## Available Scripts

### `npm run dev`

Starts the Vite development server with hot reload.

### `npm run build`

Creates a production build in the `dist/` directory.

### `npm run preview`

Serves the production build locally for preview.

## API Integration

All API logic lives in `src/services/api.js`.

### Aviationstack

TravelWise uses the Aviationstack base URL:

```text
https://api.aviationstack.com/v1
```

The app requests:

- `/flights`
- `/airlines`

Important behavior:

- Only the basic free-tier-safe collection endpoints are used.
- Route and date filtering are performed client-side.
- If a request is restricted or returns a 403-style error, the app surfaces:

```text
Limited flight data due to API restrictions
```

### WeatherAPI

TravelWise uses the WeatherAPI base URL:

```text
https://api.weatherapi.com/v1
```

The app requests:

- `/current.json`
- `/forecast.json`

Weather lookups are based on the chosen arrival city or airport label derived from the selected flight result.

## State Management

Shared app state is managed with React Context in `src/context/TravelContext.jsx`.

The context currently manages:

- `searchParams`
- `selectedDestination`
- `selectedFlight`
- `trips`

This shared state allows multiple pages to stay in sync during the planning flow.

Examples:

- The search form updates `searchParams`.
- The flights page updates `selectedFlight` and `selectedDestination`.
- The destination page reads the selected destination to fetch weather.
- The plan page uses `searchParams` to prefill the booking form.

## Local Storage Behavior

The app stores a small amount of data in the browser:

### Search state

- Key: `travelwise-search-state`
- Contains: `origin`, `destination`, and `date`

### Saved trips

- Key: `trips`
- Contains locally saved trip objects from the booking form

### Cookie consent

- Stored locally by the cookie banner component

This means users can refresh the page without losing their recent route search or saved trips, while the app remains backend-free.

## Privacy Notes

TravelWise is intentionally built as a frontend-only application with minimal retained data.

What the project does:

- Stores consent and planning-related state locally in the browser
- Sends flight requests directly to Aviationstack
- Sends weather requests directly to WeatherAPI
- Clearly communicates local-only storage in the UI

What the project does not do:

- It does not include a backend server
- It does not maintain a user account system
- It does not store trip requests in a remote database
- It does not process payments or reservations

## Known Limitations

- Aviationstack free-tier responses may be limited or inconsistent depending on the account plan and API restrictions.
- Flight filtering is performed on the client after fetching the broader result set.
- Mock pricing is used for filtering and sorting rather than real booking prices.
- The booking form saves planning data locally only and does not submit to a real booking backend.
- API keys are exposed to the client at build/runtime because this is a frontend-only app.

For a production deployment, a backend proxy or server-side integration would be a better choice for protecting secrets and stabilizing external API access.

## Troubleshooting

### The app shows "Missing Aviationstack API key"

Make sure `.env` exists and includes:

```env
VITE_FLIGHT_KEY=your_aviationstack_api_key
```

Restart the dev server after updating environment variables.

### The app shows "Missing WeatherAPI key"

Make sure `.env` includes:

```env
VITE_WEATHER_KEY=your_weatherapi_key
```

Restart the dev server after updating environment variables.

### No flights appear for a valid route

Possible reasons:

- The free-tier feed did not include a matching route at that moment.
- Aviationstack restricted the request.
- The selected date did not match the returned flight data.
- Active filters removed all matching results.

### Weather does not load for a selected destination

Possible reasons:

- The destination label returned by the flight feed is incomplete or ambiguous.
- The WeatherAPI key is missing or invalid.
- The external API request failed temporarily.

### If the API dosent work

Change the API key for Both by logging into new accounts

AviationStack - https://aviationstack.com
WeatherAPI - https://www.weatherapi.com