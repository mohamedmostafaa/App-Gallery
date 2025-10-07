'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, LogOut, Plus, CreditCard as Edit, Trash2 } from 'lucide-react';
import { supabase, Project, Contributor } from '@/lib/supabase';
import { signIn, signOut, getCurrentUser } from '@/lib/auth';
import { getProjects, getContributors, createProject, updateProject, deleteProject, createContributor, updateContributor, deleteContributor } from '@/lib/api';
import ProjectForm from '@/components/admin/project-form';
import ContributorForm from '@/components/admin/contributor-form';
import PendingProjects from '@/components/admin/pending-projects';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function AdminPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [projects, setProjects] = useState<Project[]>([]);
  const [contributors, setContributors] = useState<Contributor[]>([]);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingContributor, setEditingContributor] = useState<Contributor | null>(null);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [showContributorForm, setShowContributorForm] = useState(false);
  const [deletingProject, setDeletingProject] = useState<string | null>(null);
  const [deletingContributor, setDeletingContributor] = useState<string | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { user: currentUser } = await getCurrentUser();
    setUser(currentUser);
    if (currentUser) {
      loadData();
    }
    setLoading(false);
  };

  const loadData = async () => {
    try {
      const [projectsData, contributorsData] = await Promise.all([
        getProjects(),
        getContributors(),
      ]);
      setProjects(projectsData);
      setContributors(contributorsData);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load data',
        variant: 'destructive',
      });
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setSigningIn(true);
    try {
      const { data, error } = await signIn(email, password);
      if (error) throw error;
      setUser(data.user);
      loadData();
      toast({
        title: 'Success',
        description: 'Signed in successfully',
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to sign in',
        variant: 'destructive',
      });
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    setUser(null);
    toast({
      title: 'Success',
      description: 'Signed out successfully',
    });
  };

  const handleCreateProject = async (data: any, techStack: string[], features: string[], contributorIds: string[]) => {
    try {
      await createProject(
        {
          name: data.name,
          description: data.description,
          short_description: data.short_description,
          image: data.image,
          tech_stack: techStack,
          features: features,
          github_link: data.github_link || null,
          demo_link: data.demo_link || null,
          download_link: data.download_link || null,
        },
        contributorIds,
        true
      );
      toast({
        title: 'Success',
        description: 'Project created successfully',
      });
      setShowProjectForm(false);
      loadData();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to create project',
        variant: 'destructive',
      });
    }
  };

  const handleUpdateProject = async (data: any, techStack: string[], features: string[], contributorIds: string[]) => {
    if (!editingProject) return;
    try {
      await updateProject(
        editingProject.id,
        {
          name: data.name,
          description: data.description,
          short_description: data.short_description,
          image: data.image,
          tech_stack: techStack,
          features: features,
          github_link: data.github_link || null,
          demo_link: data.demo_link || null,
          download_link: data.download_link || null,
        },
        contributorIds
      );
      toast({
        title: 'Success',
        description: 'Project updated successfully',
      });
      setEditingProject(null);
      setShowProjectForm(false);
      loadData();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to update project',
        variant: 'destructive',
      });
    }
  };

  const handleDeleteProject = async (id: string) => {
    try {
      await deleteProject(id);
      toast({
        title: 'Success',
        description: 'Project deleted successfully',
      });
      setDeletingProject(null);
      loadData();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to delete project',
        variant: 'destructive',
      });
    }
  };

  const handleCreateContributor = async (data: any) => {
    try {
      await createContributor({
        name: data.name,
        avatar: data.avatar,
        role: data.role,
        profile_link: data.profile_link || null,
      });
      toast({
        title: 'Success',
        description: 'Contributor added successfully',
      });
      setShowContributorForm(false);
      loadData();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to add contributor',
        variant: 'destructive',
      });
    }
  };

  const handleUpdateContributor = async (data: any) => {
    if (!editingContributor) return;
    try {
      await updateContributor(editingContributor.id, {
        name: data.name,
        avatar: data.avatar,
        role: data.role,
        profile_link: data.profile_link || null,
      });
      toast({
        title: 'Success',
        description: 'Contributor updated successfully',
      });
      setEditingContributor(null);
      setShowContributorForm(false);
      loadData();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to update contributor',
        variant: 'destructive',
      });
    }
  };

  const handleDeleteContributor = async (id: string) => {
    try {
      await deleteContributor(id);
      toast({
        title: 'Success',
        description: 'Contributor deleted successfully',
      });
      setDeletingContributor(null);
      loadData();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to delete contributor',
        variant: 'destructive',
      });
    }
  };

  const handleApproveProject = async (id: string) => {
    try {
      await updateProject(id, {
        status: 'approved',
        approved_at: new Date().toISOString(),
      });
      toast({
        title: 'Success',
        description: 'Project approved and published!',
      });
      loadData();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to approve project',
        variant: 'destructive',
      });
    }
  };

  const handleRejectProject = async (id: string) => {
    try {
      await updateProject(id, {
        status: 'rejected',
      });
      toast({
        title: 'Success',
        description: 'Project rejected',
      });
      loadData();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to reject project',
        variant: 'destructive',
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-black">
        <nav className="border-b border-gray-800 bg-black/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-cyan-500" />
                <span className="text-xl font-bold text-white">Makerz Academy</span>
              </Link>
              <div className="flex gap-4">
                <Link href="/projects">
                  <Button variant="ghost" className="text-white hover:text-cyan-500">
                    Projects
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <div className="flex items-center justify-center px-4 py-20">
          <Card className="bg-gray-900 border-gray-800 w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-white">Admin Login</CardTitle>
              <CardDescription className="text-gray-400">
                Sign in to manage projects and contributors
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSignIn} className="space-y-4">
                <div>
                  <Label htmlFor="email" className="text-white">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-gray-800 border-gray-700 text-white mt-2"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="password" className="text-white">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-gray-800 border-gray-700 text-white mt-2"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  disabled={signingIn}
                  className="w-full bg-cyan-500 hover:bg-cyan-600 text-white"
                >
                  {signingIn ? 'Signing in...' : 'Sign In'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <nav className="border-b border-gray-800 bg-black/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-cyan-500" />
              <span className="text-xl font-bold text-white">Makerz Academy</span>
            </Link>
            <div className="flex gap-4 items-center">
              <Link href="/projects">
                <Button variant="ghost" className="text-white hover:text-cyan-500">
                  Projects
                </Button>
              </Link>
              <Button
                variant="outline"
                onClick={handleSignOut}
                className="border-gray-700 text-white hover:bg-gray-800"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-white mb-8">Admin Dashboard</h1>

        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList className="bg-gray-900 border border-gray-800">
            <TabsTrigger value="pending" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white">
              Pending Approval ({projects.filter(p => p.status === 'pending').length})
            </TabsTrigger>
            <TabsTrigger value="projects" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white">
              Projects
            </TabsTrigger>
            <TabsTrigger value="contributors" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white">
              Contributors
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-6">
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-white mb-2">Projects Awaiting Approval</h2>
              <p className="text-gray-400">Review and approve projects submitted by community members</p>
            </div>
            <PendingProjects
              projects={projects}
              onApprove={handleApproveProject}
              onReject={handleRejectProject}
            />
          </TabsContent>

          <TabsContent value="projects" className="space-y-6">
            {!showProjectForm ? (
              <>
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-white">Manage Projects</h2>
                  <Button
                    onClick={() => {
                      setEditingProject(null);
                      setShowProjectForm(true);
                    }}
                    className="bg-cyan-500 hover:bg-cyan-600"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Project
                  </Button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {projects.map((project) => (
                    <Card key={project.id} className="bg-gray-900 border-gray-800">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <CardTitle className="text-white">{project.name}</CardTitle>
                          <div className="flex gap-2">
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => {
                                setEditingProject(project);
                                setShowProjectForm(true);
                              }}
                              className="text-cyan-500 hover:text-cyan-400"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => setDeletingProject(project.id)}
                              className="text-red-500 hover:text-red-400"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <CardDescription className="text-gray-400">
                          {project.short_description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {project.tech_stack.slice(0, 3).map((tech) => (
                            <Badge key={tech} variant="outline" className="border-cyan-500 text-cyan-500">
                              {tech}
                            </Badge>
                          ))}
                          {project.tech_stack.length > 3 && (
                            <Badge variant="outline" className="border-gray-700 text-gray-400">
                              +{project.tech_stack.length - 3}
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            ) : (
              <ProjectForm
                project={editingProject || undefined}
                contributors={contributors}
                selectedContributors={editingProject ? [] : []}
                onSubmit={editingProject ? handleUpdateProject : handleCreateProject}
                onCancel={() => {
                  setShowProjectForm(false);
                  setEditingProject(null);
                }}
              />
            )}
          </TabsContent>

          <TabsContent value="contributors" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Manage Contributors</h2>
              <Button
                onClick={() => {
                  setEditingContributor(null);
                  setShowContributorForm(true);
                }}
                className="bg-cyan-500 hover:bg-cyan-600"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Contributor
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {contributors.map((contributor) => (
                <Card key={contributor.id} className="bg-gray-900 border-gray-800">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={contributor.avatar} alt={contributor.name} />
                        <AvatarFallback className="bg-cyan-500 text-white">
                          {contributor.name.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-medium truncate">{contributor.name}</p>
                        <p className="text-gray-400 text-sm truncate">{contributor.role}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => {
                            setEditingContributor(contributor);
                            setShowContributorForm(true);
                          }}
                          className="text-cyan-500 hover:text-cyan-400"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => setDeletingContributor(contributor.id)}
                          className="text-red-500 hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <ContributorForm
        contributor={editingContributor || undefined}
        open={showContributorForm}
        onClose={() => {
          setShowContributorForm(false);
          setEditingContributor(null);
        }}
        onSubmit={editingContributor ? handleUpdateContributor : handleCreateContributor}
      />

      <AlertDialog open={!!deletingProject} onOpenChange={() => setDeletingProject(null)}>
        <AlertDialogContent className="bg-gray-900 border-gray-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">Are you sure?</AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              This action cannot be undone. This will permanently delete the project.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-gray-800 text-white border-gray-700">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deletingProject && handleDeleteProject(deletingProject)}
              className="bg-red-500 hover:bg-red-600"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={!!deletingContributor} onOpenChange={() => setDeletingContributor(null)}>
        <AlertDialogContent className="bg-gray-900 border-gray-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">Are you sure?</AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              This action cannot be undone. This will permanently delete the contributor.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-gray-800 text-white border-gray-700">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deletingContributor && handleDeleteContributor(deletingContributor)}
              className="bg-red-500 hover:bg-red-600"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
