'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Sparkles, Github, ExternalLink, Download, ArrowLeft, Check } from 'lucide-react';
import { getProjectById } from '@/lib/api';
import { ProjectWithContributors } from '@/lib/supabase';

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [project, setProject] = useState<ProjectWithContributors | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProject();
  }, [params.id]);

  const loadProject = async () => {
    try {
      const data = await getProjectById(params.id as string);
      if (!data) {
        router.push('/projects');
        return;
      }
      setProject(data);
    } catch (error) {
      console.error('Failed to load project:', error);
      router.push('/projects');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-gray-400">Loading project...</p>
      </div>
    );
  }

  if (!project) {
    return null;
  }

  return (
    <div className="min-h-screen bg-black">
      <nav className="border-b border-gray-800 bg-black/50 backdrop-blur-sm fixed w-full z-50">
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
              <Link href="/admin">
                <Button variant="outline" className="border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-white">
                  Admin
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-12 px-4">
        <div className="max-w-5xl mx-auto">
          <Link href="/projects">
            <Button variant="ghost" className="text-gray-400 hover:text-white mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Projects
            </Button>
          </Link>

          <div className="relative h-96 w-full overflow-hidden rounded-lg mb-8">
            <Image
              src={project.image}
              alt={project.name}
              fill
              className="object-cover"
            />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {project.name}
          </h1>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech_stack.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="border-cyan-500 text-cyan-500"
              >
                {tech}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 mb-8">
            {project.github_link && (
              <a href={project.github_link} target="_blank" rel="noopener noreferrer">
                <Button className="bg-gray-800 hover:bg-gray-700">
                  <Github className="h-4 w-4 mr-2" />
                  View on GitHub
                </Button>
              </a>
            )}
            {project.demo_link && (
              <a href={project.demo_link} target="_blank" rel="noopener noreferrer">
                <Button className="bg-cyan-500 hover:bg-cyan-600">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Live Demo
                </Button>
              </a>
            )}
            {project.download_link && (
              <a href={project.download_link} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-white">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </a>
            )}
          </div>

          <Card className="bg-gray-900 border-gray-800 mb-8">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-white mb-4">About This Project</h2>
              <p className="text-gray-300 whitespace-pre-wrap">{project.description}</p>
            </CardContent>
          </Card>

          {project.features.length > 0 && (
            <Card className="bg-gray-900 border-gray-800 mb-8">
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold text-white mb-4">Key Features</h2>
                <ul className="space-y-3">
                  {project.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-cyan-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {project.contributors.length > 0 && (
            <Card className="bg-gray-900 border-gray-800">
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold text-white mb-6">Contributors</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {project.contributors.map((contributor) => (
                    <div
                      key={contributor.id}
                      className="flex items-center gap-3 p-4 rounded-lg bg-gray-800 hover:bg-gray-750 transition-colors"
                    >
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={contributor.avatar} alt={contributor.name} />
                              <AvatarFallback className="bg-cyan-500 text-white">
                                {contributor.name.slice(0, 2).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{contributor.name}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <div className="flex-1 min-w-0">
                        {contributor.profile_link ? (
                          <a
                            href={contributor.profile_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-cyan-500 font-medium block truncate"
                          >
                            {contributor.name}
                          </a>
                        ) : (
                          <p className="text-white font-medium truncate">{contributor.name}</p>
                        )}
                        <p className="text-gray-400 text-sm truncate">{contributor.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <footer className="border-t border-gray-800 py-8 px-4 mt-12">
        <div className="max-w-7xl mx-auto text-center text-gray-500">
          <p>&copy; 2025 Makerz Academy. Built with passion by makers, for makers.</p>
        </div>
      </footer>
    </div>
  );
}
