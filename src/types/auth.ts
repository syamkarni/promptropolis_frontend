export type ApiUser = {
  id?: number | string
  email?: string
  role_name: 'Writer' | 'Editor' | 'Creative Director'
  [key: string]: unknown
}

export type AuthSession = {
  accessToken: string
  refreshToken: string
  user: ApiUser
}

export type LoginCredentials = {
  email: string
  password: string
}

export type LoginResponse = {
  access_token: string
  refresh_token: string
  user: ApiUser
}

export type RefreshTokenResponse = {
  access_token: string
}
