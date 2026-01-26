import { useState } from 'react'
import { useProjects } from '@/hooks/use-projects'
import { useSendSms, useSmsStatus } from '@/hooks/use-sms'
import { useToast } from '@/hooks/use-toast'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Send, Loader2, AlertTriangle, Check, Clock, X } from 'lucide-react'

export function SendSmsPage() {
    const { data: projects, isLoading: projectsLoading } = useProjects()
    const sendSms = useSendSms()
    const { toast } = useToast()

    const [projectId, setProjectId] = useState('')
    const [recipient, setRecipient] = useState('')
    const [message, setMessage] = useState('')
    const [commandId, setCommandId] = useState<string | null>(null)

    // Status polling
    const { data: status } = useSmsStatus(commandId || '')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!projectId || !recipient || !message) {
            toast({
                title: 'Error',
                description: 'All fields are required',
                variant: 'destructive',
            })
            return
        }

        try {
            const result = await sendSms.mutateAsync({ projectId, recipient, message })
            setCommandId(result.commandId)
            toast({
                title: 'SMS queued',
                description: `Command ID: ${result.commandId}`,
            })
        } catch (error) {
            toast({
                title: 'Error',
                description: error instanceof Error ? error.message : 'Failed to send SMS',
                variant: 'destructive',
            })
        }
    }

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'pending':
                return (
                    <Badge variant="secondary">
                        <Clock className="mr-1 h-3 w-3" />
                        Pending
                    </Badge>
                )
            case 'sent':
                return (
                    <Badge variant="secondary">
                        <Send className="mr-1 h-3 w-3" />
                        Sent
                    </Badge>
                )
            case 'delivered':
                return (
                    <Badge variant="success">
                        <Check className="mr-1 h-3 w-3" />
                        Delivered
                    </Badge>
                )
            case 'failed':
                return (
                    <Badge variant="destructive">
                        <X className="mr-1 h-3 w-3" />
                        Failed
                    </Badge>
                )
            default:
                return <Badge variant="outline">{status}</Badge>
        }
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold">Send Test SMS</h1>
                <p className="text-muted-foreground">
                    Send a test SMS message through your connected devices
                </p>
            </div>

            {/* Warning Banner */}
            <div className="flex items-start gap-2 rounded-md border border-warning/50 bg-warning/10 p-4">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-warning-foreground" />
                <div>
                    <p className="font-medium text-warning-foreground">
                        Development Testing Only
                    </p>
                    <p className="text-sm text-muted-foreground">
                        This feature is for testing during development. Do not use for
                        production messaging or spam.
                    </p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Send Form */}
                <Card>
                    <CardHeader>
                        <CardTitle>Message Details</CardTitle>
                        <CardDescription>
                            Enter the recipient and message content
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="project">Project</Label>
                                <Select
                                    value={projectId}
                                    onValueChange={setProjectId}
                                    disabled={projectsLoading}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a project" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {projects?.map((project) => (
                                            <SelectItem key={project.id} value={project.id}>
                                                {project.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="recipient">Phone Number</Label>
                                <Input
                                    id="recipient"
                                    type="tel"
                                    placeholder="+1234567890"
                                    value={recipient}
                                    onChange={(e) => setRecipient(e.target.value)}
                                    disabled={sendSms.isPending}
                                />
                                <p className="text-xs text-muted-foreground">
                                    Include country code (e.g., +1 for US)
                                </p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="message">Message</Label>
                                <Textarea
                                    id="message"
                                    placeholder="Enter your test message..."
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    disabled={sendSms.isPending}
                                    rows={4}
                                />
                                <p className="text-xs text-muted-foreground">
                                    {message.length} / 160 characters
                                </p>
                            </div>

                            <Button
                                type="submit"
                                className="w-full"
                                disabled={sendSms.isPending || !projectId}
                            >
                                {sendSms.isPending ? (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                    <Send className="mr-2 h-4 w-4" />
                                )}
                                Send SMS
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Status Display */}
                <Card>
                    <CardHeader>
                        <CardTitle>Message Status</CardTitle>
                        <CardDescription>
                            Track the delivery status of your message
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {commandId ? (
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Command ID</Label>
                                    <code className="block rounded bg-muted p-2 text-sm font-mono">
                                        {commandId}
                                    </code>
                                </div>

                                <div className="space-y-2">
                                    <Label>Status</Label>
                                    <div className="flex items-center gap-2">
                                        {status ? getStatusBadge(status.status) : <Badge variant="secondary">Loading...</Badge>}
                                    </div>
                                </div>

                                {status?.error && (
                                    <div className="space-y-2">
                                        <Label>Error</Label>
                                        <p className="text-sm text-destructive">{status.error}</p>
                                    </div>
                                )}

                                <Button
                                    variant="outline"
                                    className="w-full"
                                    onClick={() => {
                                        setCommandId(null)
                                        setRecipient('')
                                        setMessage('')
                                    }}
                                >
                                    Send Another
                                </Button>
                            </div>
                        ) : (
                            <div className="py-8 text-center text-muted-foreground">
                                <Send className="mx-auto h-12 w-12 opacity-50" />
                                <p className="mt-4">No message sent yet</p>
                                <p className="text-sm">
                                    Fill out the form and click Send to test
                                </p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
