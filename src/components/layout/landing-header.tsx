import { Link } from 'react-router-dom'
import { Menu, X, LayoutDashboard } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { cn } from '@/lib/utils'
import { useAuth } from '@/hooks/use-auth'

const navigation = [
    { name: 'Features', href: '#features' },
    { name: 'Documentation', href: '/docs' },
    { name: 'About', href: '/about' },
    { name: 'Support', href: '#support' },
]

export function LandingHeader() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const { user } = useAuth()
    const isLoggedIn = !!user

    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 group">
                    <img
                        src="/logo.png"
                        alt="SMS Relay Logo"
                        className="h-10 w-10 rounded-lg transition-transform group-hover:scale-105"
                    />
                    <div className="flex flex-col">
                        <span className="text-lg font-bold leading-tight">SMS Relay</span>
                        <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
                            Developer Tool
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex lg:items-center lg:gap-8">
                    {navigation.map((item) => (
                        item.href.startsWith('#') ? (
                            <a
                                key={item.name}
                                href={item.href}
                                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                            >
                                {item.name}
                            </a>
                        ) : (
                            <Link
                                key={item.name}
                                to={item.href}
                                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                            >
                                {item.name}
                            </Link>
                        )
                    ))}
                </div>

                {/* Right side actions */}
                <div className="flex items-center gap-3">
                    <ThemeToggle className="hidden sm:flex" />

                    <div className="hidden sm:flex sm:items-center sm:gap-3">
                        {isLoggedIn ? (
                            <Button asChild className="bg-gradient-to-r from-accent to-emerald-600 hover:from-accent-hover hover:to-emerald-500 text-white shadow-lg shadow-accent/20">
                                <Link to="/dashboard">
                                    <LayoutDashboard className="mr-2 h-4 w-4" />
                                    Dashboard
                                </Link>
                            </Button>
                        ) : (
                            <>
                                <Button variant="ghost" asChild>
                                    <Link to="/login">Log in</Link>
                                </Button>
                                <Button asChild className="bg-gradient-to-r from-accent to-emerald-600 hover:from-accent-hover hover:to-emerald-500 text-white shadow-lg shadow-accent/20">
                                    <Link to="/signup">Get Started</Link>
                                </Button>
                            </>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="lg:hidden"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? (
                            <X className="h-5 w-5" />
                        ) : (
                            <Menu className="h-5 w-5" />
                        )}
                    </Button>
                </div>
            </nav>

            {/* Mobile menu */}
            <div
                className={cn(
                    'lg:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-border/40',
                    mobileMenuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0 border-t-0'
                )}
            >
                <div className="bg-background/95 backdrop-blur-xl px-6 py-4 space-y-2">
                    {navigation.map((item) => (
                        item.href.startsWith('#') ? (
                            <a
                                key={item.name}
                                href={item.href}
                                className="block py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.name}
                            </a>
                        ) : (
                            <Link
                                key={item.name}
                                to={item.href}
                                className="block py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                        )
                    ))}
                    <div className="flex items-center gap-3 pt-4 border-t">
                        <ThemeToggle />
                        {isLoggedIn ? (
                            <Button asChild className="flex-1 bg-gradient-to-r from-accent to-emerald-600 text-white">
                                <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                                    <LayoutDashboard className="mr-2 h-4 w-4" />
                                    Dashboard
                                </Link>
                            </Button>
                        ) : (
                            <>
                                <Button variant="ghost" asChild className="flex-1">
                                    <Link to="/login" onClick={() => setMobileMenuOpen(false)}>Log in</Link>
                                </Button>
                                <Button asChild className="flex-1 bg-gradient-to-r from-accent to-emerald-600 text-white">
                                    <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>Get Started</Link>
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    )
}
