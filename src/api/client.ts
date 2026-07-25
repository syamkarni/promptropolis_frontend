import { apiBaseUrl } from './config'
import {
  ApiError,
  clearStoredSession,
  getAccessToken,
  refreshAccessToken,
} from './auth'

let refreshInFlight: Promise<string> | null = null

export class AuthenticationError extends ApiError {
  constructor() {
    super('Your session has ended. Please sign in again.', 401)
    this.name = 'AuthenticationError'
  }
}

function refreshOnce(): Promise<string> {
  if (!refreshInFlight) {
    refreshInFlight = refreshAccessToken()
      .catch((error: unknown) => {
        clearStoredSession()
        throw error
      })
      .finally(() => {
        refreshInFlight = null
      })
  }

  return refreshInFlight
}

function authenticatedHeaders(headers?: HeadersInit): Headers {
  const accessToken = getAccessToken()
  if (!accessToken) {
    throw new AuthenticationError()
  }

  const result = new Headers(headers)
  result.set('Authorization', `Bearer ${accessToken}`)
  return result
}

async function makeRequest(path: string, init: RequestInit): Promise<Response> {
  if (!apiBaseUrl) {
    throw new ApiError('API is not configured. Set VITE_API_BASE_URL and restart the app.')
  }

  try {
    return await fetch(`${apiBaseUrl}${path}`, {
      ...init,
      headers: authenticatedHeaders(init.headers),
    })
  } catch {
    throw new ApiError('Unable to connect to the server. Please try again.')
  }
}

export async function apiRequest(path: string, init: RequestInit = {}): Promise<Response> {
  const initialResponse = await makeRequest(path, init)
  if (initialResponse.status !== 401) {
    return initialResponse
  }

  try {
    await refreshOnce()
  } catch {
    throw new AuthenticationError()
  }

  const retryResponse = await makeRequest(path, init)
  if (retryResponse.status === 401) {
    clearStoredSession()
    throw new AuthenticationError()
  }

  return retryResponse
}
