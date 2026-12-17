# SB Fitzz ⚡

A React + Vite fitness discovery app: browse an exercise library, look up
nutrition info in plain English, and track workouts on a personal dashboard.

## Stack

- **React 19 + Vite** (JS, no TypeScript)
- **Material UI (MUI) v9** for all UI components, plus `@mui/icons-material`
- **React Router DOM** for routing
- **Context API** for auth + theme state (no Redux)
- **Axios** for API calls
- **Recharts** for the bar / line / pie charts (MUI doesn't ship its own charts in the free tier)
- **React-Toastify** for notifications
- `src/theme.js` defines a custom MUI theme (light + dark) carrying the "Pulse"
  brand palette — electric lime / coral / cyan on dark or light surfaces.
  `src/index.css` is now minimal: just the animated EKG pulse-line signature
  motif and a couple of keyframes MUI doesn't cover.

## Third-party APIs

| API | Used for | Docs |
|---|---|---|
| **ExerciseDB** (via RapidAPI) | Primary exercise library — GIF demos, targets, equipment | https://rapidapi.com/justin-WFnsXH_t6/api/exercisedb |
| **API Ninjas Exercise API** | Fallback exercise source if ExerciseDB is unavailable/unkeyed | https://api.api-ninjas.com/v1/exercises |
| **Nutritionix** | Natural-language nutrition & calorie lookup | https://developer.nutritionix.com |

No custom backend is used — auth, favorites, and workout logs are stored in
the browser (`localStorage`) via the Context API, per the "3rd party API
only" requirement. Swap this for a real backend later without touching the
UI, since all of it is isolated behind `AuthContext` and the two API service
modules.

## Getting started

```bash
npm install
cp .env.example .env   # then fill in your API keys
npm run dev
```

The app runs fine with **no keys** — it falls back to a static list of body
parts and shows an empty-state toast — but you'll want at least one exercise
source and Nutritionix configured to see real data.

## Feature map

- **Exercise library** (`/exercises`) — debounced search, body-part filter,
  skeleton loaders while fetching, client-side pagination, lazy-loaded GIFs.
- **Exercise detail** (`/exercises/:id`) — instructions, target/secondary
  muscles, favorite toggle (saved to your profile).
- **Nutrition** (`/nutrition`) — type a meal in plain English, get a
  calorie/macro breakdown and a pie chart via Nutritionix.
- **Dashboard** (`/dashboard`, auth required) — log a workout (body part,
  duration, calories) and see it reflected in a bar chart (calories/day), a
  line chart (weekly cumulative), and a pie chart (focus-area split).
- **Profile** (`/profile`, auth required) — edit goal, calorie target,
  weight/height, toggle dark/light mode, view saved favorites.
- **Auth** (`/login`, `/register`) — client-side accounts, protected routes
  redirect back to the page you were headed to.

## Project structure

```
src/
  theme.js      MUI theme (light + dark) with the Pulse brand palette
  components/   Navbar, Footer, ExerciseCard, SearchBar, Pagination,
                SkeletonCard, ProtectedRoute, PulseDivider (signature motif)
  context/      AuthContext, ThemeContext (drives MUI's ThemeProvider)
  hooks/        useDebounce
  services/     exerciseApi.js, nutritionApi.js
  pages/        Home, Login, Register, ExerciseLibrary, ExerciseDetail,
                Nutrition, Dashboard, Profile, NotFound
```

## Notes

- Pages are code-split with `React.lazy` + `Suspense`.
- The favorites list stores raw ExerciseDB IDs; if you swap exercise
  providers, favorites saved under the old provider's IDs won't resolve.
- Theme preference and workout logs persist per-browser, not per-server.
