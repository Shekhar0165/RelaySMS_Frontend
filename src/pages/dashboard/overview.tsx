import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { useSmsUsage } from '@/hooks/use-sms'
import { useProjects } from '@/hooks/use-projects'
import {
    FolderKanban,
    Smartphone,
    Send,
    Gauge,
    Power,
} from 'lucide-react'

export function OverviewPage() {
    const { data: usage, isLoading: usageLoading } = useSmsUsage()
    const { data: projects, isLoading: projectsLoading } = useProjects()

    const isLoading = usageLoading || projectsLoading

    const stats = [
        {
            title: 'Total Projects',
            value: projects?.length ?? 0,
            icon: FolderKanban,
        },
        {
            title: 'Online Devices',
            value: usage?.onlineDevices ?? 0,
            icon: Smartphone,
        },
        {
            title: 'SMS Sent Today',
            value: usage?.smsSentToday ?? 0,
            icon: Send,
        },
    ]

    const rateLimitPercentage = usage
        ? Math.round((usage.rateLimitUsed / usage.rateLimitMax) * 100)
        : 0

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold">Dashboard</h1>
                <p className="text-muted-foreground">
                    Overview of your SMS Relay usage
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-3">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            {isLoading ? (
                                <Skeleton className="h-8 w-16" />
                            ) : (
                                <div className="text-2xl font-bold">{stat.value}</div>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Rate Limit & Kill Switch */}
            <div className="grid gap-4 md:grid-cols-2">
                {/* Rate Limit Card */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Rate Limit Usage
                        </CardTitle>
                        <Gauge className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {isLoading ? (
                            <>
                                <Skeleton className="h-2 w-full" />
                                <Skeleton className="h-4 w-24" />
                            </>
                        ) : (
                            <>
                                <Progress value={rateLimitPercentage} />
                                <p className="text-sm text-muted-foreground">
                                    {usage?.rateLimitUsed ?? 0} / {usage?.rateLimitMax ?? 0} requests today
                                </p>
                            </>
                        )}
                    </CardContent>
                </Card>

                {/* Kill Switch Status */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Global Kill Switch
                        </CardTitle>
                        <Power className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                            <Skeleton className="h-6 w-20" />
                        ) : (
                            <Badge variant={usage?.killSwitchEnabled ? 'destructive' : 'success'}>
                                {usage?.killSwitchEnabled ? 'Enabled' : 'Disabled'}
                            </Badge>
                        )}
                        <p className="mt-2 text-sm text-muted-foreground">
                            {usage?.killSwitchEnabled
                                ? 'All SMS sending is currently blocked'
                                : 'SMS sending is operational'}
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
