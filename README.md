# Online Poll

A full-featured polling app: create a poll, share it with one link, and let anyone vote and see the results as a list, a table or a chart. Built with **React 19**, **TypeScript** and **Vite**, and deployed on **Vercel**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-online--poll--web.vercel.app-black?style=for-the-badge&logo=vercel)](https://online-poll-web.vercel.app)

![React](https://img.shields.io/badge/React_19-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=flat&logo=redux&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-FF4154?style=flat&logo=reactquery&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)
![Material UI](https://img.shields.io/badge/Material_UI-007FFF?style=flat&logo=mui&logoColor=white)

![Online Poll screenshot](public/poll-app-screenshot.png)

**[Try the live demo](https://online-poll-web.vercel.app)**. You don't need an account: click **Try Demo** on the sign-in page.

## Features

**For poll creators**

- Sign in, or try the app instantly with a one-click demo login
- Create polls with a title, a description and 2 to 7 options, with live character counters and validation (no empty or duplicate options)
- Edit a poll's title and description at any time
- Manage all polls from one dashboard: search by title, sort by date or number of participants, and delete with a confirmation dialog
- Copy a shareable link to any poll in one click
  **For voters**
- Open a poll link and vote without signing in
- Choose one or several options and vote under a unique name (duplicate names are rejected)
- The browser remembers which polls you've already voted on
- Switch between a **list view** and a **table view** of who voted for what
- Open a **bar chart** of the results (desktop)
  **Experience**
- Responsive layout for phones, tablets and desktops, with a hint to rotate the device on small screens
- Skeleton loaders, empty states, error screens and a 404 page
- Toast notifications for every success and error

## Tech Stack

| Area                 | Technology                                                        |
| -------------------- | ----------------------------------------------------------------- |
| UI                   | React 19, TypeScript, Material UI 7, Tailwind CSS 4, MUI X Charts |
| Routing              | React Router 7                                                    |
| Server state         | TanStack Query (caching and refetching)                           |
| Client state         | Redux Toolkit (auth, alerts, poll link)                           |
| Forms and validation | React Hook Form, Zod                                              |
| API                  | Axios with a shared client and interceptors                       |
| Real-time            | Socket.IO client                                                  |
| Tooling              | Vite 7, ESLint 9, Prettier, Yarn 4                                |
| Deployment           | Vercel                                                            |

The backend is a separate Express API. This repo contains the front end only.

## Engineering Highlights

- **Server state and client state are kept separate.** TanStack Query handles fetching and caching, while Redux Toolkit holds only app-level UI state.
- **Type-safe forms.** Zod schemas validate the forms and also provide the TypeScript types, so there is one source of truth.
- **Global error handling.** An Axios response interceptor catches expired sessions (401), logs the user out, redirects them and shows a message.
- **Protected routes.** Creating, editing and managing polls requires sign-in, while poll links stay public.
- **Performance.** Pages and the chart library are loaded lazily with `React.lazy` and `Suspense`. Lists and rows are memoized with `memo`, `useMemo` and `useCallback`. The list/table switch uses `useTransition` to keep the UI responsive.
- **Live vote updates.** The Socket.IO client joins a poll's room and merges incoming votes into the query cache with an immutable update helper, so the UI updates without refetching.
- **Reusable custom hooks.** The project includes `useDebounce`, `useThrottle`, their callback variants, `useAuth`, `useAlert` and more.
- **Resilience.** An error boundary wraps the app, and every data screen has loading, empty and error states.
- **Clean structure.** API calls, types, hooks, schemas, constants and pages are organized by feature.

## Performance and Lighthouse

Mobile results from [Google PageSpeed Insights](https://pagespeed.web.dev/analysis/https-online-poll-web-vercel-app/hywsfj3wk2twcbecb8jsyw?form_factor=mobile):

![Lighthouse mobile scores: 100 for Performance, Accessibility, Best Practices and SEO](docs/performance/lighthouse-mobile-scores.png)

![Lighthouse mobile metrics: FCP 0.9 s, LCP 1.7 s, TBT 0 ms, CLS 0 and Speed Index 1.7 s](docs/performance/lighthouse-mobile-vitals.png)

| Lighthouse category | Score | Metric | Result |
| ------------------- | ----: | ------ | -----: |
| Performance         | 100   | First Contentful Paint (FCP) | 0.9 s |
| Accessibility       | 100   | Largest Contentful Paint (LCP) | 1.7 s |
| Best Practices      | 100   | Total Blocking Time (TBT) | 0 ms |
| SEO                 | 100   | Cumulative Layout Shift (CLS) | 0 |
|                     |       | Speed Index | 1.7 s |

Performance improvements include:

- **Lazy-loaded routes and charts.** Main routes are split and loaded on demand, and the MUI chart code is deferred until needed.
- **Production chunking.** Vite separates React and related framework dependencies into a vendor chunk, allowing application and framework code to be delivered independently.
- **Smaller logo asset.** The navbar logo was resized to better match its rendered dimensions, reducing its file size and image download cost.
- **Prioritized LCP image.** The landing-page image is preloaded from the document and marked with high fetch priority so the browser can request it early.
- **Preloaded critical font.** The Roboto 500 font used early in the page is preloaded, with `font-display: swap` to keep text visible while it loads.
- **Reduced layout shifts.** Font loading, image dimensions and element heights were adjusted to keep the layout stable as content appears.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 22 or higher
- [Yarn](https://yarnpkg.com/) 4

### Installation

```bash
git clone https://github.com/anes-webdev/online-poll-web.git
cd online-poll-web
cp .env.example .env
yarn
yarn dev
```

### Environment variables

| Variable            | Description                                                       |
| ------------------- | ----------------------------------------------------------------- |
| `VITE_API_BASE_URL` | URL of the poll API (for example `http://localhost:8080` locally) |
| `VITE_APP_BASE_URL` | Public URL of this app, used to build shareable poll links        |

`.env.example` includes both local and Vercel values. Keep only the set you need.

### Scripts

| Command        | What it does                         |
| -------------- | ------------------------------------ |
| `yarn dev`     | Start the development server         |
| `yarn build`   | Type-check and build for production  |
| `yarn preview` | Preview the production build locally |
| `yarn lint`    | Run ESLint                           |

## Known Limitations

- **Live updates run locally only.** The WebSocket connection is turned off in production builds because Vercel doesn't support persistent WebSocket connections. On the hosted demo, results update when the page is refreshed. Running the app with a local backend shows votes arriving in real time.
- **Poll options can't be edited after creation.** Edit mode covers the title and description only.

## Author

**anes-webdev** - [GitHub](https://github.com/anes-webdev)

If you find this project useful, consider giving it a star.
