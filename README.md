# Annotation Activity Console

A frontend take-home assessment built with **Next.js**, **React**, **TypeScript**, **Redux Toolkit**, and **Tailwind CSS**.

The application displays annotation tasks from a mock backend, keeps them synchronized via WebSocket events, streams AI-generated summaries safely, and caches data locally using IndexedDB.

---

## Tech Stack

Next.js (App Router)
React 18
TypeScript (Strict Mode)
Redux Toolkit
Tailwind CSS
IndexedDB (localforage)
WebSocket
Server-Sent Events (Streaming)
Jest + React Testing Library

---

## Prerequisites

The project was developed using:

Node.js:`v24.14.0`
pnpm: `10.31.0`

You can verify your versions with:

```bash
node -v
pnpm -v
```

---

## Project Structure

```text
.
├── apps
│   └── web              # Next.js application
├── packages
│   ├── api              # API client
│   ├── cache            # IndexedDB helpers
│   ├── store            # Redux Toolkit store
│   ├── types            # Shared TypeScript types
│   └── ui               # Shared UI components
├── mock-server          # Mock REST + WebSocket + SSE server
└── package.json
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd <repository-name>
```

Install dependencies:

```bash
pnpm install
```

---

## Start the Mock Server

Open a new terminal:

```bash
cd mock-server
pnpm install
pnpm mock
```

The mock server will start on:

```text
REST API
http://localhost:4000

WebSocket
ws://localhost:4000/ws
```

---

## Start the Frontend

Open another terminal in the project root:

```bash
pnpm dev
```

Open:

```text
http://localhost:3001
```

(or the port configured by your Next.js app)

---

## Running Tests

```bash
pnpm test
```

---

## Features

Typed API normalization
Redux Toolkit Entity Adapter
Search
Status filter
Type filter
Sorting
Server-side pagination
Task detail panel
Live WebSocket updates
Streaming AI summaries
Safe Markdown rendering with sanitization
IndexedDB cache with stale indication
Memoized selectors
Unit and component tests

---

## Architecture

REST API is the source of truth for paginated task data.
Redux Entity Adapter stores normalized task entities.
WebSocket events update existing tasks in real time.
AI summaries are streamed incrementally using Server-Sent Events (SSE).
Untrusted markdown is sanitized before rendering.
IndexedDB provides instant cached data while fresh data is fetched in the background.

---

## Notes

The mock server provided for the assessment has **not been modified**.
Unknown task types and inconsistent backend data are normalized before entering application state.
Loading, error, stale-cache, and empty states are handled explicitly.

---

## Development

Build the application:

```bash
pnpm build
```

Run production mode:

```bash
pnpm start
```

Contact : 7737813122 for any query
