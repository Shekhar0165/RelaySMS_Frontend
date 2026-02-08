import { Link } from 'react-router-dom'
import {
    Download,
    BookOpen,
    Smartphone,
    Zap,
    Shield,
    Code2,
    ArrowRight,
    Mail,
    ExternalLink,
    CheckCircle2,
    MessageSquare,
    Database,
    Layers,
    Terminal,
    Sparkles
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { LandingHeader } from '@/components/layout/landing-header'
import { LandingFooter } from '@/components/layout/landing-footer'

const features = [
    {
        icon: Smartphone,
        title: 'Android Agent App',
        description: 'Transform your Android device into a powerful SMS gateway with our lightweight agent application.',
        gradient: 'from-emerald-500 to-teal-600',
    },
    {
        icon: Zap,
        title: 'Lightning Fast',
        description: 'Real-time message delivery with instant status updates via WebSocket connections.',
        gradient: 'from-amber-500 to-orange-600',
    },
    {
        icon: Shield,
        title: 'Secure by Design',
        description: 'API key authentication, encrypted connections, and granular project-level access control.',
        gradient: 'from-violet-500 to-purple-600',
    },
    {
        icon: Code2,
        title: 'Developer First',
        description: 'Clean REST API with comprehensive documentation. Integrate in minutes, not hours.',
        gradient: 'from-sky-500 to-blue-600',
    },
]

const stats = [
    { value: '10', label: 'SMS/min', sublabel: 'Rate Limit' },
    { value: '< 2s', label: 'Delivery', sublabel: 'Average Time' },
    { value: '100%', label: 'Free', sublabel: 'For Development' },
]

const techStack = [
    { name: 'React', icon: Layers },
    { name: 'NestJS', icon: Terminal },
    { name: 'PostgreSQL', icon: Database },
    { name: 'Socket.IO', icon: MessageSquare },
]

export function LandingPage() {
    return (
        <div className="min-h-screen bg-background">
            <LandingHeader />

            {/* Hero Section - Premium Design */}
            <section className="relative overflow-hidden pt-24 pb-20 sm:pt-32 sm:pb-28 lg:pt-44 lg:pb-36">
                {/* Animated background patterns */}
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    {/* Gradient orbs */}
                    <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gradient-to-r from-accent/20 to-emerald-500/20 rounded-full blur-3xl animate-pulse-subtle" />
                    <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-r from-violet-500/15 to-purple-500/15 rounded-full blur-3xl" />
                    <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-gradient-to-r from-sky-500/10 to-blue-500/10 rounded-full blur-3xl" />

                    {/* Grid pattern overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:50px_50px] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)]" />
                </div>

                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-4xl text-center animate-fadeIn">
                        {/* Badge */}
                        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-5 py-2 text-sm backdrop-blur-sm">
                            <Sparkles className="h-4 w-4 text-accent" />
                            <span className="font-medium">Development & Testing Tool</span>
                            <span className="h-1 w-1 rounded-full bg-accent" />
                            <span className="text-muted-foreground">Free Forever</span>
                        </div>

                        {/* Main heading with animated gradient */}
                        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                            <span className="block">Free SMS Gateway</span>
                            <span className="block mt-2 bg-gradient-to-r from-accent via-emerald-500 to-teal-400 bg-clip-text text-transparent">
                                For Developers
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="mx-auto mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed sm:text-xl">
                            The ultimate Twilio alternative for development. Send free SMS from code using your
                            Android device. Integrate with our REST API and start testing in under 5 minutes.
                        </p>

                        {/* Stats row */}
                        <div className="mt-10 flex flex-wrap items-center justify-center gap-8 sm:gap-12">
                            {stats.map((stat) => (
                                <div key={stat.label} className="text-center">
                                    <div className="text-3xl font-bold text-gradient sm:text-4xl">{stat.value}</div>
                                    <div className="mt-1 text-sm font-medium text-foreground">{stat.label}</div>
                                    <div className="text-xs text-muted-foreground">{stat.sublabel}</div>
                                </div>
                            ))}
                        </div>

                        {/* CTA buttons */}
                        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Button
                                size="lg"
                                asChild
                                className="w-full sm:w-auto bg-gradient-to-r from-accent to-emerald-600 hover:from-accent-hover hover:to-emerald-500 text-white shadow-lg shadow-accent/25 px-8 h-12 text-base"
                            >
                                <Link to="/signup">
                                    Start Building Free
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                asChild
                                className="w-full sm:w-auto px-8 h-12 text-base border-2 hover:bg-accent/5"
                            >
                                <Link to="/docs">
                                    <BookOpen className="mr-2 h-5 w-5" />
                                    Explore Docs
                                </Link>
                            </Button>
                        </div>
                    </div>

                    {/* Code preview with floating effect */}
                    <div className="mt-20 sm:mt-24">
                        <div className="mx-auto max-w-3xl">
                            <div className="relative">
                                {/* Glow effect */}
                                <div className="absolute -inset-4 bg-gradient-to-r from-accent/20 via-emerald-500/20 to-teal-500/20 rounded-3xl blur-2xl opacity-60" />

                                <div className="relative code-block overflow-hidden rounded-2xl shadow-2xl border border-border/50 backdrop-blur-sm">
                                    <div className="flex items-center justify-between border-b border-border/50 px-5 py-3 bg-surface/50">
                                        <div className="flex items-center gap-3">
                                            <div className="flex gap-2">
                                                <div className="h-3 w-3 rounded-full bg-red-500/80" />
                                                <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                                                <div className="h-3 w-3 rounded-full bg-green-500/80" />
                                            </div>
                                            <span className="text-xs text-muted-foreground font-mono">send-sms.sh</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                            <Terminal className="h-3.5 w-3.5" />
                                            <span>Terminal</span>
                                        </div>
                                    </div>
                                    <pre className="p-6 text-sm overflow-x-auto font-mono">
                                        <code className="text-muted-foreground">
                                            <span className="text-violet-400">$</span> <span className="text-emerald-400">curl</span> -X POST https://api.relaysms.cloud/api/v1/sms \{'\n'}
                                            {'    '}-H <span className="text-amber-400">"Authorization: Bearer $API_KEY"</span> \{'\n'}
                                            {'    '}-H <span className="text-amber-400">"Content-Type: application/json"</span> \{'\n'}
                                            {'    '}-d <span className="text-sky-400">'{`{"to": "+1234567890", "message": "Hello from SMS Relay!"}`}'</span>{'\n'}
                                            {'\n'}
                                            <span className="text-muted-foreground/60"># Response</span>{'\n'}
                                            <span className="text-green-400">{`{"id": "sms_abc123", "status": "queued", "eta": "2s"}`}</span>
                                        </code>
                                    </pre>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section - Card Grid */}
            <section id="features" className="section-padding bg-gradient-to-b from-surface to-background">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 text-sm text-accent mb-4">
                            <Zap className="h-4 w-4" />
                            <span>Why Choose SMS Relay</span>
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                            Everything you need,{' '}
                            <span className="text-gradient">nothing you don't</span>
                        </h2>
                        <p className="mt-6 text-lg text-muted-foreground">
                            Purpose-built for developers who need reliable SMS testing without the complexity.
                        </p>
                    </div>

                    <div className="mx-auto mt-16 grid max-w-5xl gap-6 sm:grid-cols-2 lg:gap-8">
                        {features.map((feature, index) => (
                            <Card
                                key={feature.title}
                                className="group relative overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm hover:border-accent/50 transition-all duration-300 hover:shadow-xl hover:shadow-accent/5"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                {/* Gradient hover effect */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

                                <CardHeader className="relative">
                                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-lg`}>
                                        <feature.icon className="h-7 w-7 text-white" />
                                    </div>
                                    <CardTitle className="mt-5 text-xl">{feature.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="relative">
                                    <CardDescription className="text-base leading-relaxed">
                                        {feature.description}
                                    </CardDescription>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Comparison Section - Twilio Alternative */}
                    <div className="mx-auto mt-24 max-w-4xl rounded-3xl border border-border/50 bg-surface/50 p-8 backdrop-blur-sm">
                        <h3 className="text-2xl font-bold text-center mb-8">The Best Twilio Alternative for Devs</h3>
                        <div className="grid gap-8 sm:grid-cols-2">
                            <div className="space-y-4">
                                <h4 className="font-semibold text-lg flex items-center gap-2">
                                    <Zap className="h-5 w-5 text-accent" />
                                    Why switch to RelaySMS?
                                </h4>
                                <ul className="space-y-3 text-muted-foreground">
                                    <li className="flex gap-2">
                                        <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                                        <span>100% Free for development testing</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                                        <span>No expensive per-message costs</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                                        <span>Use your own local phone number</span>
                                    </li>
                                </ul>
                            </div>
                            <div className="space-y-4">
                                <h4 className="font-semibold text-lg flex items-center gap-2">
                                    <Code2 className="h-5 w-5 text-accent" />
                                    How to send free SMS from code?
                                </h4>
                                <p className="text-muted-foreground text-sm">
                                    Simply install our Android agent, get your API key, and make a standard REST call.
                                    It's as easy as Twilio but without the wallet-draining fees.
                                </p>
                                <Button variant="link" asChild className="p-0 h-auto text-accent">
                                    <Link to="/docs">Read Integration Guide <ArrowRight className="ml-1 h-4 w-4" /></Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Download Section - Modern Split Layout */}
            <section id="download" className="section-padding">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 sm:p-12 lg:p-16">
                        {/* Background pattern */}
                        <div className="absolute inset-0 opacity-30">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/30 rounded-full blur-3xl" />
                            <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl" />
                        </div>

                        <div className="relative flex flex-col lg:flex-row items-center gap-12">
                            {/* Text content */}
                            <div className="flex-1 text-center lg:text-left">
                                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm text-white/80 mb-6">
                                    <Download className="h-4 w-4" />
                                    <span>Android Agent</span>
                                </div>
                                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                                    Get the App
                                </h2>
                                <p className="mt-4 text-lg text-slate-300 leading-relaxed max-w-lg">
                                    Download our lightweight Android agent to transform your device
                                    into an SMS gateway. No root access required.
                                </p>

                                <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
                                    <Button
                                        size="lg"
                                        className="bg-white text-slate-900 hover:bg-slate-100 shadow-xl px-8"
                                        asChild
                                    >
                                        <a href="/RelaySmsAgent.apk" download="RelaySmsAgent.apk">
                                            <Download className="mr-2 h-5 w-5" />
                                            Download APK
                                        </a>
                                    </Button>
                                </div>

                                {/* Requirements badge */}
                                <div className="mt-6 inline-flex items-center gap-3 text-sm text-slate-400">
                                    <Smartphone className="h-4 w-4" />
                                    <span>Android 8.0+</span>
                                    <span className="h-1 w-1 rounded-full bg-slate-500" />
                                    <span>~30MB</span>
                                    <span className="h-1 w-1 rounded-full bg-slate-500" />
                                    <span>No Ads</span>
                                </div>
                            </div>

                            {/* Phone mockup */}
                            <div className="flex-1 flex justify-center">
                                <div className="relative w-64 h-[500px] bg-slate-800 rounded-[3rem] border-4 border-slate-700 shadow-2xl overflow-hidden">
                                    {/* Phone notch */}
                                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-6 bg-slate-900 rounded-full" />

                                    {/* Screen content */}
                                    <div className="absolute inset-4 top-12 bg-gradient-to-b from-slate-900 to-slate-950 rounded-2xl p-4 flex flex-col">
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="h-8 w-8 rounded-lg bg-accent flex items-center justify-center">
                                                <span className="text-xs font-bold text-white">SR</span>
                                            </div>
                                            <span className="text-white font-medium text-sm">SMS Relay Agent</span>
                                        </div>

                                        <div className="flex-1 flex flex-col justify-center items-center">
                                            <div className="h-16 w-16 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4">
                                                <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                                            </div>
                                            <span className="text-emerald-400 font-medium">Connected</span>
                                            <span className="text-slate-500 text-xs mt-1">Ready to send</span>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="h-3 bg-slate-800 rounded-full w-full" />
                                            <div className="h-3 bg-slate-800 rounded-full w-3/4" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Documentation Preview - Clean Layout */}
            <section className="section-padding bg-surface">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="flex-1">
                            <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 text-sm text-accent mb-4">
                                <BookOpen className="h-4 w-4" />
                                <span>Documentation</span>
                            </div>
                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                                Get started in{' '}
                                <span className="text-gradient">minutes</span>
                            </h2>
                            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                                Comprehensive guides, API references, and code examples to help you
                                integrate SMS Relay into your development workflow.
                            </p>

                            <ul className="mt-10 space-y-4">
                                {[
                                    'Step-by-step quickstart guide',
                                    'Complete API reference',
                                    'Code examples in multiple languages',
                                    'Troubleshooting & FAQ',
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-4">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
                                            <CheckCircle2 className="h-5 w-5 text-accent" />
                                        </div>
                                        <span className="text-foreground">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button asChild size="lg" className="mt-10 bg-accent hover:bg-accent-hover text-accent-foreground">
                                <Link to="/docs">
                                    Explore Documentation
                                    <ExternalLink className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>

                        {/* Docs preview cards */}
                        <div className="flex-1 w-full max-w-lg space-y-4">
                            {[
                                { step: '1', title: 'Create Account', desc: 'Sign up and verify your email' },
                                { step: '2', title: 'Generate API Key', desc: 'Create a project and get your key' },
                                { step: '3', title: 'Install Agent', desc: 'Set up the Android app' },
                                { step: '4', title: 'Send SMS', desc: 'Make your first API call' },
                            ].map((item, index) => (
                                <Card
                                    key={item.step}
                                    className="hover-lift border-border/50 hover:border-accent/30 transition-all duration-300"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <CardContent className="flex items-center gap-4 p-5">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-emerald-600 text-white font-bold text-lg shadow-lg">
                                            {item.step}
                                        </div>
                                        <div>
                                            <h3 className="font-semibold">{item.title}</h3>
                                            <p className="text-sm text-muted-foreground">{item.desc}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Support Section - Contact Card */}
            <section id="support" className="section-padding">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center">
                        <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 text-sm text-accent mb-4">
                            <Mail className="h-4 w-4" />
                            <span>Support</span>
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            Need help? We're here for you
                        </h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            Have questions or running into issues? Reach out and I'll get back to you.
                        </p>

                        <Card className="mt-12 hover-lift border-border/50 overflow-hidden">
                            <div className="bg-gradient-to-r from-accent/10 to-emerald-500/10 p-8">
                                <div className="flex flex-col items-center">
                                    <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-accent to-emerald-600 flex items-center justify-center shadow-lg">
                                        <Mail className="h-8 w-8 text-white" />
                                    </div>
                                    <h3 className="mt-6 text-xl font-semibold">Email Support</h3>
                                    <a
                                        href="mailto:shekharkashyap913@gmail.com"
                                        className="mt-2 text-2xl font-medium text-accent hover:underline"
                                    >
                                        shekharkashyap913@gmail.com
                                    </a>
                                    <p className="mt-4 text-muted-foreground">
                                        I typically respond within 24 hours
                                    </p>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Tech Stack Section */}
            <section className="py-16 bg-surface border-t">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16">
                        <span className="text-sm text-muted-foreground font-medium">Built with</span>
                        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
                            {techStack.map((tech) => (
                                <div key={tech.name} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                                    <tech.icon className="h-5 w-5" />
                                    <span className="font-medium">{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent via-emerald-600 to-teal-600 p-8 sm:p-16 lg:p-20">
                        {/* Background decoration */}
                        <div className="absolute inset-0 opacity-30">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-3xl" />
                            <div className="absolute bottom-0 left-0 w-72 h-72 bg-black/20 rounded-full blur-3xl" />
                        </div>

                        <div className="relative mx-auto max-w-2xl text-center">
                            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                                Ready to start testing?
                            </h2>
                            <p className="mt-6 text-lg text-white/80">
                                Join developers who use SMS Relay for their testing and development needs.
                            </p>
                            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Button
                                    size="lg"
                                    asChild
                                    className="w-full sm:w-auto bg-white text-accent hover:bg-slate-100 shadow-xl px-10 h-14 text-base font-semibold"
                                >
                                    <Link to="/signup">
                                        Get Started Free
                                        <ArrowRight className="ml-2 h-5 w-5" />
                                    </Link>
                                </Button>
                                <Button
                                    size="lg"
                                    variant="outline"
                                    asChild
                                    className="w-full sm:w-auto border-white/50 bg-white/10 text-white hover:bg-white/20 px-10 h-14 text-base backdrop-blur-sm"
                                >
                                    <Link to="/docs">Read the Docs</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <LandingFooter />
        </div>
    )
}
