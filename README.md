# MedBoard Dashboard

A pixel-structured, responsive dashboard UI built with React 19, Tailwind CSS 4, and Zustand for state management. Features a medical education theme with project management, leaderboard, and progress tracking. Design reference: [bachecaa.vercel.app](https://bachecaa.vercel.app/).

## Getting Started

```bash
pnpm install
pnpm dev
```

## Component Structure

```
src/
├── api/
│   └── index.js              # Mock API with simulated network delays
├── components/
│   ├── Sidebar.jsx            # Blue left navigation, responsive (hamburger on mobile)
│   ├── ProgressSection.jsx    # Gradient banner with doctor images + striped XP bar
│   ├── ProjectList.jsx        # Scrollable project cards fetched from API
│   └── Leaderboard.jsx        # Dark blue gradient panel with ranked users
├── data/
│   ├── projects.json          # 6 mock test projects
│   ├── leaderboard.json       # 4 ranked users with scores
│   └── user.json              # Current user profile
├── store/
│   └── useStore.js            # Zustand store with slice pattern
├── App.jsx                    # Root responsive layout with lazy loading
├── main.jsx                   # React entry point
└── index.css                  # Tailwind + custom animations
```

## State Management — Zustand

The store uses the **slice pattern** with 4 slices:

- **userSlice** — User profile, loading/error states, `fetchUser()`
- **projectSlice** — Projects array, selected project, `fetchProjects()`, `selectProject()`
- **leaderboardSlice** — Ranked users, `fetchLeaderboard()`
- **uiSlice** — Active menu, mobile sidebar state

## API Integration

Mock API in `src/api/index.js` with simulated network behavior:

| Endpoint      | Method | Description                     |
|---------------|--------|---------------------------------|
| /projects     | GET    | Fetches 6 test project cards    |
| /leaderboard  | GET    | Fetches ranked user list        |
| /user         | GET    | Fetches current user profile    |

Features: 300–800ms random delay, 5% error rate, loading skeletons, error states with retry.

## Animations & UX

- Progress bar animates width on load with striped pattern
- Hover effects (shadow + scale) on cards
- Fade-in / slide-up entrance animations
- Skeleton loading while fetching
- Custom blue scrollbar

## Performance

- `React.lazy()` + `Suspense` for ProjectList, Leaderboard
- `React.memo()` on all components
- Zustand selector-based re-renders
- `useCallback` for stable event handlers

## Responsive Design

Single responsive layout using Tailwind breakpoints:

- **Small screens (< 1024px)**: Hamburger sidebar, stacked panels, simplified header
- **Large+ (lg/1024px)**: Full sidebar, horizontal panel layout, score badge visible

## Tech Stack

- React 19, Vite 8, Tailwind CSS 4, Zustand 5
- Font Awesome 6 (CDN), Custom SVG icons, Nunito font (Google Fonts)
