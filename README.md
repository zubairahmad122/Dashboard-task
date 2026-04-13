# MedBoard Dashboard

A responsive medical education dashboard built with React 19, Tailwind CSS 4, and Zustand. Features project management, leaderboard rankings, and XP progress tracking.

Design reference: [bachecaa.vercel.app](https://bachecaa.vercel.app/)

## Getting Started

```bash
pnpm install
pnpm dev
```

## Project Structure

```
src/
├── api/
│   └── index.js               # Mock API with simulated network delays
├── components/
│   ├── Sidebar.jsx             # Blue navigation with smooth mobile slide-in
│   ├── ProgressSection.jsx     # Gradient banner with doctor images + XP bar
│   ├── ProjectList.jsx         # Scrollable project cards from API
│   └── Leaderboard.jsx         # Dark gradient panel with ranked users
├── constants/
│   └── index.js                # Centralized static data (images, text, config)
├── data/
│   ├── projects.json           # 6 mock test projects
│   ├── leaderboard.json        # 4 ranked users with scores
│   └── user.json               # Current user profile
├── store/
│   └── useStore.js             # Zustand store (slice pattern)
├── App.jsx                     # Root layout with lazy loading
├── main.jsx                    # React entry point
└── index.css                   # Tailwind + custom animations
```

## Constants

All static data is centralized in `src/constants/index.js`:

| Export             | Description                                      |
|--------------------|--------------------------------------------------|
| `IMAGES`           | Image paths (logo, avatar, icons, etc.)          |
| `TEXT`             | UI strings (greeting, labels, button text)       |
| `XP_CONFIG`        | XP milestones, animation width/delay             |
| `SCORE_BADGE`      | Header score badge value                         |
| `NETWORK_CONFIG`   | API delay range, error rate, error message        |
| `SKELETON_COUNT`   | Number of skeleton placeholders during loading   |
| `LEADERBOARD_STARS`| Star count mapping by leaderboard rank           |

## State Management

Zustand store with 4 slices:

| Slice              | State & Actions                                               |
|--------------------|---------------------------------------------------------------|
| `userSlice`        | `user`, `userLoading`, `userError`, `fetchUser()`             |
| `projectSlice`     | `projects`, `selectedProject`, `fetchProjects()`, `selectProject()` |
| `leaderboardSlice` | `leaderboardUsers`, `leaderboardLoading`, `fetchLeaderboard()`|
| `uiSlice`          | `activeMenu`, `mobileSidebarOpen`, `setMobileSidebarOpen()`, `setActiveMenu()` |

## API

Mock API in `src/api/index.js` with simulated network behavior:

| Function           | Returns             | Source Data          |
|--------------------|---------------------|----------------------|
| `fetchProjects()`  | Project cards array | `data/projects.json` |
| `fetchLeaderboard()`| Ranked user list   | `data/leaderboard.json` |
| `fetchUser()`      | User profile object | `data/user.json`     |

Network simulation: 300–800ms random delay, 5% error rate, loading skeletons, error states with retry.

## Responsive Design

Single layout using Tailwind `lg:` breakpoint (1024px):

- **Mobile (< 1024px)** — Hamburger menu, sidebar slides in as fixed overlay with backdrop blur, panels stack vertically
- **Desktop (≥ 1024px)** — Static sidebar, horizontal two-column panel layout (ProjectList + Leaderboard), score badge visible

### Mobile Sidebar Animation

- Fixed positioning with `translateX` slide transition (300ms cubic-bezier spring curve)
- GPU-accelerated via `will-change-transform`
- Backdrop overlay fades in/out with `backdrop-blur`
- Close button with `active:scale-90` press feedback

## Animations & UX

- XP progress bar animates width on load with striped gradient
- Card hover effects (shadow lift + subtle scale)
- Fade-in and slide-up entrance animations
- Skeleton loading placeholders during data fetch
- Custom styled scrollbar
- Hamburger button press animation

## Performance

- `React.lazy()` + `Suspense` for ProjectList and Leaderboard
- `React.memo()` on all child components
- Zustand selector-based re-renders (no unnecessary updates)
- `structuredClone` in mock API to prevent reference mutations

## Tech Stack

- **React 19** — UI framework
- **Vite 8** — Build tool
- **Tailwind CSS 4** — Utility-first styling
- **Zustand 5** — State management
- **Font Awesome 6** — Icons (CDN)
- **Nunito** — Primary font (Google Fonts)
