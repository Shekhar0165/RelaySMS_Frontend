import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { devicesApi } from '@/lib/api'

/**
 * Hook for fetching devices for a project
 */
export function useDevices(projectId: string) {
    return useQuery({
        queryKey: ['projects', projectId, 'devices'],
        queryFn: async () => {
            const response = await devicesApi.list(projectId)
            return response.data
        },
        enabled: !!projectId,
        // Devices should refresh more frequently to show online status
        refetchInterval: 30 * 1000, // 30 seconds
    })
}

/**
 * Hook for disabling a device
 */
export function useDisableDevice() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({
            deviceId,
            projectId,
        }: {
            deviceId: string
            projectId: string
        }) => {
            await devicesApi.disable(deviceId)
        },
        onSuccess: (_data, { projectId }) => {
            queryClient.invalidateQueries({
                queryKey: ['projects', projectId, 'devices'],
            })
        },
    })
}
