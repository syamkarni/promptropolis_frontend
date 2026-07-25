import { apiBaseUrl } from './config'
import type {
  ApiUser,
  AuthSession,
  LoginCredentials,
  LoginResponse,
  RefreshTokenResponse,
} from '../types/auth'
import type { UserRole } from '../types/user'

const storageKeys = {
  accessToken: 'promptropolis.accessToken',
  refreshToken: 'promptropolis.refreshToken',
  user: 'promptropolis.user',
} as const

export const authSessionClearedEvent = 'promptropolis:auth-session-cleared'

type TokenStorage = Storage

export class ApiError extends Error {
  public readonly status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export function userRoleFromApiUser(user: ApiUser): UserRole {
  switch (user.role_name) {
    case 'Writer':
      return 'writer'
    case 'Editor':
      return 'editor'
    case 'Creative Director':
      return 'director'
  }
}

function storages(): TokenStorage[] {
  return [localStorage, sessionStorage]
}

function readSession(storage: TokenStorage): AuthSession | null {
  const accessToken = storage.getItem(storageKeys.accessToken)
  const refreshToken = storage.getItem(storageKeys.refreshToken)
  const storedUser = storage.getItem(storageKeys.user)

  if (!accessToken || !refreshToken || !storedUser) {
    return null
  }

  try {
    return { accessToken, refreshToken, user: JSON.parse(storedUser) as ApiUser }
  } catch {
    clearStoredSession()
    return null
  }
}

function storageForSession(): TokenStorage | null {
  return storages().find((storage) => readSession(storage) !== null) ?? null
}

function errorMessage(payload: unknown, fallback: string): string {
  if (!payload || typeof payload !== 'object') {
    return fallback
  }

  const message = payload as Record<string, unknown>
  return typeof message.message === 'string'
    ? message.message
    : typeof message.error === 'string'
      ? message.error
      : fallback
}

async function requestJson<T>(path: string, init: RequestInit): Promise<T> {
  if (!apiBaseUrl) {
    throw new ApiError('API is not configured. Set VITE_API_BASE_URL and restart the app.')
  }

  let response: Response

  try {
    response = await fetch(`${apiBaseUrl}${path}`, init)
  } catch {
    throw new ApiError('Unable to connect to the server. Please try again.')
  }

  if (!response.ok) {
    let payload: unknown
    try {
      payload = await response.json()
    } catch {
      payload = undefined
    }
    throw new ApiError(errorMessage(payload, 'The request could not be completed.'), response.status)
  }

  return response.json() as Promise<T>
}

export function getStoredSession(): AuthSession | null {
  const storage = storageForSession()
  return storage ? readSession(storage) : null
}

export function getAccessToken(): string | null {
  return getStoredSession()?.accessToken ?? null
}

export function getRefreshToken(): string | null {
  return getStoredSession()?.refreshToken ?? null
}

export function storeSession(session: AuthSession, remember: boolean): void {
  clearStoredSession()
  const storage = remember ? localStorage : sessionStorage
  storage.setItem(storageKeys.accessToken, session.accessToken)
  storage.setItem(storageKeys.refreshToken, session.refreshToken)
  storage.setItem(storageKeys.user, JSON.stringify(session.user))
}

export function replaceAccessToken(accessToken: string): void {
  storageForSession()?.setItem(storageKeys.accessToken, accessToken)
}

export function clearStoredSession(): void {
  storages().forEach((storage) => {
    Object.values(storageKeys).forEach((key) => storage.removeItem(key))
  })
  window.dispatchEvent(new Event(authSessionClearedEvent))
}

export async function login(credentials: LoginCredentials, remember: boolean): Promise<ApiUser> {
  const result = await requestJson<LoginResponse>('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  })

  storeSession(
    {
      accessToken: result.access_token,
      refreshToken: result.refresh_token,
      user: result.user,
    },
    remember,
  )
  return result.user
}

export async function getCurrentUser(): Promise<ApiUser> {
  const accessToken = getAccessToken()
  if (!accessToken) {
    throw new ApiError('Your session has ended.', 401)
  }

  return requestJson<ApiUser>('/api/auth/me', {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
}

export async function refreshAccessToken(): Promise<string> {
  const refreshToken = getRefreshToken()
  if (!refreshToken) {
    throw new ApiError('Your session has ended.', 401)
  }

  const result = await requestJson<RefreshTokenResponse>('/api/auth/refresh-token', {
    method: 'POST',
    headers: { Authorization: `Bearer ${refreshToken}` },
  })
  replaceAccessToken(result.access_token)
  return result.access_token
}

export async function logout(): Promise<void> {
  const accessToken = getAccessToken()
  try {
    if (accessToken) {
      await requestJson('/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}` },
      })
    }
  } finally {
    clearStoredSession()
  }
}
