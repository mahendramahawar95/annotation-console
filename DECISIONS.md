# DECISIONS.md

## Overview

This project implements an annotation activity console using Next.js (App Router), React, TypeScript, Redux Toolkit, Tailwind CSS, IndexedDB, WebSocket updates, and streamed markdown rendering. The primary goal was to build a reliable frontend data layer capable of handling inconsistent backend data and real-time updates while maintaining type safety.

---

# 1. State Management

## Why Redux Toolkit + createEntityAdapter

I chose Redux Toolkit because the assessment explicitly requested it and it is well suited for managing normalized collections of entities.

`createEntityAdapter` provides:

- O(1) lookup by id
- Easy updates and upserts
- Built-in selectors
- Minimal boilerplate

Tasks are stored as normalized entities instead of arrays to simplify WebSocket updates and partial entity modifications.

---

## Why Async Thunks instead of RTK Query

I chose `createAsyncThunk` instead of RTK Query.

Reasons:

- The application requires custom initialization logic.
- Cached IndexedDB data must load before network requests.
- Fresh data replaces cached data after revalidation.
- WebSocket updates modify Redux state independently.

RTK Query could also solve this problem, but async thunks provided greater flexibility for the required cache-first workflow.

---

# 2. API Normalization

The backend intentionally returns inconsistent data.

Examples:

- Status values have inconsistent casing.
- Unknown task types are returned.
- Annotation counts are sometimes strings.
- Dates are sometimes ISO strings and sometimes epoch timestamps.
- Assignee may be null.

Instead of exposing raw API models to the UI, every response is normalized before entering Redux.

Examples:

- `"InProgress"` → `TaskStatus.InProgress`
- `"BLOCKED"` → `TaskStatus.Blocked`
- `"video"` → `TaskType.Unknown`
- `"15"` → `15`
- ISO timestamps → epoch milliseconds

This guarantees that the UI only works with consistent domain models.

Unknown values are preserved using `Unknown` enum values instead of throwing errors or silently dropping data.

---

# 3. TypeScript Strategy

Raw backend models and frontend domain models are separated.

```
RawTask
      ↓ normalize()
Task
```

The UI never consumes raw backend objects.

Strict TypeScript mode was used throughout the project and explicit `any` was avoided.

---

# 4. Real-Time Updates

A custom `useTaskFeed` hook manages the WebSocket connection.

Supported events:

- task.updated
- task.assigned
- annotation.created

Updates are merged directly into Redux using entity adapter methods.

If an event references a task that has not yet been loaded, the client requests that task from the API and upserts it into the store.

The hook also reconnects automatically if the WebSocket closes unexpectedly.

---

# 5. Streaming AI Summary

Task summaries are streamed incrementally using Server-Sent Events.

Instead of waiting for the entire response, markdown is rendered as chunks arrive, providing immediate feedback to the user.

If another task is selected while streaming:

- the previous stream is aborted
- a new stream begins

Stream errors are surfaced to the user instead of failing silently.

---

# 6. Safe Markdown Rendering

The streamed content is considered untrusted.

Rendering pipeline:

```
Server Stream
      ↓
React Markdown
      ↓
remark-gfm
      ↓
rehype-sanitize
      ↓
Safe HTML
```

`rehype-sanitize` removes unsafe HTML such as:

- `<script>`
- inline JavaScript
- event handlers (e.g. `onerror`)
- injected HTML

No streamed HTML is inserted using `dangerouslySetInnerHTML`.

---

# 7. IndexedDB Cache

The latest fetched task list is cached using localForage.

Application startup flow:

1. Load cached tasks.
2. Display cached data immediately.
3. Mark data as stale.
4. Fetch fresh data.
5. Replace Redux state.
6. Update IndexedDB.

This improves perceived performance while keeping the UI synchronized with the server.

---

# 8. Pagination Strategy

The server already performs pagination.

Only one page (20 tasks) is requested at a time.

Real-time WebSocket updates are merged into the currently loaded page.

If an unseen task receives an update, it is fetched individually and inserted into Redux.

This prevents downloading the full dataset while still reflecting live changes.

---

# 9. Edge Cases Handled

Handled:

- Unknown task types
- Unknown statuses
- Null assignee
- Mixed timestamp formats
- String annotation counts
- Slow API responses
- Empty task list
- Loading state
- Error state
- Streaming cancellation
- WebSocket reconnect
- Missing tasks referenced by events

---

# 10. Trade-offs

I intentionally focused on correctness rather than UI polish.

I did not implement:

- optimistic assignment
- virtualization
- charts
- redux-persist
- IndexedDB summary caching

These were optional according to the assessment and I prioritized the required functionality.

---

# 11. What I Would Improve

With more time I would add:

- RTK Query comparison implementation
- Better WebSocket reconnection backoff
- Offline mutation queue
- Virtualized task table for very large datasets
- Optimistic updates with rollback
- Additional unit and integration tests
- Accessibility improvements
- Performance profiling

---

# 12. AI Usage

AI was used as a development assistant for:

- discussing architecture
- reviewing Redux patterns
- validating TypeScript typing strategies
- generating boilerplate
- improving documentation

# Bug Hunt (TaskTicker)

The provided TaskTicker component contained several issues.

## Bug 1

Problem:

The interval callback captured stale state.

Fix:

Used a functional state update (`setTick(prev => prev + 1)`).

---

## Bug 2

Problem:

The component fetched `/api/tasks/null` before a task was selected.

Fix:

Added a guard to prevent requests when `selectedId` is null.

---

## Bug 3

Problem:

React state was mutated using `push()`.

Fix:

Returned a new array instead of mutating existing state.

---

## Bug 4

Problem:

Array.sort() mutated React state.

Fix:

Sorted a copied array using `[...tasks].sort()`.

---

## Bug 5

Problem:

The list used the array index as the React key.

Fix:

Used `task.id` as the key.

---

## Bug 6

Problem:

Requests were not cancelled when selecting another task.

Fix:

Used `AbortController` to cancel previous requests.

---

Every generated solution was reviewed, integrated manually, and tested before being added to the project. I verified the behavior against the project requirements rather than accepting generated code unchanged.
