import { Navigate } from 'react-router-dom'
import { ProtectedRoute } from '@/components/layout/protected-route'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { OverviewPage } from '@/pages/dashboard/overview'
import { ProjectsListPage } from '@/pages/dashboard/projects/list'
import { ProjectDetailLayout } from '@/pages/dashboard/projects/detail/layout'
import { ApiKeysPage } from '@/pages/dashboard/projects/detail/api-keys'
import { DevicesPage } from '@/pages/dashboard/projects/detail/devices'
import { LimitsPage } from '@/pages/dashboard/projects/detail/limits'
import { DangerPage } from '@/pages/dashboard/projects/detail/danger'
import { SendSmsPage } from '@/pages/dashboard/sms/send'
import { SmsLogsPage } from '@/pages/dashboard/sms/logs'
import { DocsPage } from '@/pages/docs'

export const dashboardRoutes = [
    {
        path: '/dashboard',
        element: (
            <ProtectedRoute>
                <DashboardLayout />
            </ProtectedRoute>
        ),
        children: [
            {
                index: true,
                element: <OverviewPage />,
            },
            {
                path: 'projects',
                element: <ProjectsListPage />,
            },
            {
                path: 'projects/:id',
                element: <ProjectDetailLayout />,
                children: [
                    {
                        index: true,
                        element: <Navigate to="api-keys" replace />,
                    },
                    {
                        path: 'api-keys',
                        element: <ApiKeysPage />,
                    },
                    {
                        path: 'devices',
                        element: <DevicesPage />,
                    },
                    {
                        path: 'limits',
                        element: <LimitsPage />,
                    },
                    {
                        path: 'danger',
                        element: <DangerPage />,
                    },
                ],
            },
            {
                path: 'sms/send',
                element: <SendSmsPage />,
            },
            {
                path: 'sms/logs',
                element: <SmsLogsPage />,
            },
        ],
    },
    {
        path: '/docs',
        element: (
            <ProtectedRoute>
                <DashboardLayout />
            </ProtectedRoute>
        ),
        children: [
            {
                index: true,
                element: <DocsPage />,
            },
        ],
    },
]
