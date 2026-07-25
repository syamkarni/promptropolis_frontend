## 1. API and types

- [x] 1.1 Add auth API types and public Vite API-base configuration.
- [x] 1.2 Add token storage, login, current-user, refresh, and logout functions.
- [x] 1.3 Add an authenticated request wrapper with one shared refresh-and-retry path.

## 2. Login and session UI

- [x] 2.1 Replace simulated login with the real backend request while preserving the current form and loading state.
- [x] 2.2 Derive the active role from the backend user and display login/connection errors.
- [x] 2.3 Restore a valid session on startup and clear it on logout or refresh failure.

## 3. Verification

- [x] 3.1 Run `npm run lint`.
- [x] 3.2 Run `npm run build`.
- [ ] 3.3 Manually verify login -> `/me` -> one refresh/retry -> logout -> protected-request rejection against the local Flask backend.
- [x] 3.4 Inspect the diff and confirm tokens and secrets are absent.
