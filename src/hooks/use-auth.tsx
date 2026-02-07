import * as React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { authApi, type User } from '@/lib/api'

interface AuthContextType {
    user: User | null
    isLoading: boolean
    isAuthenticated: boolean
    login: (email: string, password: string) => Promise<void>
    signup: (name: string, email: string, password: string) => Promise<void>
    googleAuth: (code: string) => Promise<void>
    githubAuth: (code: string) => Promise<void>
    logout: () => Promise<void>
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const queryClient = useQueryClient()

    // Auth state derived from GET /auth/me (source of truth)
    const {
        data: user,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['auth', 'me'],
        queryFn: async () => {
            const response = await authApi.me()
            return response.data
        },
        retry: false,
        staleTime: 5 * 60 * 1000, // 5 minutes
    })

    const loginMutation = useMutation({
        mutationFn: async ({
            email,
            password,
        }: {
            email: string
            password: string
        }) => {
            const response = await authApi.login(email, password)
            return response.data.user
        },
        onSuccess: (user) => {
            queryClient.setQueryData(['auth', 'me'], user)
        },
    })

    const signupMutation = useMutation({
        mutationFn: async ({
            name,
            email,
            password,
        }: {
            name: string
            email: string
            password: string
        }) => {
            const response = await authApi.signup(name, email, password)
            return response.data.user
        },
        onSuccess: (user) => {
            queryClient.setQueryData(['auth', 'me'], user)
        },
    })

    const googleAuthMutation = useMutation({
        mutationFn: async (code: string) => {
            const response = await authApi.googleAuth({ code })
            return response.data.user
        },
        onSuccess: (user) => {
            queryClient.setQueryData(['auth', 'me'], user)
        },
    })

    const githubAuthMutation = useMutation({
        mutationFn: async (code: string) => {
            const response = await authApi.githubAuth(code)
            return response.data.user
        },
        onSuccess: (user) => {
            queryClient.setQueryData(['auth', 'me'], user)
        },
    })

    const logoutMutation = useMutation({
        mutationFn: async () => {
            await authApi.logout()
        },
        onSuccess: () => {
            queryClient.setQueryData(['auth', 'me'], null)
            queryClient.clear()
        },
    })

    const login = async (email: string, password: string) => {
        await loginMutation.mutateAsync({ email, password })
    }

    const signup = async (name: string, email: string, password: string) => {
        await signupMutation.mutateAsync({ name, email, password })
    }

    const googleAuth = async (code: string) => {
        await googleAuthMutation.mutateAsync(code)
    }

    const githubAuth = async (code: string) => {
        await githubAuthMutation.mutateAsync(code)
    }

    const logout = async () => {
        await logoutMutation.mutateAsync()
    }

    const value: AuthContextType = {
        user: user ?? null,
        isLoading,
        isAuthenticated: !isError && !!user,
        login,
        signup,
        googleAuth,
        githubAuth,
        logout,
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
    const context = React.useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
