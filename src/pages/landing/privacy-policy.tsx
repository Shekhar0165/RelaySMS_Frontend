import { ArrowLeft, Shield, AlertTriangle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { LandingHeader } from '@/components/layout/landing-header'
import { LandingFooter } from '@/components/layout/landing-footer'

export function PrivacyPolicyPage() {
    return (
        <div className="min-h-screen bg-background">
            <LandingHeader />

            <main className="pt-24 pb-16">
                <div className="mx-auto max-w-3xl px-6 lg:px-8">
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
                            <Shield className="h-6 w-6 text-accent" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold">Privacy Policy</h1>
                            <p className="text-muted-foreground">Last updated: February 2026</p>
                        </div>
                    </div>

                    {/* Important Notice */}
                    <div className="mb-8 rounded-xl border border-warning/30 bg-warning/10 p-4">
                        <div className="flex gap-3">
                            <AlertTriangle className="h-5 w-5 text-warning-foreground shrink-0 mt-0.5" />
                            <div>
                                <h3 className="font-semibold text-warning-foreground">Development Tool Only</h3>
                                <p className="text-sm text-muted-foreground mt-1">
                                    SMS Relay is intended solely for development and testing purposes.
                                    It is not designed for production use and has a rate limit of 10 SMS per minute.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="prose prose-gray dark:prose-invert max-w-none">
                        <section className="space-y-4">
                            <h2 className="text-xl font-semibold">1. Introduction</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                This Privacy Policy explains how SMS Relay ("we", "us", or "our") collects,
                                uses, and protects your information when you use our development and testing tool.
                            </p>
                        </section>

                        <section className="space-y-4 mt-8">
                            <h2 className="text-xl font-semibold">2. Information We Collect</h2>
                            <p className="text-muted-foreground leading-relaxed">We collect the following types of information:</p>
                            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                                <li><strong>Account Information:</strong> Email address, name, and authentication credentials</li>
                                <li><strong>Device Information:</strong> Android device identifiers registered as SMS agents</li>
                                <li><strong>Usage Data:</strong> API usage logs, SMS delivery status, and timestamps</li>
                                <li><strong>SMS Content:</strong> Phone numbers and message content for delivery (temporarily stored)</li>
                            </ul>
                        </section>

                        <section className="space-y-4 mt-8">
                            <h2 className="text-xl font-semibold">3. How We Use Your Information</h2>
                            <p className="text-muted-foreground leading-relaxed">Your information is used to:</p>
                            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                                <li>Provide and maintain the SMS Relay service</li>
                                <li>Process and deliver SMS messages through connected devices</li>
                                <li>Enforce rate limits (10 SMS per minute per device)</li>
                                <li>Prevent abuse and maintain service security</li>
                                <li>Communicate service updates and important notices</li>
                            </ul>
                        </section>

                        <section className="space-y-4 mt-8">
                            <h2 className="text-xl font-semibold">4. Data Retention</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                SMS message content is temporarily stored only for the purpose of delivery
                                and is automatically deleted within 24 hours of successful delivery or failure.
                                Account data is retained for the duration of your account and for a reasonable
                                period after deletion for legal compliance.
                            </p>
                        </section>

                        <section className="space-y-4 mt-8">
                            <h2 className="text-xl font-semibold">5. Data Security</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We implement industry-standard security measures to protect your data, including:
                            </p>
                            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                                <li>Encrypted connections (HTTPS/TLS)</li>
                                <li>Secure API key generation and storage</li>
                                <li>Access controls and authentication</li>
                            </ul>
                        </section>

                        <section className="space-y-4 mt-8">
                            <h2 className="text-xl font-semibold">6. Third-Party Services</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We may use third-party services for authentication (Google, GitHub OAuth).
                                These services have their own privacy policies governing the use of your information.
                            </p>
                        </section>

                        <section className="space-y-4 mt-8">
                            <h2 className="text-xl font-semibold">7. Your Rights</h2>
                            <p className="text-muted-foreground leading-relaxed">You have the right to:</p>
                            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                                <li>Access your personal data</li>
                                <li>Request deletion of your account and associated data</li>
                                <li>Export your project and API key information</li>
                                <li>Opt out of non-essential communications</li>
                            </ul>
                        </section>

                        <section className="space-y-4 mt-8">
                            <h2 className="text-xl font-semibold">8. Contact Us</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                For any questions about this Privacy Policy, please contact us at:{' '}
                                <a
                                    href="mailto:shekharkashyap913@gmail.com"
                                    className="text-accent hover:underline"
                                >
                                    shekharkashyap913@gmail.com
                                </a>
                            </p>
                        </section>
                    </div>
                </div>
            </main>

            <LandingFooter />
        </div>
    )
}
