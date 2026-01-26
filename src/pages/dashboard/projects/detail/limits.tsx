import { useParams } from 'react-router-dom'
import { useProject } from '@/hooks/use-projects'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { Clock, Gauge } from 'lucide-react'

export function LimitsPage() {
    const { id: projectId } = useParams<{ id: string }>()
    const { data: project, isLoading } = useProject(projectId!)

    // Mock usage data - in real app, this would come from a separate endpoint
    const usage = {
        perMinuteUsed: 3,
        perDayUsed: 42,
    }

    const perMinutePercentage = project
        ? Math.round((usage.perMinuteUsed / project.rateLimitPerMinute) * 100)
        : 0

    const perDayPercentage = project
        ? Math.round((usage.perDayUsed / project.rateLimitPerDay) * 100)
        : 0

    // Calculate reset time (UTC midnight)
    const now = new Date()
    const utcMidnight = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1))
    const hoursUntilReset = Math.ceil((utcMidnight.getTime() - now.getTime()) / (1000 * 60 * 60))

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Rate Limits</CardTitle>
                    <CardDescription>
                        Current rate limit configuration for this project (read-only)
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {isLoading ? (
                        <div className="space-y-6">
                            <Skeleton className="h-20 w-full" />
                            <Skeleton className="h-20 w-full" />
                        </div>
                    ) : (
                        <>
                            {/* Per-Minute Limit */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Gauge className="h-4 w-4 text-muted-foreground" />
                                        <span className="font-medium">Per-Minute Limit</span>
                                    </div>
                                    <span className="text-sm text-muted-foreground">
                                        {usage.perMinuteUsed} / {project?.rateLimitPerMinute} requests
                                    </span>
                                </div>
                                <Progress value={perMinutePercentage} />
                                <p className="text-sm text-muted-foreground">
                                    Resets every minute on the minute
                                </p>
                            </div>

                            {/* Per-Day Limit */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Gauge className="h-4 w-4 text-muted-foreground" />
                                        <span className="font-medium">Per-Day Limit</span>
                                    </div>
                                    <span className="text-sm text-muted-foreground">
                                        {usage.perDayUsed} / {project?.rateLimitPerDay} requests
                                    </span>
                                </div>
                                <Progress value={perDayPercentage} />
                                <p className="text-sm text-muted-foreground">
                                    Resets daily at midnight UTC
                                </p>
                            </div>

                            {/* Reset Time */}
                            <div className="rounded-md border p-4">
                                <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-muted-foreground" />
                                    <span className="font-medium">Daily Reset</span>
                                </div>
                                <p className="mt-2 text-sm text-muted-foreground">
                                    Daily limits reset at midnight UTC (~{hoursUntilReset} hours from now)
                                </p>
                            </div>

                            {/* Note about changing limits */}
                            <div className="rounded-md bg-muted/50 p-4 text-sm text-muted-foreground">
                                Rate limits are configured at the account level and cannot be
                                changed per-project. Contact support if you need higher limits.
                            </div>
                        </>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
