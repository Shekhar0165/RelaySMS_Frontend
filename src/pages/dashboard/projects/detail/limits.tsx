import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useProject, useUpdateProject } from '@/hooks/use-projects'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Clock, Gauge, AlertTriangle, Save, Loader2 } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

const PER_MINUTE_OPTIONS = [1, 2, 3, 4, 5, 6]
const DAILY_OPTIONS = [50, 100, 150, 200, 250, 300]

export function LimitsPage() {
    const { id: projectId } = useParams<{ id: string }>()
    const { data: project, isLoading } = useProject(projectId!)
    const updateProject = useUpdateProject()

    // Local state for editing
    const [perMinuteLimit, setPerMinuteLimit] = useState<number>(6)
    const [dailyLimit, setDailyLimit] = useState<number>(300)
    const [hasChanges, setHasChanges] = useState(false)

    // Sync with project data
    useEffect(() => {
        if (project) {
            setPerMinuteLimit(project.perMinuteSmsLimit)
            setDailyLimit(project.dailySmsLimit)
        }
    }, [project])

    // Track changes
    useEffect(() => {
        if (project) {
            const changed =
                perMinuteLimit !== project.perMinuteSmsLimit ||
                dailyLimit !== project.dailySmsLimit
            setHasChanges(changed)
        }
    }, [perMinuteLimit, dailyLimit, project])

    // Mock usage data - in real app, this would come from a separate endpoint
    const usage = {
        perMinuteUsed: 0,
        perDayUsed: 0,
    }

    const perMinutePercentage = project
        ? Math.round((usage.perMinuteUsed / project.perMinuteSmsLimit) * 100)
        : 0

    const perDayPercentage = project
        ? Math.round((usage.perDayUsed / project.dailySmsLimit) * 100)
        : 0

    // Calculate reset time (UTC midnight)
    const now = new Date()
    const utcMidnight = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1))
    const hoursUntilReset = Math.ceil((utcMidnight.getTime() - now.getTime()) / (1000 * 60 * 60))

    const handleSave = async () => {
        if (!projectId) return

        try {
            await updateProject.mutateAsync({
                projectId,
                data: {
                    perMinuteSmsLimit: perMinuteLimit,
                    dailySmsLimit: dailyLimit,
                },
            })
            toast({
                title: 'Limits updated',
                description: 'Rate limits have been saved successfully.',
            })
        } catch (error) {
            toast({
                title: 'Error',
                description: error instanceof Error ? error.message : 'Failed to update limits',
                variant: 'destructive',
            })
        }
    }

    return (
        <div className="space-y-6">
            {/* Carrier Warning */}
            <Alert variant="destructive" className="border-yellow-600/50 bg-yellow-950/20 text-yellow-200">
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
                <AlertDescription className="text-yellow-200">
                    <strong>⚠️ Carrier Blocking Warning:</strong> Indian carriers (Jio, Airtel, Vi) may
                    block your SIM if you send too many SMS. We recommend conservative limits
                    (6/min, 300/day per SIM) to avoid account suspension.
                </AlertDescription>
            </Alert>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                        Rate Limits
                        {hasChanges && (
                            <Button onClick={handleSave} disabled={updateProject.isPending}>
                                {updateProject.isPending ? (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                    <Save className="mr-2 h-4 w-4" />
                                )}
                                Save Changes
                            </Button>
                        )}
                    </CardTitle>
                    <CardDescription>
                        Configure SMS rate limits for this project. Limits apply per SIM card.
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
                                        <span className="font-medium">Per-Minute Limit (per SIM)</span>
                                    </div>
                                    <Select
                                        value={perMinuteLimit.toString()}
                                        onValueChange={(v) => setPerMinuteLimit(parseInt(v))}
                                    >
                                        <SelectTrigger className="w-24">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {PER_MINUTE_OPTIONS.map((opt) => (
                                                <SelectItem key={opt} value={opt.toString()}>
                                                    {opt}/min
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <Progress value={perMinutePercentage} />
                                <p className="text-sm text-muted-foreground">
                                    Current: {usage.perMinuteUsed} / {project?.perMinuteSmsLimit} • Resets every minute
                                </p>
                            </div>

                            {/* Per-Day Limit */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Gauge className="h-4 w-4 text-muted-foreground" />
                                        <span className="font-medium">Per-Day Limit (per SIM)</span>
                                    </div>
                                    <Select
                                        value={dailyLimit.toString()}
                                        onValueChange={(v) => setDailyLimit(parseInt(v))}
                                    >
                                        <SelectTrigger className="w-24">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {DAILY_OPTIONS.map((opt) => (
                                                <SelectItem key={opt} value={opt.toString()}>
                                                    {opt}/day
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <Progress value={perDayPercentage} />
                                <p className="text-sm text-muted-foreground">
                                    Current: {usage.perDayUsed} / {project?.dailySmsLimit} • Resets at midnight UTC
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

                            {/* Info about dual-SIM */}
                            <div className="rounded-md bg-muted/50 p-4 text-sm text-muted-foreground">
                                <strong>💡 Dual-SIM Support:</strong> Limits apply per SIM card. If your device
                                has 2 SIMs, capacity doubles (12 SMS/min with 6/min per SIM). Messages are
                                automatically distributed with smart delays to prevent carrier blocking.
                            </div>
                        </>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
