import { ArrowLeft, FileText, AlertTriangle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { LandingHeader } from '@/components/layout/landing-header'
import { LandingFooter } from '@/components/layout/landing-footer'

export function TermsConditionsPage() {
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
                            <FileText className="h-6 w-6 text-accent" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold">Terms & Conditions</h1>
                            <p className="text-muted-foreground">Last updated: February 2026</p>
                        </div>
                    </div>

                    {/* Important Notice */}
                    <div className="mb-8 rounded-xl border border-destructive/30 bg-destructive/10 p-4">
                        <div className="flex gap-3">
                            <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                            <div>
                                <h3 className="font-semibold text-destructive">Important Restrictions</h3>
                                <p className="text-sm text-muted-foreground mt-1">
                                    This tool is for <strong>development and testing only</strong>.
                                    Production use is strictly prohibited. Rate limit: 10 SMS per minute.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="prose prose-gray dark:prose-invert max-w-none">
                        <section className="space-y-4">
                            <h2 className="text-xl font-semibold">1. Acceptance of Terms</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                By accessing or using SMS Relay, you agree to be bound by these Terms and Conditions.
                                If you do not agree to these terms, you may not use the service.
                            </p>
                        </section>

                        <section className="space-y-4 mt-8">
                            <h2 className="text-xl font-semibold">2. Service Description</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                SMS Relay is a developer tool that allows you to send SMS messages through
                                registered Android devices for development and testing purposes only.
                                The service includes:
                            </p>
                            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                                <li>REST API for sending SMS messages</li>
                                <li>Android agent application for SMS delivery</li>
                                <li>Project and API key management dashboard</li>
                                <li>SMS delivery logs and status tracking</li>
                            </ul>
                        </section>

                        <section className="space-y-4 mt-8">
                            <h2 className="text-xl font-semibold">3. Acceptable Use</h2>
                            <p className="text-muted-foreground leading-relaxed">You agree to use SMS Relay only for:</p>
                            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                                <li>Development and testing of applications</li>
                                <li>Personal or internal business testing</li>
                                <li>Educational purposes</li>
                            </ul>
                            <p className="text-muted-foreground leading-relaxed mt-4">You agree NOT to:</p>
                            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                                <li>Use the service for production SMS delivery</li>
                                <li>Send spam, unsolicited messages, or marketing content</li>
                                <li>Send messages to numbers without proper consent</li>
                                <li>Attempt to bypass rate limits (10 SMS per minute)</li>
                                <li>Use the service for illegal activities</li>
                                <li>Resell or redistribute the service</li>
                            </ul>
                        </section>

                        <section className="space-y-4 mt-8">
                            <h2 className="text-xl font-semibold">4. Rate Limits</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                To ensure fair usage and prevent abuse, SMS Relay enforces a rate limit of
                                <strong> 10 SMS messages per minute per device</strong>. Attempts to exceed
                                this limit may result in temporary or permanent suspension of your account.
                            </p>
                        </section>

                        <section className="space-y-4 mt-8">
                            <h2 className="text-xl font-semibold">5. Account Responsibilities</h2>
                            <p className="text-muted-foreground leading-relaxed">You are responsible for:</p>
                            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                                <li>Maintaining the security of your account credentials</li>
                                <li>Keeping your API keys confidential</li>
                                <li>All activities that occur under your account</li>
                                <li>Ensuring your use complies with applicable laws</li>
                            </ul>
                        </section>

                        <section className="space-y-4 mt-8">
                            <h2 className="text-xl font-semibold">6. Disclaimer of Warranties</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                SMS Relay is provided "AS IS" without warranties of any kind. We do not guarantee:
                            </p>
                            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                                <li>Uninterrupted or error-free service</li>
                                <li>SMS delivery success rates</li>
                                <li>Compatibility with all devices or carriers</li>
                                <li>Fitness for any particular purpose</li>
                            </ul>
                        </section>

                        <section className="space-y-4 mt-8">
                            <h2 className="text-xl font-semibold">7. Limitation of Liability</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                To the maximum extent permitted by law, SMS Relay and its developer shall not
                                be liable for any indirect, incidental, special, consequential, or punitive damages,
                                or any loss of profits or revenues, whether incurred directly or indirectly.
                            </p>
                        </section>

                        <section className="space-y-4 mt-8">
                            <h2 className="text-xl font-semibold">8. Service Modifications</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We reserve the right to modify, suspend, or discontinue the service at any time
                                without prior notice. We may also update these terms, and continued use constitutes
                                acceptance of any modifications.
                            </p>
                        </section>

                        <section className="space-y-4 mt-8">
                            <h2 className="text-xl font-semibold">9. Termination</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We may terminate or suspend your account immediately, without prior notice,
                                for any breach of these Terms. Upon termination, your right to use the service
                                will cease immediately.
                            </p>
                        </section>

                        <section className="space-y-4 mt-8">
                            <h2 className="text-xl font-semibold">10. Contact</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                For questions about these Terms, contact us at:{' '}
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
