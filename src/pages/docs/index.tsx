import { useState } from 'react'
import { copyToClipboard } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Copy, Check, AlertTriangle, BookOpen, Zap, Key, Send, Gauge, Smartphone } from 'lucide-react'
import { cn } from '@/lib/utils'

const sections = [
    { id: 'overview', name: 'Overview', icon: BookOpen },
    { id: 'quickstart', name: 'Quick Start', icon: Zap },
    { id: 'authentication', name: 'Authentication', icon: Key },
    { id: 'send-sms', name: 'Send SMS API', icon: Send },
    { id: 'rate-limits', name: 'Rate Limits', icon: Gauge },
    { id: 'android-agent', name: 'Android Agent', icon: Smartphone },
]

function CodeBlock({ code, language = 'bash' }: { code: string; language?: string }) {
    const [copied, setCopied] = useState(false)

    const handleCopy = async () => {
        const success = await copyToClipboard(code)
        if (success) {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    return (
        <div className="relative group">
            <pre className="code-block overflow-x-auto p-4 text-sm">
                <code>{code}</code>
            </pre>
            <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-2 h-8 w-8 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity hover:text-foreground"
                onClick={handleCopy}
            >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </Button>
        </div>
    )
}

export function DocsPage() {
    const [activeSection, setActiveSection] = useState('overview')

    return (
        <div className="min-h-screen">
            <div className="mx-auto max-w-6xl px-6 py-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-3">
                        <h1 className="text-3xl font-bold">Documentation</h1>
                        <Badge variant="outline">v1.0</Badge>
                    </div>
                    <p className="mt-2 text-muted-foreground">
                        Complete guide to using SMS Relay Dev Tool
                    </p>
                </div>

                {/* Warning Banner */}
                <div className="mb-8 flex items-start gap-3 rounded-xl border border-warning/30 bg-warning/10 p-5">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-warning-foreground" />
                    <div>
                        <p className="font-semibold text-warning-foreground">
                            Development and Testing Only
                        </p>
                        <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                            This tool is designed for development and testing purposes only.
                            It is not intended as a production SMS gateway. <strong className="text-foreground">Rate limit: 10 SMS per minute.</strong> Do not use for
                            marketing, bulk messaging, or any commercial SMS delivery.
                        </p>
                    </div>
                </div>

                {/* Quick Copy Block */}
                <Card className="mb-8">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base">Quick Reference</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-center justify-between rounded-md bg-muted p-3">
                            <div>
                                <span className="text-sm text-muted-foreground">Base URL</span>
                                <p className="font-mono text-sm">https://api.relaysms.cloud/api/v1</p>
                            </div>
                            <CopyButton text="https://api.relaysms.cloud/api/v1" />
                        </div>
                        <div className="flex items-center justify-between rounded-md bg-muted p-3">
                            <div>
                                <span className="text-sm text-muted-foreground">Auth Header</span>
                                <p className="font-mono text-sm">Authorization: Bearer YOUR_API_KEY</p>
                            </div>
                            <CopyButton text="Authorization: Bearer YOUR_API_KEY" />
                        </div>
                    </CardContent>
                </Card>

                <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
                    {/* Navigation */}
                    <nav className="hidden lg:block">
                        <div className="sticky top-8 space-y-1">
                            {sections.map((section) => (
                                <button
                                    key={section.id}
                                    onClick={() => {
                                        setActiveSection(section.id)
                                        document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' })
                                    }}
                                    className={cn(
                                        'flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors',
                                        activeSection === section.id
                                            ? 'bg-secondary text-foreground'
                                            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                    )}
                                >
                                    <section.icon className="h-4 w-4" />
                                    {section.name}
                                </button>
                            ))}
                        </div>
                    </nav>

                    {/* Content */}
                    <div className="space-y-12">
                        {/* Overview */}
                        <section id="overview">
                            <h2 className="text-2xl font-semibold">What is SMS Relay Dev Tool?</h2>
                            <p className="mt-4 text-muted-foreground">
                                SMS Relay Dev Tool is a development utility that allows you to send
                                SMS messages through connected Android devices. It's designed for
                                developers who need to test SMS functionality in their applications
                                without setting up a production SMS provider.
                            </p>
                            <div className="mt-6 grid gap-4 sm:grid-cols-2">
                                <Card>
                                    <CardContent className="pt-6">
                                        <h3 className="font-medium">Use Cases</h3>
                                        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                                            <li>- Test OTP/verification flows</li>
                                            <li>- Debug SMS formatting</li>
                                            <li>- Prototype notification systems</li>
                                            <li>- Internal team notifications</li>
                                        </ul>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardContent className="pt-6">
                                        <h3 className="font-medium">How It Works</h3>
                                        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                                            <li>1. Connect Android devices to a project</li>
                                            <li>2. Generate API keys for your project</li>
                                            <li>3. Send SMS via REST API</li>
                                            <li>4. Device sends SMS on your behalf</li>
                                        </ul>
                                    </CardContent>
                                </Card>
                            </div>
                        </section>

                        <Separator />

                        {/* Quick Start */}
                        <section id="quickstart">
                            <h2 className="text-2xl font-semibold">Quick Start</h2>
                            <p className="mt-4 text-muted-foreground">
                                Get up and running in 5 minutes.
                            </p>

                            <div className="mt-6 space-y-6">
                                <div>
                                    <h3 className="font-medium">1. Create a Project</h3>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        Go to Projects and click "New Project". Give it a name.
                                    </p>
                                </div>

                                <div>
                                    <h3 className="font-medium">2. Generate an API Key</h3>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        In your project, go to API Keys tab and generate a new key.
                                        Copy it immediately - you won't see it again.
                                    </p>
                                </div>

                                <div>
                                    <h3 className="font-medium">3. Connect an Android Device</h3>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        Download the SMS Relay Android app, enter your project ID,
                                        and grant SMS permissions.
                                    </p>
                                </div>

                                <div>
                                    <h3 className="font-medium">4. Send Your First SMS</h3>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        Use the API or the dashboard's "Send SMS" page to send a test message.
                                    </p>
                                    <CodeBlock
                                        code={`curl -X POST https://api.relaysms.cloud/api/v1/sms/send \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "projectId": "YOUR_PROJECT_ID",
    "recipient": "+1234567890",
    "message": "Hello from SMS Relay!"
  }'`}
                                    />
                                </div>
                            </div>
                        </section>

                        <Separator />

                        {/* Authentication */}
                        <section id="authentication">
                            <h2 className="text-2xl font-semibold">Authentication</h2>
                            <p className="mt-4 text-muted-foreground">
                                All API requests must include your API key in the Authorization header.
                            </p>

                            <div className="mt-6">
                                <h3 className="font-medium">Header Format</h3>
                                <CodeBlock code="Authorization: Bearer sk_live_xxxxxxxxxxxxxxxxxxxxxxxx" />
                            </div>

                            <div className="mt-6">
                                <h3 className="font-medium">API Key Security</h3>
                                <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
                                    <li>- Keys are shown only once at creation time</li>
                                    <li>- Store keys securely (environment variables, secrets manager)</li>
                                    <li>- Rotate keys periodically using the rotate feature</li>
                                    <li>- Revoke compromised keys immediately</li>
                                </ul>
                            </div>
                        </section>

                        <Separator />

                        {/* Send SMS API */}
                        <section id="send-sms">
                            <h2 className="text-2xl font-semibold">Send SMS API</h2>
                            <p className="mt-4 text-muted-foreground">
                                Send an SMS message through a connected device.
                            </p>

                            <div className="mt-6">
                                <h3 className="font-medium">Endpoint</h3>
                                <code className="mt-2 block rounded bg-muted px-3 py-2 font-mono text-sm">
                                    POST /api/v1/sms/send
                                </code>
                            </div>

                            <div className="mt-6">
                                <h3 className="font-medium">Request Body</h3>
                                <CodeBlock
                                    language="json"
                                    code={`{
  "projectId": "string",   // Your project ID
  "recipient": "string",   // Phone number with country code
  "message": "string"      // SMS content (max 160 chars)
}`}
                                />
                            </div>

                            <div className="mt-6">
                                <h3 className="font-medium">Response</h3>
                                <CodeBlock
                                    language="json"
                                    code={`{
  "commandId": "cmd_xxxxxxxx",
  "status": "pending"
}`}
                                />
                            </div>

                            <div className="mt-6">
                                <h3 className="font-medium">Example</h3>
                                <CodeBlock
                                    code={`curl -X POST https://api.relaysms.cloud/api/v1/sms/send \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "projectId": "proj_abc123",
    "recipient": "+14155551234",
    "message": "Your verification code is 123456"
  }'`}
                                />
                            </div>
                        </section>

                        <Separator />

                        {/* Rate Limits */}
                        <section id="rate-limits">
                            <h2 className="text-2xl font-semibold">Rate Limits & Kill Switch</h2>
                            <p className="mt-4 text-muted-foreground">
                                Rate limits protect against abuse and runaway processes.
                            </p>

                            <div className="mt-6">
                                <h3 className="font-medium">Default Limits</h3>
                                <div className="mt-3 overflow-hidden rounded-lg border">
                                    <table className="w-full text-sm">
                                        <thead className="bg-muted">
                                            <tr>
                                                <th className="px-4 py-2 text-left font-medium">Limit</th>
                                                <th className="px-4 py-2 text-left font-medium">Value</th>
                                                <th className="px-4 py-2 text-left font-medium">Reset</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr className="border-t">
                                                <td className="px-4 py-2">Per-minute</td>
                                                <td className="px-4 py-2">10 requests</td>
                                                <td className="px-4 py-2">Every minute</td>
                                            </tr>
                                            <tr className="border-t">
                                                <td className="px-4 py-2">Per-day</td>
                                                <td className="px-4 py-2">100 requests</td>
                                                <td className="px-4 py-2">Midnight UTC</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="mt-6">
                                <h3 className="font-medium">Kill Switch</h3>
                                <p className="mt-2 text-sm text-muted-foreground">
                                    Each project has a kill switch in the Danger Zone. When enabled:
                                </p>
                                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                                    <li>- All SMS sending is immediately stopped</li>
                                    <li>- Pending messages are cancelled</li>
                                    <li>- API requests return 503 Service Unavailable</li>
                                </ul>
                            </div>
                        </section>

                        <Separator />

                        {/* Android Agent */}
                        <section id="android-agent">
                            <h2 className="text-2xl font-semibold">Android Agent</h2>
                            <p className="mt-4 text-muted-foreground">
                                The Android app connects to your project and sends SMS messages on demand.
                            </p>

                            <div className="mt-6">
                                <h3 className="font-medium">Flow Overview</h3>
                                <ol className="mt-3 space-y-3 text-sm text-muted-foreground">
                                    <li className="flex gap-3">
                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                                            1
                                        </span>
                                        <span>
                                            App registers with the server using the project ID
                                        </span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                                            2
                                        </span>
                                        <span>
                                            App sends heartbeat every 30 seconds to maintain online status
                                        </span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                                            3
                                        </span>
                                        <span>
                                            When you call /sms/send, the server queues the message
                                        </span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                                            4
                                        </span>
                                        <span>
                                            App polls for pending commands and sends the SMS via Android's native SMS API
                                        </span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                                            5
                                        </span>
                                        <span>
                                            App reports delivery status back to the server
                                        </span>
                                    </li>
                                </ol>
                            </div>

                            <div className="mt-6">
                                <h3 className="font-medium">Requirements</h3>
                                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                                    <li>- Android 7.0 (API 24) or higher</li>
                                    <li>- SMS permissions granted</li>
                                    <li>- Active SIM card with SMS capability</li>
                                    <li>- Network connectivity to reach the server</li>
                                </ul>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    )
}

function CopyButton({ text }: { text: string }) {
    const [copied, setCopied] = useState(false)

    const handleCopy = async () => {
        const success = await copyToClipboard(text)
        if (success) {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    return (
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleCopy}>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        </Button>
    )
}
