import { useQuery, useMutation } from '@tanstack/react-query'
import { smsApi } from '@/lib/api'

/**
 * Hook for sending SMS
 */
export function useSendSms() {
    return useMutation({
        mutationFn: async ({
            projectId,
            recipient,
            message,
        }: {
            projectId: string
            recipient: string
            message: string
        }) => {
            const response = await smsApi.send(projectId, recipient, message)
            return response.data
        },
    })
}

/**
 * Hook for fetching SMS status
 */
export function useSmsStatus(commandId: string) {
    return useQuery({
        queryKey: ['sms', 'status', commandId],
        queryFn: async () => {
            const response = await smsApi.status(commandId)
            return response.data
        },
        enabled: !!commandId,
        refetchInterval: (query) => {
            // Stop refetching when status is final
            const status = query.state.data?.status
            if (status === 'delivered' || status === 'failed') {
                return false
            }
            return 2000 // Poll every 2 seconds
        },
    })
}

/**
 * Hook for fetching SMS usage stats
 */
export function useSmsUsage() {
    return useQuery({
        queryKey: ['sms', 'usage'],
        queryFn: async () => {
            const response = await smsApi.usage()
            return response.data
        },
    })
}

/**
 * Hook for fetching SMS logs
 */
export function useSmsLogs(params?: {
    projectId?: string
    page?: number
    limit?: number
}) {
    return useQuery({
        queryKey: ['sms', 'logs', params],
        queryFn: async () => {
            const response = await smsApi.logs(params)
            return response.data
        },
    })
}
