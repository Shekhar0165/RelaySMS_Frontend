import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useToast } from '@/hooks/use-toast'
import { authApi } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
import { Loader2, ArrowLeft, CheckCircle } from 'lucide-react'

type Step = 'email' | 'otp' | 'password' | 'success'

export function ForgotPasswordPage() {
    const [step, setStep] = useState<Step>('email')
    const [email, setEmail] = useState('')
    const [otp, setOtp] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const { toast } = useToast()
    const navigate = useNavigate()

    const handleSendOtp = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            await authApi.forgotPassword(email)
            toast({
                title: 'Reset code sent',
                description: 'Check your email for the reset code',
            })
            setStep('otp')
        } catch (error) {
            toast({
                title: 'Error',
                description: error instanceof Error ? error.message : 'Failed to send reset code',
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

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault()

        if (newPassword !== confirmPassword) {
            toast({
                title: 'Passwords do not match',
                description: 'Please make sure both passwords are the same',
                variant: 'destructive',
            })
            return
        }

        setIsLoading(true)

        try {
            await authApi.resetPassword(email, otp, newPassword)
            setStep('success')
        } catch (error) {
            toast({
                title: 'Reset failed',
                description: error instanceof Error ? error.message : 'Invalid or expired code',
                variant: 'destructive',
            })
            setStep('otp')
            setOtp('')
        } finally {
            setIsLoading(false)
        }
    }

    const handleResendOtp = async () => {
        setIsLoading(true)
        try {
            await authApi.forgotPassword(email)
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
            <Card className="w-full max-w-md">
                <CardHeader className="space-y-1">
                    {step !== 'email' && step !== 'success' && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="absolute left-4 top-4"
                            onClick={() => setStep(step === 'password' ? 'otp' : 'email')}
                        >
                            <ArrowLeft className="h-4 w-4 mr-1" />
                            Back
                        </Button>
                    )}
                    <CardTitle className="text-2xl">
                        {step === 'email' && 'Forgot password'}
                        {step === 'otp' && 'Enter code'}
                        {step === 'password' && 'New password'}
                        {step === 'success' && 'Password reset'}
                    </CardTitle>
                    <CardDescription>
                        {step === 'email' && 'Enter your email to receive a reset code'}
                        {step === 'otp' && `Enter the code sent to ${email}`}
                        {step === 'password' && 'Create your new password'}
                        {step === 'success' && 'Your password has been reset successfully'}
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                    {step === 'email' && (
                        <form onSubmit={handleSendOtp} className="space-y-4">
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
                            <Button type="submit" className="w-full" disabled={isLoading}>
                                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Send Reset Code
                            </Button>
                        </form>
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
                        <form onSubmit={handleResetPassword} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="newPassword">New Password</Label>
                                <Input
                                    id="newPassword"
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    required
                                    minLength={8}
                                    disabled={isLoading}
                                />
                                <p className="text-xs text-muted-foreground">
                                    Minimum 8 characters
                                </p>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword">Confirm Password</Label>
                                <Input
                                    id="confirmPassword"
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                    minLength={8}
                                    disabled={isLoading}
                                />
                            </div>
                            <Button
                                type="submit"
                                className="w-full"
                                disabled={isLoading || newPassword.length < 8 || newPassword !== confirmPassword}
                            >
                                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Reset Password
                            </Button>
                        </form>
                    )}

                    {step === 'success' && (
                        <div className="flex flex-col items-center space-y-4">
                            <CheckCircle className="h-16 w-16 text-green-500" />
                            <Button onClick={() => navigate('/login')} className="w-full">
                                Back to Login
                            </Button>
                        </div>
                    )}
                </CardContent>

                {step === 'email' && (
                    <CardFooter>
                        <p className="text-center text-sm text-muted-foreground w-full">
                            Remember your password?{' '}
                            <Link
                                to="/login"
                                className="font-medium text-primary underline-offset-4 hover:underline"
                            >
                                Sign in
                            </Link>
                        </p>
                    </CardFooter>
                )}
            </Card>
        </div>
    )
}
