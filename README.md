# Material Icon React Template

A minimal React + TypeScript template with Material UI, Material Icons, and React Router. Includes a responsive shell layout with a sidebar, top navigation bar, and four example pages.

## Tech Stack

- **React 18** — UI library
- **TypeScript** — Type safety
- **Material UI v6** — Component library
- **MUI Icons (Material)** — Icon set
- **React Router v6** — Client-side routing
- **TanStack Query v5** — Server state management and data fetching
- **Axios** — HTTP client with interceptors
- **Vite 5** — Build tool and dev server

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start the development server |
| `pnpm build` | Type-check and build for production |
| `pnpm preview` | Preview the production build locally |
| `pnpm lint` | Run ESLint |

## Project Structure

```
src/
├── App.tsx              # MUI ThemeProvider + BrowserRouter
├── main.tsx             # React entry point
├── components/
│   ├── Layout.tsx       # Main shell with route outlets
│   ├── TopBar.tsx       # AppBar with notifications and user menu
│   └── Sidebar.tsx      # Responsive drawer navigation
└── pages/
    ├── Dashboard.tsx    # Stat cards and activity feed
    ├── Users.tsx        # Data table with status chips
    ├── Settings.tsx     # Profile form and preference toggles
    └── About.tsx        # Tech stack and feature overview
```

## Making API Calls

A pre-configured Axios instance lives at `src/lib/api.ts`. Set your backend URL in a `.env.local` file (copy from `.env.example`):

```env
VITE_API_BASE_URL=https://api.example.com
```

Use it with TanStack Query in any component:

```tsx
import { useQuery } from '@tanstack/react-query'
import api from '../lib/api'

type User = { id: number; name: string }

function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: () => api.get<User[]>('/users').then((r) => r.data),
  })
}
```

The Axios instance automatically:
- Attaches a `Bearer` token from `localStorage` if present
- Logs a warning on `401` responses (extend the interceptor to redirect to login)

## Customization

### Theme

Edit the theme in `src/App.tsx` to change the primary/secondary colors or switch to dark mode:

```ts
const theme = createTheme({
  palette: {
    mode: 'dark', // or 'light'
    primary: { main: '#1976d2' },
    secondary: { main: '#9c27b0' },
  },
})
```

### Navigation

Add or remove sidebar links in `src/components/Sidebar.tsx` by editing the `navItems` or `secondaryItems` arrays, then add the corresponding `<Route>` in `src/components/Layout.tsx`.
