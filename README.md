# Flikky — Touch Typing Trainer

[Flikky](https://flikky.ru) is a web application for learning and practising touch typing. It provides a structured exercise program, typing practice, progress tracking, and tests for measuring typing performance.

This repository contains the **frontend application**. The backend is maintained separately and is not included here.

## Features

- **Structured learning program** — work through exercises arranged in a progressive sequence.
- **Typing practice** — practise touch typing with immediate feedback while typing.
- **Typing statistics** — track speed (characters per minute), accuracy, and mistakes.
- **Progress tracking** — save completed exercises and follow learning progress.
- **Guest mode** — practise without an account; guest progress is stored in the browser.
- **User accounts** — registration, login, password recovery, and profile management.
- **Typing tests** — take typing tests and, when signed in, review saved results.
- **Keyboard settings** — select and persist keyboard-related preferences.
- **Theory section** — read guidance about touch typing.

## Tech Stack

### Frontend

- **React 18** and **TypeScript**
- **Vite** — development tooling and client/server builds
- **Redux Toolkit** — application state management
- **RTK Query** — data fetching and caching for API-backed features
- **React Router** — client-side routing
- **styled-components** — component styling and server-side style rendering
- **Motion** — UI animations
- **react-helmet-async** — page metadata
- **SVGR** — importing SVG assets as React components

### Server-Side Rendering

- **Node.js 22**
- **Express** — SSR application server
- **React SSR** — initial HTML rendering
- **Vite SSR** — loading the application during development and building the server entry for production

### Backend and Infrastructure

The backend is a separate application. The frontend communicates with it through HTTP requests; backend implementation and API contracts are outside the scope of this repository.

The deployed application uses:

- **Java / Spring Boot** for the backend
- **PostgreSQL** for persistent data
- **Docker** for containerization
- **Nginx** as a reverse proxy
- **Linux VPS** for hosting
- **Let's Encrypt** for HTTPS certificates

## Architecture

The application has three main runtime parts: the browser, the Express SSR server, and the backend API. In the deployed setup, Nginx routes page requests to the SSR server and `/api` requests to the backend.

```mermaid
flowchart TD
   Browser[Browser]
   Nginx[Nginx reverse proxy]
   SSR[Express SSR server<br/>React + Vite]
   API[Spring Boot API]
   DB[(PostgreSQL)]

   Browser -->|Page requests| Nginx
   Browser -->|/api requests| Nginx
   Nginx -->|Frontend routes| SSR
   Nginx -->|/api| API
   SSR -->|Initial data fetching| API
   API --> DB
```

### Server-Side Rendering Flow

1. The browser requests a page.
2. Nginx forwards the page request to the Express server.
3. Express creates a Redux store for that request.
4. The server fetches the data needed for the initial render from the backend API.
5. React renders the application to HTML. Page metadata and styles are collected during rendering.
6. Express sends the generated HTML, styles, metadata, and serialized Redux state to the browser.
7. The browser loads the client bundle and hydrates the rendered HTML using the preloaded state.

A separate Redux store is created for each SSR request, preventing state from being shared between users' requests.

### State Management and API Integration

Redux Toolkit manages client application state. The store is organized around application features such as users, programs, progress, testing, and keyboard settings.

RTK Query is used for supported API-backed data operations, including learning progress and test results. Other authentication and application requests use the Fetch API.

Guest exercise progress is stored in browser `localStorage`. Authenticated users work with progress stored by the backend. Keyboard settings are persisted in the browser as well.

## Project Structure

```text
.
├── public/                 # Static public assets
├── server/                 # Express SSR server and environment config
├── src/
│   ├── app/                # App setup, routing, providers, Redux store, SSR entry
│   ├── assets/             # Images, fonts, and other assets
│   ├── components/         # Pages, layouts, UI components, and feature blocks
│   ├── features/           # Feature state and API logic
│   │   ├── programs/
│   │   ├── progress/
│   │   ├── settings/
│   │   ├── test-results/
│   │   ├── testing/
│   │   └── user/
│   ├── mocks/              # Static mock data
│   ├── shared/             # Shared utilities and API helpers
│   ├── types/              # TypeScript declarations
│   ├── utils/              # General utilities
│   ├── consts.ts
│   └── themes.ts
├── dockerfile              # Multi-stage Docker build
├── index.html              # HTML template used by Vite and SSR
├── vite.config.ts
├── vitest.config.ts
└── package.json
```

## Getting Started

### Prerequisites

- **Node.js 22** (the version used by the Docker build and runtime)
- **npm**
- A running Flikky backend API instance for features that require server data

### Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/Annddrey/typing-trainer.git
cd typing-trainer
npm ci
```

### Environment Configuration

The repository includes a `.env.development` file with the default local configuration:

```env
SSR_API_BASE_URL=http://localhost:8080
SSR_PORT=3000
```

- `SSR_API_BASE_URL` is the backend base URL used by the SSR server when fetching initial data.
- `SSR_PORT` is the port used by the Express SSR server. It defaults to `3000` when not specified.

Make sure the backend API is reachable at the configured address. Update `SSR_API_BASE_URL` in `.env.development` if your local backend uses a different address.

### Run in Development

Start the application in SSR development mode:

```bash
npm run dev:ssr
```

Open [http://localhost:3000](http://localhost:3000).

The Express server runs Vite in middleware mode. The Vite configuration also proxies browser `/api` requests to `http://localhost:8080` during development.

### Production Build

Build the client bundle and the server-side rendering entry:

```bash
npm run build:client
npm run build:server
```

For a local production-mode run, after installing the full dependencies with `npm ci`, start the server with:

```bash
npm start
```

Set `SSR_API_BASE_URL` in the process environment to a backend URL reachable by the SSR server before starting. `.env.development` is loaded only outside production and is not used to configure the production process. The `npm start` script uses `cross-env` from `devDependencies`; the production Docker image uses the Dockerfile startup command instead.

### Docker

The repository includes a multi-stage Dockerfile. Build the image from the repository root:

```bash
docker build -f dockerfile -t flikky-frontend .
```

The image runs the production SSR server and exposes port `3000`. Pass `SSR_API_BASE_URL` when starting the container; the configured backend address must be reachable from inside the container. For example, when the backend is another service on the same Docker network, use its service name as the hostname:

```bash
docker run --rm -p 3000:3000 -e SSR_API_BASE_URL=http://backend:8080 flikky-frontend
```

In this example, `backend` must be a hostname or service name resolvable from the container. In a complete deployment, put Nginx in front of the SSR container: route frontend page and asset requests to this container and route browser `/api` requests directly to the backend. The SSR container does not itself proxy browser `/api` requests.

## Notes

- The frontend and backend are maintained in separate repositories.
- During development, browser `/api` requests are proxied by Vite to `http://localhost:8080`.
- During SSR, the server uses `SSR_API_BASE_URL` to fetch the initial data required for rendering.
- In production, Nginx routes frontend page requests and API requests to their respective servers.
