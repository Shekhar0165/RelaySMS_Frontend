import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { projectsApi, apiKeysApi, type Project, type ApiKey } from '@/lib/api'

/**
 * Hook for fetching all projects
 */
export function useProjects() {
    return useQuery({
        queryKey: ['projects'],
        queryFn: async () => {
            const response = await projectsApi.list()
            return response.data
        },
    })
}

/**
 * Hook for fetching a single project
 */
export function useProject(projectId: string) {
    return useQuery({
        queryKey: ['projects', projectId],
        queryFn: async () => {
            const response = await projectsApi.get(projectId)
            return response.data
        },
        enabled: !!projectId,
    })
}

/**
 * Hook for creating a project
 */
export function useCreateProject() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (data: { name: string; perMinuteSmsLimit?: number; dailySmsLimit?: number }) => {
            const response = await projectsApi.create(data)
            return response.data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projects'] })
        },
    })
}

/**
 * Hook for updating a project (including rate limits)
 */
export function useUpdateProject() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({
            projectId,
            data,
        }: {
            projectId: string
            data: { name?: string; perMinuteSmsLimit?: number; dailySmsLimit?: number }
        }) => {
            const response = await projectsApi.update(projectId, data)
            return response.data
        },
        onSuccess: (_data, { projectId }) => {
            queryClient.invalidateQueries({ queryKey: ['projects'] })
            queryClient.invalidateQueries({ queryKey: ['projects', projectId] })
        },
    })
}

/**
 * Hook for disabling a project (kill switch)
 */
export function useDisableProject() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (projectId: string) => {
            const response = await projectsApi.disable(projectId)
            return response.data
        },
        onSuccess: (_data, projectId) => {
            queryClient.invalidateQueries({ queryKey: ['projects'] })
            queryClient.invalidateQueries({ queryKey: ['projects', projectId] })
        },
    })
}

/**
 * Hook for enabling a project
 */
export function useEnableProject() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (projectId: string) => {
            const response = await projectsApi.enable(projectId)
            return response.data
        },
        onSuccess: (_data, projectId) => {
            queryClient.invalidateQueries({ queryKey: ['projects'] })
            queryClient.invalidateQueries({ queryKey: ['projects', projectId] })
        },
    })
}

/**
 * Hook for fetching API keys for a project
 */
export function useApiKeys(projectId: string) {
    return useQuery({
        queryKey: ['projects', projectId, 'api-keys'],
        queryFn: async () => {
            const response = await apiKeysApi.list(projectId)
            return response.data
        },
        enabled: !!projectId,
    })
}

/**
 * Hook for creating an API key
 */
export function useCreateApiKey() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (projectId: string) => {
            const response = await apiKeysApi.create(projectId)
            return response.data
        },
        onSuccess: (_data, projectId) => {
            queryClient.invalidateQueries({
                queryKey: ['projects', projectId, 'api-keys'],
            })
        },
    })
}

/**
 * Hook for rotating an API key
 */
export function useRotateApiKey() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({
            keyId,
            projectId,
        }: {
            keyId: string
            projectId: string
        }) => {
            const response = await apiKeysApi.rotate(keyId)
            return response.data
        },
        onSuccess: (_data, { projectId }) => {
            queryClient.invalidateQueries({
                queryKey: ['projects', projectId, 'api-keys'],
            })
        },
    })
}

/**
 * Hook for revoking an API key
 */
export function useRevokeApiKey() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({
            keyId,
            projectId,
        }: {
            keyId: string
            projectId: string
        }) => {
            await apiKeysApi.revoke(keyId)
        },
        onSuccess: (_data, { projectId }) => {
            queryClient.invalidateQueries({
                queryKey: ['projects', projectId, 'api-keys'],
            })
        },
    })
}
