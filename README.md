# Chaoss

**Chaoss** is an online chess platform built with React. Play live games against other players, solve a new puzzle every day, and follow your progress through your personal stats.

The name is a wordplay on *chaos* and *chess*: the long-term idea is a "Mayhem" mode where power-ups shake up classic chess. For now, Chaoss focuses on a solid classic chess experience.

An "exam" branch has been created and left untouched to represent a image of how far in the process the project reached at the time of hand in the 21th of December 2026.

Chess pieces by Kadagaden, from (https://github.com/Kadagaden/chess-pieces?tab=readme-ov-file), licensed under CC BY 4.0. Colors modified.

- **Live site:** https://chaoss.mortenhelander.dk
- **Backend repository:** [ChessBackendAPI](https://github.com/MortenHelander/ChessBackendAPI)

---

## Features

- **Live multiplayer chess.** Moves appear instantly for both players through a WebSocket connection.
- **Matchmaking.** Press *Play* and get paired with the next player who joins the queue.
- **Click-to-move board.** Legal-move hints (dots and capture rings), a highlight on the last move, and a board that flips automatically when you play black.
- **Daily puzzle.** A new puzzle from Lichess every day, with a limited number of tries and progress that is saved between visits.
- **Stats.** Games played, wins, losses, draws, win rate and MMR, plus puzzle stats (solve rate and average tries).
- **Accounts.** Register, log in and edit your profile, with validation that mirrors the backend's rules.
- **Responsive design.** Built mobile-first, so it fits phones down to 360px wide and scales up to desktop.

## Tech stack

| Part | Technology |
| --- | --- |
| Frontend | React, Vite, React Router |
| Styling | CSS Modules, CSS custom properties (design tokens) |
| Communication | Fetch API (REST), WebSocket (live games) |
| Backend | Java, Javalin, JPA/Hibernate, PostgreSQL (separate repository) |
| Deployment | GitHub Actions, Docker, Caddy, Watchtower |

## Getting started

### Prerequisites

- Node.js 20 or newer
- The [backend](https://github.com/MortenHelander/ChessBackendAPI) running locally (default: `http://localhost:7070`)

### Installation

```bash
git clone https://github.com/MortenHelander/chessFrontend.git
cd chessFrontend
npm install
```

Create a `.env` file in the project root (see `.env.example`):

```env
VITE_API_URL=http://localhost:7070/api/v1
```

### Running

```bash
npm run dev       # development server on http://localhost:5173
npm run build     # production build in /dist
npm run preview   # preview the production build locally
```

## Project structure

```
src/
├── assets/          # images, piece SVGs, logo
├── components/      # reusable components, grouped by feature
│   ├── authcomponents/    # FormField, LoginForm, RegisterForm
│   ├── chesscomponents/   # Board, Square, PlayerCard, GameOverPanel
│   ├── gamehub/           # BackButton, ModeBanner, ProfileStats, StatTile
│   ├── layout/            # Layout, AnimatedBackground
│   └── puzzle/            # PuzzleStats
├── contexts/        # AuthProvider (logged-in user, login/logout/register)
├── pages/           # one folder per route (page component + CSS module)
├── styles/          # global CSS, variables (design tokens)
├── utils/           # validators, token helpers, useForm hook, piece lookup
├── apiFacade.js     # all communication with the backend
└── main.jsx
```

### Routes

| Path | Page | Login required |
| --- | --- | --- |
| `/` | Front page with game modes | No |
| `/login`, `/register` | Authentication | No |
| `/hub/:mode` | Game hub (play button + stats) | Yes |
| `/game/:id` | Live game | Yes |
| `/puzzles` | Puzzle hub (play button + puzzle stats) | Yes |
| `/puzzle/daily` | Today's puzzle | Yes |
| `/me` | Profile | Yes |

## Architecture and design decisions

### The backend owns the chess rules
The frontend contains **no chess logic**. Every response about a game is a complete snapshot: the board, whose turn it is, the last move, the legal moves and the game status. The frontend only displays it. Special moves like castling, en passant and promotion are handled entirely by the backend's engine, and the board can never drift out of sync with the real game.

### One way to update a game
A game snapshot arrives through three paths: the initial load, the response to your own move, and the WebSocket when your opponent moves. All three simply call `setGame(snapshot)`. Values like "is it my turn" and "is the game over" are derived from that snapshot on every render instead of being stored separately, so there is only one source of truth.

### Concurrency
- **Optimistic locking.** If two moves reach the same game at the same moment, the backend rejects one with `409 Conflict`, and the frontend re-fetches the game.
- **Matchmaking.** The queue is a synchronized service in the backend, so two players joining at the same time can never both end up waiting or be matched twice. The waiting player polls for a match every 2 seconds and leaves the queue automatically when the page is closed.
- **Double submits.** Buttons are disabled while a request is in flight.

### Authentication
- The JWT is stored in `localStorage`. The frontend decodes it to read the user and checks the `exp` claim, so an expired token counts as logged out.
- Any `401` on an authenticated request logs the user out through a callback from the API facade to the `AuthProvider`. This keeps the plain JavaScript facade independent of React.
- Changing your username logs you out, because the token is tied to it.

### Reusable building blocks
- `Board` and `Square` are pure display components that receive data and report clicks. They are used by both games and puzzles.
- `FormField` and the `useForm` hook are shared by the login, register and profile forms.
- `ModeBanner` takes its button as `children`, so the game hub and the puzzle hub can share it.
- Styling is built on CSS variables (colors, spacing, radii) shared by every CSS module.

### Error handling
All requests go through one `apiFetch` helper. It turns every failed response into `{ status, message }`, handles empty `204` responses, and copes with error bodies that aren't JSON. Pages handle loading, error and success states separately, with a *Try again* option where it makes sense.

## Deployment

On every push to `main`, GitHub Actions builds the app. The build is served through Docker behind a Caddy reverse proxy, which also handles HTTPS. Watchtower keeps the containers updated. The backend is deployed the same way, as a separate container.

## Known limitations and future work

- **Mayhem mode** (power-ups) is designed but not implemented yet.
- **Promotion** always picks a queen. A piece picker is planned.
- **Matchmaking** uses polling. A WebSocket would make matches instant.
- **No refresh tokens.** When the JWT expires, the user has to log in again.
- **The opponent's stats** (MMR, wins/losses) are not shown on the player cards yet.

## Credits and licenses

- **Chess pieces:** "<piece set name>" by <creator>, from <source link>, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). <!-- TODO: fill in, and add "Colors modified" if you changed them -->
- **Images:** <photo credits, e.g. "Photo by <name> on Pexels"> <!-- TODO -->
- **Font:** [Fredoka](https://fonts.google.com/specimen/Fredoka), SIL Open Font License, via Fontsource.
- **Daily puzzles:** provided by the [Lichess API](https://lichess.org/api).

## Author

Morten Helander. Made as a 3rd-semester computer science project.