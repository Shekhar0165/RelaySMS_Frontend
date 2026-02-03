import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useToast } from '@/hooks/use-toast'
import { authApi } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from "@/components/ui/input-otp"
import { AlertTriangle, Loader2, Github, ArrowLeft, Mail } from 'lucide-react'

// Google icon component
const GoogleIcon = () => (
    <svg className="h-4 w-4" viewBox="0 0 24 24">
        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
)

type Step = 'info' | 'otp' | 'password'

export function SignupPage() {
    const [step, setStep] = useState<Step>('info')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [otp, setOtp] = useState('')
    const [accepted, setAccepted] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const { toast } = useToast()
    const navigate = useNavigate()

    const handleInitiateSignup = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!accepted) {
            toast({
                title: 'Terms required',
                description: 'You must accept the terms to continue',
                variant: 'destructive',
            })
            return
        }

        setIsLoading(true)

        try {
            await authApi.initiateSignup(email, name)
            toast({
                title: 'Verification code sent',
                description: `Check your email at ${email}`,
            })
            setStep('otp')
        } catch (error) {
            toast({
                title: 'Signup failed',
                description: error instanceof Error ? error.message : 'Failed to send verification code',
                variant: 'destructive',
            })
        } finally {
            setIsLoading(false)
        }
    }

    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault()

        if (otp.length !== 6) {
            toast({
                title: 'Invalid code',
                description: 'Please enter the 6-digit code',
                variant: 'destructive',
            })
            return
        }

        setStep('password')
    }

    const handleCompleteSignup = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            await authApi.verifyOtpAndSignup(email, otp, password)
            toast({
                title: 'Account created!',
                description: 'Welcome to SMS Relay',
            })
            navigate('/dashboard')
        } catch (error) {
            toast({
                title: 'Verification failed',
                description: error instanceof Error ? error.message : 'Invalid or expired code',
                variant: 'destructive',
            })
            setStep('otp')
            setOtp('')
        } finally {
            setIsLoading(false)
        }
    }

    const handleGithubSignup = async () => {
        setIsLoading(true)
        try {
            const response = await authApi.getGithubAuthUrl()
            sessionStorage.setItem('github_oauth_state', response.data.state)
            window.location.href = response.data.url
        } catch (error) {
            toast({
                title: 'GitHub signup failed',
                description: error instanceof Error ? error.message : 'Please try again',
                variant: 'destructive',
            })
            setIsLoading(false)
        }
    }

    const handleResendOtp = async () => {
        setIsLoading(true)
        try {
            await authApi.initiateSignup(email, name)
            toast({
                title: 'Code resent',
                description: 'Check your email for the new code',
            })
        } catch (error) {
            toast({
                title: 'Failed to resend',
                description: 'Please try again',
                variant: 'destructive',
            })
        } finally {
            setIsLoading(false)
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
                    {step !== 'info' && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="absolute left-4 top-4"
                            onClick={() => setStep(step === 'password' ? 'otp' : 'info')}
                        >
                            <ArrowLeft className="h-4 w-4 mr-1" />
                            Back
                        </Button>
                    )}
                    <CardTitle className="text-2xl">
                        {step === 'info' && 'Create account'}
                        {step === 'otp' && 'Verify email'}
                        {step === 'password' && 'Set password'}
                    </CardTitle>
                    <CardDescription>
                        {step === 'info' && 'Get started with SMS Relay Dev Tool'}
                        {step === 'otp' && `Enter the code sent to ${email}`}
                        {step === 'password' && 'Create a secure password'}
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                    {step === 'info' && (
                        <>
                            {/* Social Signup */}
                            <div className="grid grid-cols-2 gap-4">
                                <Button variant="outline" disabled={isLoading}>
                                    <GoogleIcon />
                                    <span className="ml-2">Google</span>
                                </Button>
                                <Button variant="outline" onClick={handleGithubSignup} disabled={isLoading}>
                                    {isLoading ? (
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

                            <form onSubmit={handleInitiateSignup} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Name</Label>
                                    <Input
                                        id="name"
                                        type="text"
                                        placeholder="Your name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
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
                                <div className="flex items-start space-x-2">
                                    <Checkbox
                                        id="terms"
                                        checked={accepted}
                                        onCheckedChange={(checked) => setAccepted(checked === true)}
                                        disabled={isLoading}
                                    />
                                    <label
                                        htmlFor="terms"
                                        className="text-sm leading-none text-muted-foreground"
                                    >
                                        I understand this is a development tool and not for production SMS delivery
                                    </label>
                                </div>
                                <Button type="submit" className="w-full" disabled={isLoading || !accepted}>
                                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    <Mail className="mr-2 h-4 w-4" />
                                    Continue with Email
                                </Button>
                            </form>
                        </>
                    )}

                    {step === 'otp' && (
                        <form onSubmit={handleVerifyOtp} className="space-y-6">
                            <div className="flex justify-center">
                                <InputOTP
                                    maxLength={6}
                                    value={otp}
                                    onChange={(value: string) => setOtp(value)}
                                >
                                    <InputOTPGroup>
                                        <InputOTPSlot index={0} />
                                        <InputOTPSlot index={1} />
                                        <InputOTPSlot index={2} />
                                        <InputOTPSlot index={3} />
                                        <InputOTPSlot index={4} />
                                        <InputOTPSlot index={5} />
                                    </InputOTPGroup>
                                </InputOTP>
                            </div>

                            <Button type="submit" className="w-full" disabled={otp.length !== 6}>
                                Verify Code
                            </Button>

                            <p className="text-center text-sm text-muted-foreground">
                                Didn't receive the code?{' '}
                                <button
                                    type="button"
                                    onClick={handleResendOtp}
                                    className="text-primary hover:underline"
                                    disabled={isLoading}
                                >
                                    Resend
                                </button>
                            </p>
                        </form>
                    )}

                    {step === 'password' && (
                        <form onSubmit={handleCompleteSignup} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    minLength={8}
                                    disabled={isLoading}
                                />
                                <p className="text-xs text-muted-foreground">
                                    Minimum 8 characters
                                </p>
                            </div>
                            <Button type="submit" className="w-full" disabled={isLoading || password.length < 8}>
                                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Create Account
                            </Button>
                        </form>
                    )}
                </CardContent>

                <CardFooter>
                    <p className="text-center text-sm text-muted-foreground w-full">
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="font-medium text-primary underline-offset-4 hover:underline"
                        >
                            Sign in
                        </Link>
                    </p>
                </CardFooter>
            </Card>
        </div>
    )
}
