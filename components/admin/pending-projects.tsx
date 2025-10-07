'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, X } from 'lucide-react';
import { Project } from '@/lib/supabase';

interface PendingProjectsProps {
  projects: Project[];
  onApprove: (id: string) => Promise<void>;
  onReject: (id: string) => Promise<void>;
}

export default function PendingProjects({ projects, onApprove, onReject }: PendingProjectsProps) {
  const pendingProjects = projects.filter(p => p.status === 'pending');

  if (pendingProjects.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">No pending projects to review</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {pendingProjects.map((project) => (
        <Card key={project.id} className="bg-gray-900 border-gray-800">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-white">{project.name}</CardTitle>
                <CardDescription className="text-gray-400">
                  {project.short_description}
                </CardDescription>
              </div>
              <Badge className="bg-yellow-500/20 text-yellow-500 border-yellow-500">
                Pending
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-gray-400 text-sm mb-2">Description:</p>
                <p className="text-gray-300 text-sm">{project.description}</p>
              </div>

              <div>
                <p className="text-gray-400 text-sm mb-2">Tech Stack:</p>
                <div className="flex flex-wrap gap-2">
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
              </div>

              {project.features.length > 0 && (
                <div>
                  <p className="text-gray-400 text-sm mb-2">Features:</p>
                  <ul className="list-disc list-inside text-gray-300 text-sm space-y-1">
                    {project.features.slice(0, 3).map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                    {project.features.length > 3 && (
                      <li className="text-gray-500">
                        +{project.features.length - 3} more
                      </li>
                    )}
                  </ul>
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <Button
                  onClick={() => onApprove(project.id)}
                  className="flex-1 bg-green-500 hover:bg-green-600"
                >
                  <Check className="h-4 w-4 mr-2" />
                  Approve & Publish
                </Button>
                <Button
                  onClick={() => onReject(project.id)}
                  variant="outline"
                  className="flex-1 border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                >
                  <X className="h-4 w-4 mr-2" />
                  Reject
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
