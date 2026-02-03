import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail, Heart } from 'lucide-react'

const footerLinks = {
    product: [
        { name: 'Features', href: '#features' },
        { name: 'Documentation', href: '/docs' },
        { name: 'Download App', href: '#download' },
    ],
    company: [
        { name: 'About', href: '/about' },
        { name: 'Support', href: '#support' },
    ],
    legal: [
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms & Conditions', href: '/terms' },
    ],
}

const socialLinks = [
    {
        name: 'GitHub',
        href: 'https://github.com/shekhar0165',
        icon: Github,
    },
    {
        name: 'LinkedIn',
        href: 'https://linkedin.com/in/shekhar0165',
        icon: Linkedin,
    },
    {
        name: 'Email',
        href: 'mailto:shekharkashyap913@gmail.com',
        icon: Mail,
    },
]

export function LandingFooter() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="border-t bg-surface">
            <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2">
                            <img
                                src="/logo.png"
                                alt="SMS Relay Logo"
                                className="h-8 w-8 rounded-lg"
                            />
                            <span className="text-lg font-semibold">SMS Relay</span>
                        </div>
                        <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                            A developer tool for testing SMS functionality.
                            Not intended for production use.
                        </p>
                        <div className="mt-4 flex items-center gap-3">
                            {socialLinks.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                                    aria-label={item.name}
                                >
                                    <item.icon className="h-4 w-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h3 className="text-sm font-semibold">Product</h3>
                        <ul className="mt-4 space-y-3">
                            {footerLinks.product.map((item) => (
                                <li key={item.name}>
                                    {item.href.startsWith('#') ? (
                                        <a
                                            href={item.href}
                                            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                                        >
                                            {item.name}
                                        </a>
                                    ) : (
                                        <Link
                                            to={item.href}
                                            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                                        >
                                            {item.name}
                                        </Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h3 className="text-sm font-semibold">Company</h3>
                        <ul className="mt-4 space-y-3">
                            {footerLinks.company.map((item) => (
                                <li key={item.name}>
                                    {item.href.startsWith('#') ? (
                                        <a
                                            href={item.href}
                                            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                                        >
                                            {item.name}
                                        </a>
                                    ) : (
                                        <Link
                                            to={item.href}
                                            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                                        >
                                            {item.name}
                                        </Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div>
                        <h3 className="text-sm font-semibold">Legal</h3>
                        <ul className="mt-4 space-y-3">
                            {footerLinks.legal.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        to={item.href}
                                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-12 border-t pt-8">
                    <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                        <p className="text-sm text-muted-foreground">
                            © {currentYear} SMS Relay. For development and testing purposes only.
                        </p>
                        <p className="flex items-center gap-1 text-sm text-muted-foreground">
                            Made with <Heart className="h-4 w-4 text-destructive" /> by{' '}
                            <a
                                href="https://linkedin.com/in/shekhar0165"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-foreground hover:text-accent transition-colors"
                            >
                                Shekhar Kashyap
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
