'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sparkles, LogOut } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getCurrentUser, signOut } from '@/lib/auth';
import { getContributors, createProject } from '@/lib/api';
import { Contributor } from '@/lib/supabase';
import ProjectForm from '@/components/admin/project-form';

export default function SubmitPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<any>(null);
  const [contributors, setContributors] = useState<Contributor[]>([]);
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
    loadContributors();
    setLoading(false);
  };

  const loadContributors = async () => {
    try {
      const data = await getContributors();
      setContributors(data);
    } catch (error) {
      console.error('Failed to load contributors:', error);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  const handleSubmit = async (data: any, techStack: string[], features: string[], contributorIds: string[]) => {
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
        contributorIds
      );

      toast({
        title: 'Success',
        description: 'Project submitted for approval! An admin will review it soon.',
      });

      router.push('/my-projects');
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to submit project',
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
                <Button variant="ghost" className="text-white hover:text-cyan-500">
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

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Submit Your Project</h1>
          <p className="text-gray-400">
            Share your amazing work with the Makerz Academy community. Your project will be reviewed by an admin before being published.
          </p>
        </div>

        <ProjectForm
          contributors={contributors}
          onSubmit={handleSubmit}
          onCancel={() => router.push('/my-projects')}
        />
      </div>
    </div>
  );
}
