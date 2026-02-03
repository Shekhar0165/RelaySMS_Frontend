import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/hooks/use-theme'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ThemeToggleProps {
    className?: string
    variant?: 'ghost' | 'outline' | 'default'
    size?: 'default' | 'sm' | 'lg' | 'icon'
}

export function ThemeToggle({
    className,
    variant = 'ghost',
    size = 'icon'
}: ThemeToggleProps) {
    const { toggleTheme, isDark } = useTheme()

    return (
        <Button
            variant={variant}
            size={size}
            onClick={toggleTheme}
            className={cn(
                'relative overflow-hidden transition-all duration-300',
                className
            )}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
            <Sun
                className={cn(
                    'h-[1.2rem] w-[1.2rem] transition-all duration-300',
                    isDark
                        ? 'rotate-90 scale-0 opacity-0'
                        : 'rotate-0 scale-100 opacity-100'
                )}
            />
            <Moon
                className={cn(
                    'absolute h-[1.2rem] w-[1.2rem] transition-all duration-300',
                    isDark
                        ? 'rotate-0 scale-100 opacity-100'
                        : '-rotate-90 scale-0 opacity-0'
                )}
            />
            <span className="sr-only">Toggle theme</span>
        </Button>
    )
}
