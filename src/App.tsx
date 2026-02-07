import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@/lib/query-client'
import { AuthProvider } from '@/hooks/use-auth'
import { Toaster } from '@/components/ui/toaster'
import { authRoutes } from '@/routes/auth.routes'
import { dashboardRoutes } from '@/routes/dashboard.routes'
import { landingRoutes } from '@/routes/landing.routes'
import { NotFound } from '@/pages/error/not-found'

// Root layout that wraps all routes with providers
function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Outlet />
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  )
}

// Combine all routes under the root layout
const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      ...landingRoutes,
      ...authRoutes,
      ...dashboardRoutes,
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
