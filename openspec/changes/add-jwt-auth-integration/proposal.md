## Why

The current frontend login is visual-only: it changes local role state after a delay and makes no request to the Flask backend. The demo needs the UI to use real JWT authentication so later protected workflow APIs can be called reliably.

## What changes

- Connect the existing login UI to the Flask login, current-user, refresh-token, and logout endpoints.
- Add a small dependency-free API/token layer with a single refresh-and-retry path.
- Restore a remembered session on startup and show login errors without changing the existing visual design.

## Non-goals

- New identity providers, signup, password reset, social login, routing/state libraries, or production cookie-based auth.
- Frontend-only authorization as a replacement for backend permission checks.

## Demo value

The existing Writer, Editor, and Creative Director screens become genuine authenticated sessions, allowing the rest of the demo to call protected backend APIs with the correct user identity.
