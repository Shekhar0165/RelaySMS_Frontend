import { useParams, useNavigate } from 'react-router-dom'
import { useProject, useDisableProject, useEnableProject } from '@/hooks/use-projects'
import { useToast } from '@/hooks/use-toast'
import { Button } from '@/components/ui/button'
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
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { AlertTriangle, Power, Loader2 } from 'lucide-react'

export function DangerPage() {
    const { id: projectId } = useParams<{ id: string }>()
    const { data: project, isLoading } = useProject(projectId!)
    const disableProject = useDisableProject()
    const enableProject = useEnableProject()
    const { toast } = useToast()
    const navigate = useNavigate()

    const handleDisableProject = async () => {
        try {
            await disableProject.mutateAsync(projectId!)
            toast({
                title: 'Project disabled',
                description: 'All SMS operations have been stopped',
                variant: 'destructive',
            })
        } catch (error) {
            toast({
                title: 'Error',
                description: error instanceof Error ? error.message : 'Failed to disable project',
                variant: 'destructive',
            })
        }
    }

    const handleEnableProject = async () => {
        try {
            await enableProject.mutateAsync(projectId!)
            toast({
                title: 'Project enabled',
                description: 'SMS operations have been resumed',
            })
        } catch (error) {
            toast({
                title: 'Error',
                description: error instanceof Error ? error.message : 'Failed to enable project',
                variant: 'destructive',
            })
        }
    }

    if (isLoading) {
        return (
            <div className="space-y-6">
                <Skeleton className="h-48 w-full" />
            </div>
        )
    }

    const isDisabled = project?.status === 'disabled'

    return (
        <div className="space-y-6">
            <Card className="border-destructive/50">
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-destructive" />
                        <CardTitle className="text-destructive">Danger Zone</CardTitle>
                    </div>
                    <CardDescription>
                        These actions can significantly impact your project's operations
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Kill Switch Status */}
                    <div className="rounded-md border border-destructive/20 bg-destructive/5 p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Project Kill Switch</p>
                                <p className="text-sm text-muted-foreground">
                                    {isDisabled
                                        ? 'All SMS operations are currently blocked'
                                        : 'Project is active and can send SMS'}
                                </p>
                            </div>
                            <Badge variant={isDisabled ? 'destructive' : 'success'}>
                                {isDisabled ? 'Disabled' : 'Active'}
                            </Badge>
                        </div>
                    </div>

                    {/* Toggle Button */}
                    {isDisabled ? (
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button
                                    variant="outline"
                                    className="w-full"
                                    disabled={enableProject.isPending}
                                >
                                    {enableProject.isPending ? (
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    ) : (
                                        <Power className="mr-2 h-4 w-4" />
                                    )}
                                    Enable Project
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Enable Project</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This will resume all SMS operations for this project.
                                        Connected devices will be able to send messages again.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={handleEnableProject}>
                                        Enable Project
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    ) : (
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button
                                    variant="destructive"
                                    className="w-full"
                                    disabled={disableProject.isPending}
                                >
                                    {disableProject.isPending ? (
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    ) : (
                                        <Power className="mr-2 h-4 w-4" />
                                    )}
                                    Disable Project
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Disable Project</AlertDialogTitle>
                                    <AlertDialogDescription className="space-y-2">
                                        <p>
                                            This will immediately stop all SMS operations for this
                                            project.
                                        </p>
                                        <div className="rounded-md bg-destructive/10 p-3 text-sm">
                                            <p className="font-medium text-destructive">Warning:</p>
                                            <ul className="mt-1 list-disc pl-4 text-muted-foreground">
                                                <li>All pending SMS will be cancelled</li>
                                                <li>Connected devices will stop sending</li>
                                                <li>API requests will return errors</li>
                                            </ul>
                                        </div>
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction
                                        onClick={handleDisableProject}
                                        className="bg-destructive text-white hover:bg-destructive/90"
                                    >
                                        Yes, Disable Project
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    )}

                    {/* Warning */}
                    <div className="flex items-start gap-2 rounded-md bg-warning/10 p-3 text-sm">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning-foreground" />
                        <p className="text-muted-foreground">
                            Disabling the project is an emergency action. Use this if you suspect
                            abuse or need to immediately stop all SMS activity.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
