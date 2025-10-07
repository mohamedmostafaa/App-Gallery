'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Search } from 'lucide-react';
import { getProjects } from '@/lib/api';
import { ProjectWithContributors } from '@/lib/supabase';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectWithContributors[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<ProjectWithContributors[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    filterProjects();
  }, [searchQuery, selectedTech, projects]);

  const loadProjects = async () => {
    try {
      const data = await getProjects();
      setProjects(data);
      setFilteredProjects(data);
    } catch (error) {
      console.error('Failed to load projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterProjects = () => {
    let filtered = projects;

    if (searchQuery) {
      filtered = filtered.filter(project =>
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.short_description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedTech) {
      filtered = filtered.filter(project =>
        project.tech_stack.includes(selectedTech)
      );
    }

    setFilteredProjects(filtered);
  };

  const allTechStack = Array.from(
    new Set(projects.flatMap(p => p.tech_stack))
  ).sort();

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
                <Button variant="ghost" className="text-cyan-500">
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
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Project Showcase
          </h1>

          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-900 border-gray-800 text-white"
              />
            </div>
          </div>

          {allTechStack.length > 0 && (
            <div className="mb-8">
              <p className="text-gray-400 mb-3">Filter by technology:</p>
              <div className="flex flex-wrap gap-2">
                <Badge
                  variant={selectedTech === null ? "default" : "outline"}
                  className={`cursor-pointer ${
                    selectedTech === null
                      ? 'bg-cyan-500 hover:bg-cyan-600'
                      : 'border-gray-700 hover:border-cyan-500'
                  }`}
                  onClick={() => setSelectedTech(null)}
                >
                  All
                </Badge>
                {allTechStack.map((tech) => (
                  <Badge
                    key={tech}
                    variant={selectedTech === tech ? "default" : "outline"}
                    className={`cursor-pointer ${
                      selectedTech === tech
                        ? 'bg-cyan-500 hover:bg-cyan-600'
                        : 'border-gray-700 hover:border-cyan-500'
                    }`}
                    onClick={() => setSelectedTech(tech)}
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {loading ? (
            <div className="text-center text-gray-400 py-12">
              Loading projects...
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="text-center text-gray-400 py-12">
              <p className="text-xl mb-4">No projects found</p>
              <Link href="/admin">
                <Button className="bg-cyan-500 hover:bg-cyan-600">
                  Add Your Project
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <Link key={project.id} href={`/projects/${project.id}`}>
                  <Card className="bg-gray-900 border-gray-800 hover:border-cyan-500 transition-all duration-300 hover:scale-105 cursor-pointer h-full">
                    <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
                      <Image
                        src={project.image}
                        alt={project.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <CardHeader>
                      <CardTitle className="text-white">{project.name}</CardTitle>
                      <CardDescription className="text-gray-400">
                        {project.short_description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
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
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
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
