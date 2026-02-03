import { useNavigate } from 'react-router-dom'
import { LogOut, User, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/hooks/use-auth'
import { useToast } from '@/hooks/use-toast'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { Link } from 'react-router-dom'

export function Header() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const { toast } = useToast()

    const handleLogout = async () => {
        try {
            await logout()
            navigate('/login')
        } catch (error) {
            toast({
                title: 'Error',
                description: error instanceof Error ? error.message : 'Failed to logout',
                variant: 'destructive',
            })
        }
    }

    return (
        <header className="flex h-14 items-center justify-between border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-6">
            {/* Left side - Home link */}
            <Button variant="ghost" size="sm" asChild className="gap-2 text-muted-foreground">
                <Link to="/">
                    <Home className="h-4 w-4" />
                    <span className="hidden sm:inline">Home</span>
                </Link>
            </Button>

            {/* Right side - theme toggle and user menu */}
            <div className="flex items-center gap-2">
                <ThemeToggle />

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="gap-2">
                            <User className="h-4 w-4" />
                            <span className="text-sm hidden sm:inline">{user?.name || user?.email}</span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                        <DropdownMenuLabel>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">{user?.name}</p>
                                <p className="text-xs text-muted-foreground">{user?.email}</p>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                            <LogOut className="mr-2 h-4 w-4" />
                            Logout
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    )
}
