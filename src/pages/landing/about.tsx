import { ArrowLeft, Info, Github, Linkedin, Mail, AlertTriangle, Code2, Smartphone, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { LandingHeader } from '@/components/layout/landing-header'
import { LandingFooter } from '@/components/layout/landing-footer'

export function AboutPage() {
    return (
        <div className="min-h-screen bg-background">
            <LandingHeader />

            <main className="pt-24 pb-16">
                <div className="mx-auto max-w-4xl px-6 lg:px-8">
                    {/* Back link */}
                    <Button variant="ghost" asChild className="mb-8 -ml-4">
                        <Link to="/">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Home
                        </Link>
                    </Button>

                    {/* Header */}
                    <div className="flex items-center gap-4 mb-8">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                            <Info className="h-6 w-6 text-accent" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold">About SMS Relay</h1>
                            <p className="text-muted-foreground">A developer tool for SMS testing</p>
                        </div>
                    </div>

                    {/* Important Notice */}
                    <div className="mb-10 rounded-xl border border-warning/30 bg-warning/10 p-4">
                        <div className="flex gap-3">
                            <AlertTriangle className="h-5 w-5 text-warning-foreground shrink-0 mt-0.5" />
                            <div>
                                <h3 className="font-semibold text-warning-foreground">Development Tool Only</h3>
                                <p className="text-sm text-muted-foreground mt-1">
                                    SMS Relay is designed exclusively for development and testing purposes.
                                    It is not intended for production SMS delivery. Rate limit: 10 SMS per minute.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* What is SMS Relay */}
                    <section className="mb-12">
                        <h2 className="text-2xl font-bold mb-4">What is SMS Relay?</h2>
                        <p className="text-muted-foreground leading-relaxed text-lg">
                            SMS Relay is a developer-first tool that simplifies SMS testing during application development.
                            Instead of relying on expensive SMS gateway services or complex integrations,
                            you can use your own Android device as an SMS gateway through a clean REST API.
                        </p>
                    </section>

                    {/* How it Works */}
                    <section className="mb-12">
                        <h2 className="text-2xl font-bold mb-6">How It Works</h2>
                        <div className="grid gap-4 sm:grid-cols-3">
                            <Card className="hover-lift">
                                <CardContent className="p-6 text-center">
                                    <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-xl bg-accent/10 mb-4">
                                        <Code2 className="h-6 w-6 text-accent" />
                                    </div>
                                    <h3 className="font-semibold mb-2">1. Create Project</h3>
                                    <p className="text-sm text-muted-foreground">
                                        Sign up and generate an API key for your project
                                    </p>
                                </CardContent>
                            </Card>
                            <Card className="hover-lift">
                                <CardContent className="p-6 text-center">
                                    <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-xl bg-accent/10 mb-4">
                                        <Smartphone className="h-6 w-6 text-accent" />
                                    </div>
                                    <h3 className="font-semibold mb-2">2. Install Agent</h3>
                                    <p className="text-sm text-muted-foreground">
                                        Install the Android app and connect your device
                                    </p>
                                </CardContent>
                            </Card>
                            <Card className="hover-lift">
                                <CardContent className="p-6 text-center">
                                    <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-xl bg-accent/10 mb-4">
                                        <Zap className="h-6 w-6 text-accent" />
                                    </div>
                                    <h3 className="font-semibold mb-2">3. Send SMS</h3>
                                    <p className="text-sm text-muted-foreground">
                                        Use our REST API to send SMS through your device
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    </section>

                    {/* Use Cases */}
                    <section className="mb-12">
                        <h2 className="text-2xl font-bold mb-4">Ideal Use Cases</h2>
                        <ul className="space-y-3 text-muted-foreground">
                            <li className="flex items-start gap-3">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent text-sm">✓</span>
                                <span>Testing OTP/verification flows in your applications</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent text-sm">✓</span>
                                <span>Developing SMS notification features</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent text-sm">✓</span>
                                <span>Prototyping SMS-based integrations</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent text-sm">✓</span>
                                <span>Learning about SMS APIs and integrations</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent text-sm">✓</span>
                                <span>Internal testing within your organization</span>
                            </li>
                        </ul>
                    </section>

                    {/* Developer */}
                    <section className="mb-12">
                        <h2 className="text-2xl font-bold mb-6">The Developer</h2>
                        <Card className="hover-lift">
                            <CardContent className="p-8">
                                <div className="flex flex-col sm:flex-row items-center gap-6">
                                    <div className="h-24 w-24 rounded-full bg-gradient-to-br from-accent to-accent-hover flex items-center justify-center text-3xl font-bold text-accent-foreground shrink-0">
                                        SK
                                    </div>
                                    <div className="text-center sm:text-left">
                                        <h3 className="text-xl font-semibold">Shekhar Kashyap</h3>
                                        <p className="text-muted-foreground mt-1">Full Stack Developer</p>
                                        <p className="text-muted-foreground text-sm mt-3 leading-relaxed">
                                            Passionate about building developer tools that solve real problems.
                                            SMS Relay was born out of frustration with existing SMS testing solutions.
                                        </p>
                                        <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-3">
                                            <a
                                                href="https://github.com/shekhar0165"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm transition-colors hover:bg-secondary"
                                            >
                                                <Github className="h-4 w-4" />
                                                GitHub
                                            </a>
                                            <a
                                                href="https://linkedin.com/in/shekhar0165"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm transition-colors hover:bg-secondary"
                                            >
                                                <Linkedin className="h-4 w-4" />
                                                LinkedIn
                                            </a>
                                            <a
                                                href="mailto:shekharkashyap913@gmail.com"
                                                className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm transition-colors hover:bg-secondary"
                                            >
                                                <Mail className="h-4 w-4" />
                                                Email
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </section>

                    {/* Tech Stack */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4">Built With</h2>
                        <div className="flex flex-wrap gap-2">
                            {['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Redis', 'Socket.IO', 'React Native', 'Tailwind CSS'].map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded-full bg-secondary px-4 py-1.5 text-sm text-secondary-foreground"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </section>
                </div>
            </main>

            <LandingFooter />
        </div>
    )
}
