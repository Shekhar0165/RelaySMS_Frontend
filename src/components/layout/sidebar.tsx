import { NavLink } from 'react-router-dom'
import {
    LayoutDashboard,
    FolderKanban,
    Send,
    ScrollText,
    BookOpen,
    AlertTriangle,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Projects', href: '/dashboard/projects', icon: FolderKanban },
    { name: 'Send SMS', href: '/dashboard/sms/send', icon: Send },
    { name: 'SMS Logs', href: '/dashboard/sms/logs', icon: ScrollText },
    { name: 'Docs', href: '/docs', icon: BookOpen },
]

export function Sidebar() {
    return (
        <div className="flex h-full w-64 flex-col border-r bg-background">
            {/* Logo */}
            <div className="flex h-14 items-center border-b px-4">
                <span className="text-lg font-semibold">SMS Relay</span>
                <span className="ml-2 rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                    Dev
                </span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 p-4">
                {navigation.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.href}
                        end={item.href === '/dashboard'}
                        className={({ isActive }) =>
                            cn(
                                'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-secondary text-secondary-foreground'
                                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                            )
                        }
                    >
                        <item.icon className="h-4 w-4" />
                        {item.name}
                    </NavLink>
                ))}
            </nav>

            {/* Dev Warning Banner */}
            <div className="border-t p-4">
                <div className="flex items-start gap-2 rounded-md bg-warning/10 p-3 text-xs text-warning-foreground">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <div>
                        <p className="font-medium">Development Only</p>
                        <p className="mt-1 text-muted-foreground">
                            Not for production SMS delivery.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
