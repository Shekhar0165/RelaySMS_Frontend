import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/use-auth'
import { useToast } from '@/hooks/use-toast'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { AlertTriangle, Loader2 } from 'lucide-react'

export function SignupPage() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [accepted, setAccepted] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const { signup } = useAuth()
    const { toast } = useToast()
    const navigate = useNavigate()

    const handleSubmit = async (e: React.FormEvent) => {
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
            await signup(name, email, password)
            toast({
                title: 'Account created',
                description: 'Please sign in with your credentials',
            })
            navigate('/login')
        } catch (error) {
            toast({
                title: 'Signup failed',
                description:
                    error instanceof Error ? error.message : 'Failed to create account',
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
                    <div className="flex items-center gap-2">
                        <CardTitle className="text-2xl">Create account</CardTitle>
                    </div>
                    <CardDescription>
                        Get started with SMS Relay Dev Tool
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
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
                        <div className="flex items-start space-x-2">
                            <Checkbox
                                id="terms"
                                checked={accepted}
                                onCheckedChange={(checked) => setAccepted(checked === true)}
                                disabled={isLoading}
                            />
                            <label
                                htmlFor="terms"
                                className="text-sm leading-none text-muted-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                                I understand this is a development tool and not for production
                                SMS delivery
                            </label>
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-4">
                        <Button type="submit" className="w-full" disabled={isLoading || !accepted}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Create account
                        </Button>
                        <p className="text-center text-sm text-muted-foreground">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="font-medium text-primary underline-offset-4 hover:underline"
                            >
                                Sign in
                            </Link>
                        </p>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}
