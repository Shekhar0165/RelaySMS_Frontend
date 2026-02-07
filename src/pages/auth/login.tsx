import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom'
import { useAuth } from '@/hooks/use-auth'
import { useToast } from '@/hooks/use-toast'
import { authApi } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { AlertTriangle, Loader2, Github } from 'lucide-react'

// Google icon component
const GoogleIcon = () => (
    <svg className="h-4 w-4" viewBox="0 0 24 24">
        <path
            fill="currentColor"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
            fill="currentColor"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
            fill="currentColor"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        />
        <path
            fill="currentColor"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        />
    </svg>
)

export function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [isGoogleLoading, setIsGoogleLoading] = useState(false)
    const [isGithubLoading, setIsGithubLoading] = useState(false)
    const { login, googleAuth, githubAuth } = useAuth()
    const { toast } = useToast()
    const navigate = useNavigate()
    const location = useLocation()
    const [searchParams] = useSearchParams()

    const from = location.state?.from?.pathname || '/dashboard'

    // Handle OAuth callbacks
    useEffect(() => {
        const code = searchParams.get('code')
        if (!code) return

        const provider = sessionStorage.getItem('oauth_provider')

        if (provider === 'google' && !isGoogleLoading) {
            handleGoogleCallback(code)
        } else if (provider === 'github' && !isGithubLoading) {
            handleGithubCallback(code)
        } else if (code && !isGithubLoading && !isGoogleLoading) {
            // Fallback for when provider isn't in session
            handleGithubCallback(code)
        }
    }, [searchParams])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            await login(email, password)
            navigate(from, { replace: true })
        } catch (error) {
            toast({
                title: 'Login failed',
                description:
                    error instanceof Error ? error.message : 'Invalid credentials',
                variant: 'destructive',
            })
        } finally {
            setIsLoading(false)
        }
    }

    const handleGoogleLogin = async () => {
        setIsGoogleLoading(true)
        try {
            const response = await authApi.getGoogleAuthUrl()
            // Store provider to handle callback correctly
            sessionStorage.setItem('oauth_provider', 'google')
            // Redirect to Google
            window.location.href = response.data.url
        } catch (error) {
            toast({
                title: 'Google login failed',
                description: error instanceof Error ? error.message : 'Please try again',
                variant: 'destructive',
            })
            setIsGoogleLoading(false)
        }
    }

    const handleGoogleCallback = async (code: string) => {
        setIsGoogleLoading(true)
        try {
            await googleAuth(code)
            toast({
                title: 'Welcome!',
                description: 'Successfully logged in with Google',
            })
            sessionStorage.removeItem('oauth_provider')
            navigate(from, { replace: true })
        } catch (error) {
            toast({
                title: 'Google login failed',
                description: error instanceof Error ? error.message : 'Please try again',
                variant: 'destructive',
            })
        } finally {
            setIsGoogleLoading(false)
        }
    }

    const handleGithubLogin = async () => {
        setIsGithubLoading(true)
        try {
            const response = await authApi.getGithubAuthUrl()
            // Store provider to handle callback correctly
            sessionStorage.setItem('oauth_provider', 'github')
            // Store state for CSRF protection
            sessionStorage.setItem('github_oauth_state', response.data.state)
            // Redirect to GitHub
            window.location.href = response.data.url
        } catch (error) {
            toast({
                title: 'GitHub login failed',
                description: error instanceof Error ? error.message : 'Please try again',
                variant: 'destructive',
            })
            setIsGithubLoading(false)
        }
    }

    const handleGithubCallback = async (code: string) => {
        setIsGithubLoading(true)
        try {
            await githubAuth(code)
            toast({
                title: 'Welcome!',
                description: 'Successfully logged in with GitHub',
            })
            sessionStorage.removeItem('oauth_provider')
            navigate(from, { replace: true })
        } catch (error) {
            toast({
                title: 'GitHub login failed',
                description: error instanceof Error ? error.message : 'Please try again',
                variant: 'destructive',
            })
        } finally {
            setIsGithubLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-muted/30 p-4">
            {/* Dev Warning Banner */}
            <div className="mb-6 flex items-center gap-2 rounded-md bg-warning/10 px-4 py-2 text-sm text-warning-foreground">
                <AlertTriangle className="h-4 w-4" />
                <span>Development and testing use only. Not a production SMS gateway.</span>
            </div>

            <Card className="w-full max-w-md">
                <CardHeader className="space-y-1">
                    <div className="flex items-center gap-2">
                        <CardTitle className="text-2xl">SMS Relay</CardTitle>
                        <span className="rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                            Dev
                        </span>
                    </div>
                    <CardDescription>
                        Enter your credentials to access the dashboard
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                    {/* Social Login Buttons */}
                    <div className="grid grid-cols-2 gap-4">
                        <Button
                            variant="outline"
                            onClick={handleGoogleLogin}
                            disabled={isGoogleLoading || isLoading}
                        >
                            {isGoogleLoading ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <GoogleIcon />
                            )}
                            <span className="ml-2">Google</span>
                        </Button>
                        <Button
                            variant="outline"
                            onClick={handleGithubLogin}
                            disabled={isGithubLoading || isLoading}
                        >
                            {isGithubLoading ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <Github className="h-4 w-4" />
                            )}
                            <span className="ml-2">GitHub</span>
                        </Button>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <Separator className="w-full" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-card px-2 text-muted-foreground">
                                Or continue with email
                            </span>
                        </div>
                    </div>

                    {/* Email/Password Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="developer@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                disabled={isLoading}
                            />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password">Password</Label>
                                <Link
                                    to="/forgot-password"
                                    className="text-xs text-primary hover:underline"
                                >
                                    Forgot password?
                                </Link>
                            </div>
                            <Input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                disabled={isLoading}
                            />
                        </div>
                        <Button type="submit" className="w-full" disabled={isLoading}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Sign in
                        </Button>
                    </form>
                </CardContent>

                <CardFooter>
                    <p className="text-center text-sm text-muted-foreground w-full">
                        Don't have an account?{' '}
                        <Link
                            to="/signup"
                            className="font-medium text-primary underline-offset-4 hover:underline"
                        >
                            Sign up
                        </Link>
                    </p>
                </CardFooter>
            </Card>
        </div>
    )
}
