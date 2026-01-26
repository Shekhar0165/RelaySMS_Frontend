import { QueryClient } from '@tanstack/react-query'

/**
 * React Query client configuration
 * Optimized for developer dashboard usage patterns
 */
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            // Stale time of 30 seconds for most data
            staleTime: 30 * 1000,
            // Cache for 5 minutes
            gcTime: 5 * 60 * 1000,
            // Retry once on failure
            retry: 1,
            // Don't refetch on window focus for dev tools (less annoying)
            refetchOnWindowFocus: false,
        },
        mutations: {
            // Retry mutations once
            retry: 1,
        },
    },
})
