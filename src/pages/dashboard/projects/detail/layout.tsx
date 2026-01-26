import { NavLink, Outlet, useParams } from 'react-router-dom'
import { useProject } from '@/hooks/use-projects'
import { cn } from '@/lib/utils'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { Key, Smartphone, Gauge, AlertTriangle, ChevronLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

const tabs = [
    { name: 'API Keys', href: 'api-keys', icon: Key },
    { name: 'Devices', href: 'devices', icon: Smartphone },
    { name: 'Limits', href: 'limits', icon: Gauge },
    { name: 'Danger Zone', href: 'danger', icon: AlertTriangle },
]

export function ProjectDetailLayout() {
    const { id } = useParams<{ id: string }>()
    const { data: project, isLoading } = useProject(id!)

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link
                    to="/dashboard/projects"
                    className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                >
                    <ChevronLeft className="h-4 w-4" />
                    Projects
                </Link>
            </div>

            <div className="flex items-center gap-3">
                {isLoading ? (
                    <>
                        <Skeleton className="h-8 w-48" />
                        <Skeleton className="h-6 w-16" />
                    </>
                ) : (
                    <>
                        <h1 className="text-2xl font-semibold">{project?.name}</h1>
                        <Badge
                            variant={project?.status === 'active' ? 'success' : 'destructive'}
                        >
                            {project?.status}
                        </Badge>
                    </>
                )}
            </div>

            {/* Tabs */}
            <div className="border-b">
                <nav className="-mb-px flex space-x-6">
                    {tabs.map((tab) => (
                        <NavLink
                            key={tab.name}
                            to={tab.href}
                            className={({ isActive }) =>
                                cn(
                                    'flex items-center gap-2 border-b-2 py-3 text-sm font-medium transition-colors',
                                    isActive
                                        ? 'border-primary text-foreground'
                                        : 'border-transparent text-muted-foreground hover:border-muted-foreground/50 hover:text-foreground'
                                )
                            }
                        >
                            <tab.icon className="h-4 w-4" />
                            {tab.name}
                        </NavLink>
                    ))}
                </nav>
            </div>

            {/* Tab Content */}
            <Outlet />
        </div>
    )
}
