import * as React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { authApi, type User } from '@/lib/api'
import { useToast } from './use-toast'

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
    const [searchParams, setSearchParams] = useSearchParams()
    const navigate = useNavigate()
    const { toast } = useToast()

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

    // Global OAuth Callback Handler
    React.useEffect(() => {
        const code = searchParams.get('code')
        const state = searchParams.get('state')

        if (code) {
            handleOAuthCallback(code, state)
        }
    }, [searchParams])

    const handleOAuthCallback = async (code: string, _state: string | null) => {
        const provider = sessionStorage.getItem('oauth_provider')

        console.log(`[Auth] Handling OAuth callback for provider: ${provider}`)

        try {
            if (provider === 'google') {
                await googleAuthMutation.mutateAsync(code)
                toast({ title: 'Welcome!', description: 'Successfully logged in with Google' })
            } else if (provider === 'github') {
                // Optional: verify state if you want
                await githubAuthMutation.mutateAsync(code)
                toast({ title: 'Welcome!', description: 'Successfully logged in with GitHub' })
            } else {
                // Fallback: try GitHub if provider is unknown
                await githubAuthMutation.mutateAsync(code)
            }

            // Cleanup
            sessionStorage.removeItem('oauth_provider')
            sessionStorage.removeItem('github_oauth_state')

            // Clear search params
            const newParams = new URLSearchParams(searchParams)
            newParams.delete('code')
            newParams.delete('state')
            setSearchParams(newParams, { replace: true })

            // Redirect to dashboard
            navigate('/dashboard', { replace: true })
        } catch (error) {
            console.error('[Auth] OAuth callback failed:', error)
            toast({
                title: 'Authentication failed',
                description: error instanceof Error ? error.message : 'Please try again',
                variant: 'destructive',
            })
            // Clear params anyway to stop retry loops
            const newParams = new URLSearchParams(searchParams)
            newParams.delete('code')
            newParams.delete('state')
            setSearchParams(newParams, { replace: true })
        }
    }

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
