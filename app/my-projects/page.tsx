'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, LogOut, Plus, Clock, CircleCheck as CheckCircle, Circle as XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getCurrentUser, signOut } from '@/lib/auth';
import { supabase, ProjectWithContributors } from '@/lib/supabase';

export default function MyProjectsPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<any>(null);
  const [projects, setProjects] = useState<ProjectWithContributors[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { user: currentUser } = await getCurrentUser();
    if (!currentUser) {
      router.push('/register');
      return;
    }
    setUser(currentUser);
    loadProjects(currentUser.id);
    setLoading(false);
  };

  const loadProjects = async (userId: string) => {
    try {
      const { data: projectsData, error } = await supabase
        .from('projects')
        .select('*')
        .eq('submitted_by', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const projectsWithContributors = await Promise.all(
        (projectsData || []).map(async (project) => {
          const { data: contributorLinks } = await supabase
            .from('project_contributors')
            .select('contributor_id')
            .eq('project_id', project.id);

          if (!contributorLinks || contributorLinks.length === 0) {
            return { ...project, contributors: [] };
          }

          const contributorIds = contributorLinks.map(link => link.contributor_id);
          const { data: contributors } = await supabase
            .from('contributors')
            .select('*')
            .in('id', contributorIds);

          return { ...project, contributors: contributors || [] };
        })
      );

      setProjects(projectsWithContributors);
    } catch (error: any) {
      toast({
        title: 'Error',
        description: 'Failed to load projects',
        variant: 'destructive',
      });
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'approved':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      pending: 'bg-yellow-500/20 text-yellow-500 border-yellow-500',
      approved: 'bg-green-500/20 text-green-500 border-green-500',
      rejected: 'bg-red-500/20 text-red-500 border-red-500',
    };

    return (
      <Badge variant="outline" className={colors[status as keyof typeof colors]}>
        <span className="flex items-center gap-1">
          {getStatusIcon(status)}
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </Badge>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-gray-400">Loading...</p>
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
              <Link href="/my-projects">
                <Button variant="ghost" className="text-cyan-500">
                  My Projects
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
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-white">My Projects</h1>
          <Link href="/submit">
            <Button className="bg-cyan-500 hover:bg-cyan-600">
              <Plus className="h-4 w-4 mr-2" />
              Submit New Project
            </Button>
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400 text-xl mb-6">You haven't submitted any projects yet</p>
            <Link href="/submit">
              <Button className="bg-cyan-500 hover:bg-cyan-600">
                <Plus className="h-4 w-4 mr-2" />
                Submit Your First Project
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card key={project.id} className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-white">{project.name}</CardTitle>
                    {getStatusBadge(project.status)}
                  </div>
                  <CardDescription className="text-gray-400">
                    {project.short_description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech_stack.slice(0, 3).map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="border-cyan-500 text-cyan-500"
                      >
                        {tech}
                      </Badge>
                    ))}
                    {project.tech_stack.length > 3 && (
                      <Badge variant="outline" className="border-gray-700 text-gray-400">
                        +{project.tech_stack.length - 3}
                      </Badge>
                    )}
                  </div>
                  {project.status === 'approved' && (
                    <Link href={`/projects/${project.id}`}>
                      <Button variant="outline" className="w-full border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-white">
                        View Project
                      </Button>
                    </Link>
                  )}
                  {project.status === 'pending' && (
                    <p className="text-gray-500 text-sm text-center">Waiting for admin approval...</p>
                  )}
                  {project.status === 'rejected' && (
                    <p className="text-red-500 text-sm text-center">Project was not approved</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <footer className="border-t border-gray-800 py-8 px-4 mt-12">
        <div className="max-w-7xl mx-auto text-center text-gray-500">
          <p>&copy; 2025 Makerz Academy. Built with passion by makers, for makers.</p>
        </div>
      </footer>
    </div>
  );
}
