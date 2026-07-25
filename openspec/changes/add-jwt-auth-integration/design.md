## Approach

Keep `App.tsx` as the initial owner of authenticated user/session state. Add `src/api/auth.ts` for login, refresh, logout, current-user lookup, and token storage; add `src/api/client.ts` for authenticated requests.

`RoleLogin.tsx` retains its existing UI but calls login instead of using the current simulated timeout. The active UI role is derived from the returned backend `user.role_name`.

## Token flow

1. Login stores access token, refresh token, and user in `localStorage` when remembered, otherwise `sessionStorage`.
2. Requests send the access token as a Bearer token.
3. One 401 triggers one shared refresh request and one retry of the original request.
4. Failed refresh clears the session and returns the UI to login.
5. Logout calls the backend best-effort, then always clears local session data.

The Vite `VITE_API_BASE_URL` variable contains only the public Flask base URL. No backend or AI-provider secret may enter the frontend.

## Failure handling

- Display login errors for invalid credentials and backend connection failures.
- Do not retry non-401 errors or retry an already retried request.
- Do not expose token values in UI, logs, URLs, or errors.

## Validation

Run `npm run lint` and `npm run build`. With the Flask app running, manually verify login, `/me`, a single refresh/retry, logout, and a rejected protected request after logout.
