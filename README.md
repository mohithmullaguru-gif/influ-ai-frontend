# influ.ai — Frontend

The **influ.ai** frontend is a React application that provides the complete user interface for the AI-powered Instagram content idea platform. It guides creators through sign-up and onboarding, connects to the FastAPI backend to trigger AI idea generation, and presents personalized content ideas in a clean, modern dashboard.

---

## Project Overview

influ.ai helps Instagram influencers stay consistent and creative by generating niche-specific content ideas powered by AI. The frontend handles the full user journey — from the public landing page and authentication screens, through the two-step onboarding flow where users select their niche and enter their Instagram handle, to the main dashboard where ideas are generated, browsed, saved, and managed.

The frontend communicates exclusively with the influ.ai FastAPI backend via Axios, using JWT tokens stored in `localStorage` for authenticated requests.

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Framework** | React 19 + TypeScript | Component-based UI with full type safety |
| **Build Tool** | Vite 7 | Fast development server and optimized production builds |
| **Styling** | Tailwind CSS 4 | Utility-first CSS framework |
| **UI Components** | shadcn/ui + Radix UI | Accessible, pre-built component primitives |
| **HTTP Client** | Axios | API communication with JWT interceptor |
| **Routing** | Wouter | Lightweight client-side routing |
| **Icons** | Lucide React | Consistent icon set |
| **Notifications** | Sonner | Toast notification system |
| **Fonts** | Inter (Google Fonts) | Clean, modern sans-serif typeface |
| **Testing** | Vitest | Unit and integration tests |

---

## Folder Structure

```
client/
├── public/
│   └── favicon.ico              # App favicon
├── src/
│   ├── components/
│   │   └── ui/                  # shadcn/ui component library (Button, Card, Input, etc.)
│   ├── contexts/
│   │   └── AuthContext.tsx      # Global auth state: user, login, logout, register
│   ├── lib/
│   │   ├── api.ts               # Axios instance with base URL and JWT interceptor
│   │   └── trpc.ts              # tRPC client binding (for Node.js layer)
│   ├── pages/
│   │   ├── Landing.tsx          # Public landing page with hero, features, and CTA
│   │   ├── Login.tsx            # Login form
│   │   ├── Register.tsx         # Registration form
│   │   ├── Onboarding.tsx       # 2-step onboarding: niche selection + Instagram handle
│   │   ├── Dashboard.tsx        # Main app: idea generation, idea cards, saved ideas
│   │   ├── Profile.tsx          # Profile settings: update niche and Instagram handle
│   │   ├── Home.tsx             # Root redirect handler
│   │   └── NotFound.tsx         # 404 page
│   ├── App.tsx                  # Route definitions and protected route logic
│   ├── main.tsx                 # React entry point with providers
│   └── index.css                # Global styles and Tailwind theme tokens
├── index.html                   # HTML entry point with font imports
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript configuration
└── README.md
```

---

## Environment Variables

Create a `.env` file in the `client/` directory with the following variables:

| Variable | Required | Description |
|---|---|---|
| `VITE_API_BASE_URL` | Yes | Base URL of the FastAPI backend. For local development use `http://localhost:3000` (proxied through Node.js). For direct FastAPI access use `http://localhost:8000`. |
| `VITE_APP_TITLE` | No | Display name shown in the browser tab. Defaults to `influ.ai`. |

> **Note:** All environment variables used in the frontend must be prefixed with `VITE_` to be exposed by Vite at build time.

---

## Setup and Installation

### Prerequisites

- Node.js 18 or higher
- pnpm (recommended) or npm
- The influ.ai FastAPI backend running on port 8000

### Step 1 — Clone the repository

```bash
git clone https://github.com/your-username/influ-ai-frontend.git
cd influ-ai-frontend
```

### Step 2 — Install dependencies

```bash
pnpm install
```

### Step 3 — Configure environment variables

```bash
cp .env.example .env
# Edit .env and set VITE_API_BASE_URL to your backend URL
```

### Step 4 — Start the development server

```bash
pnpm dev
```

The app will be available at `http://localhost:5173`.

---

## How to Run Locally

The frontend is designed to run alongside the Node.js Express gateway (which proxies `/api/*` requests to the FastAPI backend). The full local development setup requires three processes running concurrently:

**Terminal 1 — FastAPI backend:**
```bash
cd ../backend
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

**Terminal 2 — Node.js gateway (handles auth + proxying):**
```bash
cd ..
pnpm dev
```

The Node.js server starts on port 3000 and serves the React frontend via Vite HMR while proxying all `/api/*` requests to FastAPI on port 8000.

---

## Running Tests

```bash
pnpm test
```

All 6 Vitest tests should pass. Tests cover the tRPC authentication layer and API route configuration.

---

## Pages and User Flow

The application follows a linear onboarding flow before granting access to the main dashboard.

| Page | Route | Access | Description |
|---|---|---|---|
| **Landing** | `/` | Public | Marketing page introducing influ.ai with hero section, feature highlights, how-it-works steps, creator testimonials, and sign-up CTA. |
| **Register** | `/register` | Public | Sign-up form collecting full name, email, and password. On success, redirects to the onboarding flow. |
| **Login** | `/login` | Public | Login form with email and password. On success, redirects to the dashboard or onboarding if not yet completed. |
| **Onboarding** | `/onboarding` | Authenticated | Two-step flow. Step 1 presents a grid of 10 niche options (Fitness, Tech, Travel, Food, Beauty, Business, Fashion, Gaming, Lifestyle, Finance). Step 2 collects the user's Instagram handle. |
| **Dashboard** | `/dashboard` | Authenticated | Main application view. Users click **Generate Ideas** to trigger the full AI pipeline. Results appear as idea cards showing the title, description, content type badge (Reel, Carousel, Story, etc.), hashtags, and save/delete actions. A **Saved Ideas** tab filters to bookmarked ideas only. |
| **Profile** | `/profile` | Authenticated | Settings page where users can update their niche and Instagram handle at any time. |

---

## Authentication Flow

Authentication state is managed globally through `AuthContext`. On application load, the context checks `localStorage` for a stored JWT token and calls `/api/auth/me` to validate it. If valid, the user is considered authenticated. On logout, the token is removed from `localStorage` and the user is redirected to the landing page.

The Axios instance in `src/lib/api.ts` automatically attaches the JWT token to every outgoing request via a request interceptor, and redirects to `/login` on any `401 Unauthorized` response via a response interceptor.

Protected routes are wrapped in a `ProtectedRoute` component in `App.tsx` that redirects unauthenticated users to `/login` and users who have not completed onboarding to `/onboarding`.

---

## Design System

The application uses a **purple/violet brand palette** suited to the creative social media audience. The primary color is a vibrant violet (`#7c3aed`) used for CTAs, active states, and brand accents. The background is a soft off-white (`#f5f3ff`) that keeps the interface light and approachable. Typography is set in **Inter**, a clean geometric sans-serif that reads well at all sizes. All interactive components use shadcn/ui primitives built on Radix UI, ensuring full keyboard accessibility and ARIA compliance out of the box.
