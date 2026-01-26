import { useSmsLogs } from '@/hooks/use-sms'
import { maskPhoneNumber, formatDate } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Check, Clock, Send, X, AlertCircle } from 'lucide-react'

export function SmsLogsPage() {
    const { data, isLoading } = useSmsLogs({ limit: 50 })
    const logs = data?.logs ?? []

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'pending':
                return <Clock className="h-3 w-3" />
            case 'sent':
                return <Send className="h-3 w-3" />
            case 'delivered':
                return <Check className="h-3 w-3" />
            case 'failed':
                return <X className="h-3 w-3" />
            default:
                return null
        }
    }

    const getStatusVariant = (status: string) => {
        switch (status) {
            case 'delivered':
                return 'success' as const
            case 'failed':
                return 'destructive' as const
            default:
                return 'secondary' as const
        }
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold">SMS Logs</h1>
                <p className="text-muted-foreground">
                    View the history of all SMS messages sent
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Messages</CardTitle>
                    <CardDescription>
                        Last 50 SMS messages across all projects
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="space-y-3">
                            {[...Array(5)].map((_, i) => (
                                <Skeleton key={i} className="h-12 w-full" />
                            ))}
                        </div>
                    ) : logs.length === 0 ? (
                        <div className="py-8 text-center text-muted-foreground">
                            No SMS messages have been sent yet
                        </div>
                    ) : (
                        <div className="relative overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Time</TableHead>
                                        <TableHead>Project</TableHead>
                                        <TableHead>Recipient</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Device</TableHead>
                                        <TableHead>Error</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {logs.map((log) => (
                                        <TableRow key={log.id}>
                                            <TableCell className="whitespace-nowrap text-muted-foreground">
                                                {formatDate(log.createdAt)}
                                            </TableCell>
                                            <TableCell className="font-medium">
                                                {log.projectName}
                                            </TableCell>
                                            <TableCell>
                                                <code className="rounded bg-muted px-2 py-1 text-sm font-mono">
                                                    {maskPhoneNumber(log.recipient)}
                                                </code>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant={getStatusVariant(log.status)}>
                                                    {getStatusIcon(log.status)}
                                                    <span className="ml-1">{log.status}</span>
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-muted-foreground">
                                                {log.deviceName || '-'}
                                            </TableCell>
                                            <TableCell>
                                                {log.error ? (
                                                    <div className="flex items-center gap-1 text-sm text-destructive">
                                                        <AlertCircle className="h-3 w-3" />
                                                        <span className="max-w-[200px] truncate">
                                                            {log.error}
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <span className="text-muted-foreground">-</span>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Note about message content */}
            <div className="rounded-md bg-muted/50 p-4 text-sm text-muted-foreground">
                <p>
                    <strong>Privacy Note:</strong> Message content is never displayed in
                    logs for security reasons. Only metadata (recipient, status, timestamp)
                    is shown.
                </p>
            </div>
        </div>
    )
}
