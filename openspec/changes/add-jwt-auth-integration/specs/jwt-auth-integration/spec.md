## ADDED Requirements

### Requirement: Backend-backed login

The frontend MUST authenticate through the Flask login endpoint and use the returned user to select the workspace role.

#### Scenario: Valid login

- **WHEN** a user submits valid credentials
- **THEN** the frontend SHALL store the returned session, map `role_name` to its existing UI role, and show the workspace.

#### Scenario: Rejected login

- **WHEN** login is rejected or the backend cannot be reached
- **THEN** the frontend SHALL remain on the login screen and show a concise error without storing a session.

### Requirement: Access-token refresh

The frontend MUST use the access token for protected requests and perform at most one refresh-and-retry after a 401 response.

#### Scenario: Expired access token

- **WHEN** a protected request returns 401 and a valid refresh token exists
- **THEN** the frontend SHALL refresh the access token and retry the original request once.

#### Scenario: Invalid refresh token

- **WHEN** refresh fails
- **THEN** the frontend SHALL clear the session and return to login.

### Requirement: Logout cleanup

The frontend MUST clear its stored session after logout even if the logout API call fails.

#### Scenario: Logout

- **WHEN** an authenticated user selects logout
- **THEN** the frontend SHALL best-effort call the backend logout endpoint, clear locally stored auth data, and return to login.
