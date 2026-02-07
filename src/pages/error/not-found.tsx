import { Link } from 'react-router-dom'
import { Home, ArrowLeft, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function NotFound() {
    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center animate-fadeIn">
            <div className="relative mb-8">
                {/* Decorative elements */}
                <div className="absolute -inset-10 bg-accent/20 rounded-full blur-3xl -z-10 animate-pulse-subtle" />
                <h1 className="text-9xl font-black tracking-tighter text-gradient opacity-20 select-none">404</h1>
                <div className="absolute inset-0 flex items-center justify-center">
                    <Search className="h-16 w-16 text-accent animate-bounce" />
                </div>
            </div>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
                Page not found
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-md mx-auto">
                Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
                <Button asChild size="lg" className="bg-accent hover:bg-accent-hover text-accent-foreground shadow-lg shadow-accent/20 px-8">
                    <Link to="/">
                        <Home className="mr-2 h-5 w-5" />
                        Back to Home
                    </Link>
                </Button>
                <Button
                    variant="outline"
                    size="lg"
                    onClick={() => window.history.back()}
                    className="px-8 border-2 border-border-subtle hover:bg-accent/5"
                >
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    Go Back
                </Button>
            </div>

            {/* Subtle background pattern */}
            <div className="fixed inset-0 -z-20 opacity-30 pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-3xl" />
            </div>
        </div>
    )
}
