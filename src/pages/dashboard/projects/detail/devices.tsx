import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useDevices, useDisableDevice } from '@/hooks/use-devices'
import { useToast } from '@/hooks/use-toast'
import { copyToClipboard, formatRelativeTime } from '@/lib/utils'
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
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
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
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import { Power, Copy, Check, Smartphone, Info } from 'lucide-react'

export function DevicesPage() {
    const { id: projectId } = useParams<{ id: string }>()
    const { data: devices, isLoading } = useDevices(projectId!)
    const disableDevice = useDisableDevice()
    const { toast } = useToast()
    const [copiedId, setCopiedId] = useState<string | null>(null)

    const handleDisableDevice = async (deviceId: string) => {
        try {
            await disableDevice.mutateAsync({ deviceId, projectId: projectId! })
            toast({
                title: 'Device disabled',
                description: 'The device will no longer send SMS',
            })
        } catch (error) {
            toast({
                title: 'Error',
                description: error instanceof Error ? error.message : 'Failed to disable device',
                variant: 'destructive',
            })
        }
    }

    const handleCopyInstructions = async () => {
        const instructions = `# SMS Relay Android Setup

1. Download the SMS Relay Android app
2. Open the app and enter your project ID:
   ${projectId}
3. Grant SMS permissions when prompted
4. Keep the app running in the background`

        const success = await copyToClipboard(instructions)
        if (success) {
            setCopiedId('instructions')
            setTimeout(() => setCopiedId(null), 2000)
            toast({
                title: 'Copied',
                description: 'Setup instructions copied to clipboard',
            })
        }
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Connected Devices</CardTitle>
                        <CardDescription>
                            Android devices connected to this project
                        </CardDescription>
                    </div>
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline">
                                <Info className="mr-2 h-4 w-4" />
                                Setup Instructions
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                            <DialogHeader>
                                <DialogTitle>Connect an Android Device</DialogTitle>
                                <DialogDescription>
                                    Follow these steps to connect your Android device
                                </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <p className="text-sm font-medium">1. Download the app</p>
                                    <p className="text-sm text-muted-foreground">
                                        Download the SMS Relay Android app from the releases page
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-sm font-medium">2. Enter Project ID</p>
                                    <div className="flex items-center gap-2">
                                        <code className="flex-1 rounded bg-muted px-3 py-2 text-sm font-mono">
                                            {projectId}
                                        </code>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            onClick={() => {
                                                copyToClipboard(projectId!)
                                                setCopiedId('projectId')
                                                setTimeout(() => setCopiedId(null), 2000)
                                            }}
                                        >
                                            {copiedId === 'projectId' ? (
                                                <Check className="h-4 w-4" />
                                            ) : (
                                                <Copy className="h-4 w-4" />
                                            )}
                                        </Button>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-sm font-medium">3. Grant permissions</p>
                                    <p className="text-sm text-muted-foreground">
                                        Allow SMS permissions when prompted by the app
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-sm font-medium">4. Keep app running</p>
                                    <p className="text-sm text-muted-foreground">
                                        Keep the app running in the background to receive SMS commands
                                    </p>
                                </div>
                            </div>
                            <Button onClick={handleCopyInstructions} className="w-full">
                                {copiedId === 'instructions' ? (
                                    <Check className="mr-2 h-4 w-4" />
                                ) : (
                                    <Copy className="mr-2 h-4 w-4" />
                                )}
                                Copy All Instructions
                            </Button>
                        </DialogContent>
                    </Dialog>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="space-y-3">
                            {[...Array(2)].map((_, i) => (
                                <Skeleton key={i} className="h-12 w-full" />
                            ))}
                        </div>
                    ) : devices?.length === 0 ? (
                        <div className="py-8 text-center">
                            <Smartphone className="mx-auto h-12 w-12 text-muted-foreground/50" />
                            <p className="mt-4 text-muted-foreground">
                                No devices connected yet
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Use the setup instructions to connect your Android device
                            </p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Device</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Last Heartbeat</TableHead>
                                    <TableHead>SMS Today</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {devices?.map((device) => (
                                    <TableRow key={device.id}>
                                        <TableCell className="font-medium">{device.name}</TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={device.status === 'online' ? 'success' : 'secondary'}
                                            >
                                                {device.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">
                                            {formatRelativeTime(device.lastHeartbeat)}
                                        </TableCell>
                                        <TableCell>{device.smsSentToday}</TableCell>
                                        <TableCell className="text-right">
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="text-destructive"
                                                    >
                                                        <Power className="mr-1 h-3 w-3" />
                                                        Disable
                                                    </Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>Disable Device</AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            This will prevent the device from sending any more SMS
                                                            messages. You will need to re-register the device to
                                                            enable it again.
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                        <AlertDialogAction
                                                            onClick={() => handleDisableDevice(device.id)}
                                                            className="bg-destructive text-white hover:bg-destructive/90"
                                                        >
                                                            Disable Device
                                                        </AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
