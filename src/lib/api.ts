import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'

// Token storage key
const TOKEN_KEY = 'sms_relay_token'

/**
 * Get stored auth token
 */
export function getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY)
}

/**
 * Set auth token
 */
export function setToken(token: string): void {
    console.log('[API] Saving token to localStorage')
    localStorage.setItem(TOKEN_KEY, token)
}

/**
 * Clear auth token
 */
export function clearToken(): void {
    console.log('[API] Clearing token from localStorage')
    localStorage.removeItem(TOKEN_KEY)
}

/**
 * Axios instance configured for the SMS Relay API
 * Uses both cookies and Authorization header for auth
 */
export const api = axios.create({
    baseURL: '/api/v1',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
})

// Request interceptor - add Authorization header if token exists
api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = getToken()
        if (token) {
            console.log(`[API] Attaching token to ${config.url}`)
            if (config.headers) {
                config.headers.Authorization = `Bearer ${token}`
            }
        } else {
            console.log(`[API] No token found for ${config.url}`)
        }
        return config
    },
    (error: AxiosError) => {
        return Promise.reject(error)
    }
)

// Response interceptor for error normalization
api.interceptors.response.use(
    (response) => response,
    (error: AxiosError<{ message?: string; error?: string }>) => {
        // On 401, clear token (but not if we're just checking auth or logging in)
        const isAuthCheck = error.config?.url?.includes('/auth/me') || error.config?.url?.includes('/auth/login')
        if (error.response?.status === 401 && !isAuthCheck) {
            console.warn(`[API] 401 Unauthorized for ${error.config?.url}, clearing token`)
        }

        // Normalize error message
        const message =
            error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||
            'An unexpected error occurred'

        // Create normalized error
        const normalizedError = new Error(message)
            ; (normalizedError as Error & { status?: number }).status = error.response?.status

        return Promise.reject(normalizedError)
    }
)

// API Types
export interface User {
    id: string
    email: string
    name: string
    createdAt: string
}

export interface Project {
    id: string
    name: string
    status: 'active' | 'disabled'
    rateLimitPerMinute: number
    rateLimitPerDay: number
    deviceCount: number
    createdAt: string
}

export interface ApiKey {
    id: string
    key?: string // Only present on creation
    keyPrefix: string
    createdAt: string
    lastUsedAt?: string
    isActive: boolean
    graceExpiresAt?: string
}

export interface Device {
    id: string
    name: string
    status: 'online' | 'offline' | 'disabled'
    lastHeartbeat: string
    smsSentToday: number
    createdAt: string
}

export interface SmsLog {
    id: string
    projectId: string
    projectName: string
    recipient: string
    status: 'pending' | 'sent' | 'delivered' | 'failed'
    deviceId?: string
    deviceName?: string
    error?: string
    createdAt: string
}

export interface SmsUsage {
    totalProjects: number
    onlineDevices: number
    smsSentToday: number
    rateLimitUsed: number
    rateLimitMax: number
    killSwitchEnabled: boolean
}

// Auth API
export const authApi = {
    login: async (email: string, password: string) => {
        console.log('[API] Attempting login...')
        const response = await api.post<{ user: User; accessToken?: string }>('/auth/login', { email, password })
        if (response.data.accessToken) {
            console.log('[API] Login successful, saving token')
            setToken(response.data.accessToken)
        } else {
            console.warn('[API] Login successful but no accessToken in response')
        }
        return response
    },

    signup: async (name: string, email: string, password: string) => {
        console.log('[API] Attempting signup...')
        const response = await api.post<{ user: User; accessToken?: string }>('/auth/signup', { name, email, password })
        if (response.data.accessToken) {
            console.log('[API] Signup successful, saving token')
            setToken(response.data.accessToken)
        }
        return response
    },

    logout: async () => {
        const response = await api.post('/auth/logout')
        clearToken()
        return response
    },

    me: () => api.get<User>('/auth/me'),
}

// Projects API
export const projectsApi = {
    list: () => api.get<Project[]>('/projects'),

    get: (id: string) => api.get<Project>(`/projects/${id}`),

    create: (name: string) => api.post<Project>('/projects', { name }),

    disable: (id: string) => api.post<Project>(`/projects/${id}/disable`),

    enable: (id: string) => api.post<Project>(`/projects/${id}/enable`),
}

// API Keys API
export const apiKeysApi = {
    list: (projectId: string) =>
        api.get<ApiKey[]>(`/projects/${projectId}/api-keys`),

    create: (projectId: string) =>
        api.post<ApiKey>(`/projects/${projectId}/api-keys`),

    rotate: (keyId: string) => api.post<ApiKey>(`/api-keys/${keyId}/rotate`),

    revoke: (keyId: string) => api.delete(`/api-keys/${keyId}`),
}

// Devices API
export const devicesApi = {
    list: (projectId: string) =>
        api.get<Device[]>(`/devices/project/${projectId}`),

    disable: (deviceId: string) => api.post(`/devices/${deviceId}/disable`),
}

// SMS API
export const smsApi = {
    send: (projectId: string, recipient: string, message: string) =>
        api.post<{ commandId: string; status: string }>('/sms/send', {
            projectId,
            recipient,
            message,
        }),

    status: (commandId: string) =>
        api.get<{ status: string; error?: string }>(`/sms/status/${commandId}`),

    usage: () => api.get<SmsUsage>('/sms/usage'),

    logs: (params?: { projectId?: string; page?: number; limit?: number }) =>
        api.get<{ logs: SmsLog[]; total: number }>('/sms/logs', { params }),
}
