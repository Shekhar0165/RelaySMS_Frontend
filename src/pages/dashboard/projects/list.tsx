import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProjects, useCreateProject } from '@/hooks/use-projects'
import { useToast } from '@/hooks/use-toast'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Plus, Loader2, ChevronRight } from 'lucide-react'

export function ProjectsListPage() {
    const { data: projects, isLoading } = useProjects()
    const createProject = useCreateProject()
    const { toast } = useToast()
    const navigate = useNavigate()
    const [dialogOpen, setDialogOpen] = useState(false)
    const [newProjectName, setNewProjectName] = useState('')

    const handleCreateProject = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!newProjectName.trim()) {
            toast({
                title: 'Error',
                description: 'Project name is required',
                variant: 'destructive',
            })
            return
        }

        try {
            await createProject.mutateAsync({ name: newProjectName })
            toast({
                title: 'Project created',
                description: `"${newProjectName}" has been created`,
            })
            setNewProjectName('')
            setDialogOpen(false)
        } catch (error) {
            toast({
                title: 'Error',
                description:
                    error instanceof Error ? error.message : 'Failed to create project',
                variant: 'destructive',
            })
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold">Projects</h1>
                    <p className="text-muted-foreground">Manage your SMS projects</p>
                </div>

                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            New Project
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <form onSubmit={handleCreateProject}>
                            <DialogHeader>
                                <DialogTitle>Create project</DialogTitle>
                                <DialogDescription>
                                    Create a new project to organize your SMS operations
                                </DialogDescription>
                            </DialogHeader>
                            <div className="py-4">
                                <Label htmlFor="name">Project name</Label>
                                <Input
                                    id="name"
                                    value={newProjectName}
                                    onChange={(e) => setNewProjectName(e.target.value)}
                                    placeholder="My SMS Project"
                                    className="mt-2"
                                    disabled={createProject.isPending}
                                />
                            </div>
                            <DialogFooter>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setDialogOpen(false)}
                                    disabled={createProject.isPending}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={createProject.isPending}>
                                    {createProject.isPending && (
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    )}
                                    Create
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Projects</CardTitle>
                    <CardDescription>
                        Click on a project to view details and manage settings
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="space-y-3">
                            {[...Array(3)].map((_, i) => (
                                <Skeleton key={i} className="h-12 w-full" />
                            ))}
                        </div>
                    ) : projects?.length === 0 ? (
                        <div className="py-8 text-center text-muted-foreground">
                            No projects yet. Create your first project to get started.
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Rate Limit</TableHead>
                                    <TableHead>Devices</TableHead>
                                    <TableHead className="w-12"></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {projects?.map((project) => (
                                    <TableRow
                                        key={project.id}
                                        className="cursor-pointer"
                                        onClick={() =>
                                            navigate(`/dashboard/projects/${project.id}/api-keys`)
                                        }
                                    >
                                        <TableCell className="font-medium">
                                            {project.name}
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={
                                                    project.status === 'active' ? 'success' : 'destructive'
                                                }
                                            >
                                                {project.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">
                                            {project.perMinuteSmsLimit}/min,{' '}
                                            {project.dailySmsLimit}/day
                                        </TableCell>
                                        <TableCell>{project.deviceCount}</TableCell>
                                        <TableCell>
                                            <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
