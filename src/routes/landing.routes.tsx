import { LandingPage } from '@/pages/landing/landing-page'
import { PrivacyPolicyPage } from '@/pages/landing/privacy-policy'
import { TermsConditionsPage } from '@/pages/landing/terms-conditions'
import { AboutPage } from '@/pages/landing/about'
import { DocsPage } from '@/pages/docs'

export const landingRoutes = [
    {
        path: '/',
        element: <LandingPage />,
    },
    {
        path: '/privacy',
        element: <PrivacyPolicyPage />,
    },
    {
        path: '/terms',
        element: <TermsConditionsPage />,
    },
    {
        path: '/about',
        element: <AboutPage />,
    },
    {
        path: '/docs',
        element: <DocsPage />,
    },
]
