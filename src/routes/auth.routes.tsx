import { LoginPage } from '@/pages/auth/login'
import { SignupPage } from '@/pages/auth/signup'

export const authRoutes = [
    {
        path: '/login',
        element: <LoginPage />,
    },
    {
        path: '/signup',
        element: <SignupPage />,
    },
]
