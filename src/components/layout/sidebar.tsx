import { NavLink, Link } from 'react-router-dom'
import {
    LayoutDashboard,
    FolderKanban,
    Send,
    ScrollText,
    BookOpen,
    AlertTriangle,
    ExternalLink,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Projects', href: '/dashboard/projects', icon: FolderKanban },
    { name: 'Send SMS', href: '/dashboard/sms/send', icon: Send },
    { name: 'SMS Logs', href: '/dashboard/sms/logs', icon: ScrollText },
    { name: 'Docs', href: '/docs', icon: BookOpen },
]

const externalLinks = [
    { name: 'Privacy', href: '/privacy' },
    { name: 'Terms', href: '/terms' },
    { name: 'About', href: '/about' },
]

export function Sidebar() {
    return (
        <div className="flex h-full w-64 flex-col border-r bg-surface">
            {/* Logo */}
            <div className="flex h-14 items-center border-b px-4">
                <Link to="/" className="flex items-center gap-2 group">
                    <img
                        src="/logo.png"
                        alt="SMS Relay Logo"
                        className="h-8 w-8 rounded-lg transition-transform group-hover:scale-105"
                    />
                    <div className="flex flex-col">
                        <span className="text-base font-semibold leading-tight">SMS Relay</span>
                        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                            Developer Tool
                        </span>
                    </div>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 p-4">
                <p className="mb-3 px-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Dashboard
                </p>
                {navigation.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.href}
                        end={item.href === '/dashboard'}
                        className={({ isActive }) =>
                            cn(
                                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                                isActive
                                    ? 'bg-accent text-accent-foreground shadow-sm'
                                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                            )
                        }
                    >
                        <item.icon className="h-4 w-4" />
                        {item.name}
                    </NavLink>
                ))}

                {/* Quick Links */}
                <div className="mt-8">
                    <p className="mb-3 px-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Quick Links
                    </p>
                    {externalLinks.map((item) => (
                        <Link
                            key={item.name}
                            to={item.href}
                            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                        >
                            <ExternalLink className="h-3.5 w-3.5" />
                            {item.name}
                        </Link>
                    ))}
                </div>
            </nav>

            {/* Dev Warning Banner */}
            <div className="border-t p-4">
                <div className="flex items-start gap-2.5 rounded-xl bg-warning/10 border border-warning/20 p-3.5">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning-foreground" />
                    <div>
                        <p className="text-sm font-medium text-warning-foreground">Development Only</p>
                        <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                            Not for production use. Limit: 10 SMS/min
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
