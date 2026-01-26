import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useApiKeys, useCreateApiKey, useRotateApiKey, useRevokeApiKey } from '@/hooks/use-projects'
import { useToast } from '@/hooks/use-toast'
import { copyToClipboard, formatDate } from '@/lib/utils'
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
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Plus, Copy, RefreshCw, Trash2, Loader2, AlertTriangle, Check } from 'lucide-react'

export function ApiKeysPage() {
    const { id: projectId } = useParams<{ id: string }>()
    const { data: apiKeys, isLoading } = useApiKeys(projectId!)
    const createApiKey = useCreateApiKey()
    const rotateApiKey = useRotateApiKey()
    const revokeApiKey = useRevokeApiKey()
    const { toast } = useToast()

    const [newKey, setNewKey] = useState<string | null>(null)
    const [newKeyDialogOpen, setNewKeyDialogOpen] = useState(false)
    const [copiedId, setCopiedId] = useState<string | null>(null)

    const handleCreateKey = async () => {
        try {
            const result = await createApiKey.mutateAsync(projectId!)
            if (result.key) {
                setNewKey(result.key)
                setNewKeyDialogOpen(true)
            }
            toast({
                title: 'API key created',
                description: 'Copy it now - it will not be shown again',
            })
        } catch (error) {
            toast({
                title: 'Error',
                description: error instanceof Error ? error.message : 'Failed to create API key',
                variant: 'destructive',
            })
        }
    }

    const handleRotateKey = async (keyId: string) => {
        try {
            const result = await rotateApiKey.mutateAsync({ keyId, projectId: projectId! })
            if (result.key) {
                setNewKey(result.key)
                setNewKeyDialogOpen(true)
            }
            toast({
                title: 'API key rotated',
                description: 'The old key will remain valid for 15 minutes',
            })
        } catch (error) {
            toast({
                title: 'Error',
                description: error instanceof Error ? error.message : 'Failed to rotate API key',
                variant: 'destructive',
            })
        }
    }

    const handleRevokeKey = async (keyId: string) => {
        try {
            await revokeApiKey.mutateAsync({ keyId, projectId: projectId! })
            toast({
                title: 'API key revoked',
                description: 'The key can no longer be used',
            })
        } catch (error) {
            toast({
                title: 'Error',
                description: error instanceof Error ? error.message : 'Failed to revoke API key',
                variant: 'destructive',
            })
        }
    }

    const handleCopyKey = async (key: string, id: string) => {
        const success = await copyToClipboard(key)
        if (success) {
            setCopiedId(id)
            setTimeout(() => setCopiedId(null), 2000)
            toast({
                title: 'Copied',
                description: 'API key copied to clipboard',
            })
        }
    }

    return (
        <div className="space-y-6">
            {/* New Key Dialog - Shows plaintext key once */}
            <Dialog open={newKeyDialogOpen} onOpenChange={setNewKeyDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Your new API key</DialogTitle>
                        <DialogDescription>
                            Copy this key now. It will not be shown again.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                        <div className="flex items-center gap-2">
                            <code className="flex-1 rounded bg-muted p-3 text-sm font-mono break-all">
                                {newKey}
                            </code>
                            <Button
                                variant="outline"
                                size="icon"
                                onClick={() => newKey && handleCopyKey(newKey, 'new')}
                            >
                                {copiedId === 'new' ? (
                                    <Check className="h-4 w-4" />
                                ) : (
                                    <Copy className="h-4 w-4" />
                                )}
                            </Button>
                        </div>
                        <div className="mt-4 flex items-start gap-2 rounded-md bg-warning/10 p-3 text-sm text-warning-foreground">
                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                            <p>Store this key securely. You will not be able to see it again.</p>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button onClick={() => setNewKeyDialogOpen(false)}>Done</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>API Keys</CardTitle>
                        <CardDescription>
                            Manage API keys for authenticating requests
                        </CardDescription>
                    </div>
                    <Button onClick={handleCreateKey} disabled={createApiKey.isPending}>
                        {createApiKey.isPending ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Plus className="mr-2 h-4 w-4" />
                        )}
                        Generate Key
                    </Button>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="space-y-3">
                            {[...Array(2)].map((_, i) => (
                                <Skeleton key={i} className="h-12 w-full" />
                            ))}
                        </div>
                    ) : apiKeys?.length === 0 ? (
                        <div className="py-8 text-center text-muted-foreground">
                            No API keys yet. Generate your first key to get started.
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Key</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Created</TableHead>
                                    <TableHead>Last Used</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {apiKeys?.map((key: any) => (
                                    <TableRow key={key.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <code className="rounded bg-muted px-2 py-1 text-sm font-mono cursor-help" title="Only prefix is stored for security">
                                                    {key.keyPrefix
                                                        ? (copiedId === key.id
                                                            ? `${key.keyPrefix}${'•'.repeat(24)}`
                                                            : `${key.keyPrefix.substring(0, 7)}...${'•'.repeat(24)}`)
                                                        : '••••••••••••'}
                                                </code>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8"
                                                    onClick={() => handleCopyKey(key.keyPrefix || '', key.id)}
                                                >
                                                    {copiedId === key.id ? (
                                                        <Check className="h-3 w-3 text-success" />
                                                    ) : (
                                                        <Copy className="h-3 w-3" />
                                                    )}
                                                </Button>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={key.isActive ? 'success' : 'secondary'}
                                            >
                                                {key.isActive ? 'active' : 'revoked'}
                                            </Badge>
                                            {key.graceExpiresAt && new Date(key.graceExpiresAt) > new Date() && (
                                                <Badge variant="warning" className="ml-2">
                                                    grace period
                                                </Badge>
                                            )}
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">
                                            {formatDate(key.createdAt)}
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">
                                            {key.lastUsedAt ? formatDate(key.lastUsedAt) : 'N/A'}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            disabled={!key.isActive}
                                                        >
                                                            <RefreshCw className="mr-1 h-3 w-3" />
                                                            Rotate
                                                        </Button>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>Rotate API Key</AlertDialogTitle>
                                                            <AlertDialogDescription>
                                                                This will create a new key and invalidate the old one
                                                                after a 15-minute grace period. Update your applications
                                                                with the new key during this time.
                                                            </AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                            <AlertDialogAction
                                                                onClick={() => handleRotateKey(key.id)}
                                                            >
                                                                Rotate Key
                                                            </AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>

                                                <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="text-destructive"
                                                            disabled={!key.isActive}
                                                        >
                                                            <Trash2 className="mr-1 h-3 w-3" />
                                                            Revoke
                                                        </Button>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>Revoke API Key</AlertDialogTitle>
                                                            <AlertDialogDescription>
                                                                This action cannot be undone. The key will immediately
                                                                stop working for all requests.
                                                            </AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                            <AlertDialogAction
                                                                onClick={() => handleRevokeKey(key.id)}
                                                                className="bg-destructive text-white hover:bg-destructive/90"
                                                            >
                                                                Revoke Key
                                                            </AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>
                                            </div>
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
