# ⚖️ The LLM Court — Frontend

The React frontend for [The LLM Court](https://github.com/moksh555/The-LLM-Court-Backend) — a multi-agent legal simulation where LLMs debate a case you provide. The UI streams each courtroom stage live as the backend processes it, rendering the plaintiff, defense, jury, and judge transcripts in real time.

## Key Features

- **Real-time SSE streaming** — each courtroom stage (Opening, Arguments, Closing, Jury, Judge) renders progressively as the backend sends events
- **Full authentication flow** — email/password register & login, Google OAuth one-click sign-in, httpOnly cookie session management
- **Chat history sidebar** — saved case transcripts are persisted per user; clicking a past case loads the full transcript in read-only view
- **Dark / light theme toggle** — user preference persisted across sessions via a custom `useCourtTheme` hook
- **Landing page** with feature showcase, how-it-works walkthrough, and trust indicators
- **Deployed on Vercel** with a `vercel.json` SPA fallback configuration

## Tech Stack

| Layer | Technology |
|---|---|
| Language | JavaScript (ES Modules) |
| UI Library | React 19 |
| Routing | React Router v7 |
| Styling | Tailwind CSS v4 |
| HTTP | Fetch API (native) + Axios |
| Build Tool | Vite 7 |
| Deployment | Vercel |

## Project Structure

```
src/
├── components/
│   ├── court/           # Dashboard, ChatArea, Composer, Sidebar, StageEventCard, TranscriptMessageCard
│   ├── auth/            # Login/Register cards, Google OAuth button, RequireAuth guard
│   └── LandingPage/     # Hero, Features, HowItWorks, Trust, Footer
├── hooks/
│   ├── useCourtStream.js   # SSE consumer: reads /court/case/stream, emits stage events
│   ├── useCourtHistory.js  # Fetches and caches saved case list
│   ├── useCourtUser.js     # Reads current user display name
│   └── useCourtTheme.js    # Dark/light theme state
├── pages/               # Route-level page components
├── services/
│   ├── courtApi.js      # streamCase(), getChatHistory(), getChatById(), getMe()
│   └── authApi.js       # login(), register(), logout(), googleLogin()
└── utils/
    ├── cn.js                # Tailwind class merging utility
    └── normalizeModelText.js # Strips raw model IDs to display names
```

## Setup & Installation

**Prerequisites**: Node.js 18+, npm. The [LLM Court Backend](https://github.com/moksh555/The-LLM-Court-Backend) must be running.

1. **Clone the repository**
   ```bash
   git clone https://github.com/moksh555/The-LLM-COURT-FRONTEND.git
   cd The-LLM-COURT-FRONTEND
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment** — create a `.env` file:
   ```env
   VITE_BASE_URL=http://localhost:8000/api/v1
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`.

5. **Build for production**
   ```bash
   npm run build
   ```

## Usage

1. Navigate to `/` to view the landing page
2. Register at `/register` or sign in at `/login` (Google OAuth available)
3. After login you land on the Court Dashboard
4. Type a case description in the composer and press **Send**
5. Watch each stage stream in live — Opening Statements → Arguments → Closing → Jury → Judge's Verdict
6. Past cases appear in the left sidebar and can be reopened at any time
