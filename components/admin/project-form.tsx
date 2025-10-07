'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { X, Plus } from 'lucide-react';
import { Project, Contributor } from '@/lib/supabase';

const projectSchema = z.object({
  name: z.string().min(1, 'Project name is required'),
  short_description: z.string().min(1, 'Short description is required'),
  description: z.string().min(1, 'Description is required'),
  image: z.string().url('Must be a valid URL'),
  github_link: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  demo_link: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  download_link: z.string().url('Must be a valid URL').optional().or(z.literal('')),
});

type ProjectFormData = z.infer<typeof projectSchema>;

interface ProjectFormProps {
  project?: Project;
  contributors: Contributor[];
  selectedContributors?: string[];
  onSubmit: (data: ProjectFormData, techStack: string[], features: string[], contributorIds: string[]) => Promise<void>;
  onCancel: () => void;
}

export default function ProjectForm({ project, contributors, selectedContributors = [], onSubmit, onCancel }: ProjectFormProps) {
  const [techStack, setTechStack] = useState<string[]>(project?.tech_stack || []);
  const [newTech, setNewTech] = useState('');
  const [features, setFeatures] = useState<string[]>(project?.features || []);
  const [newFeature, setNewFeature] = useState('');
  const [selectedContributorIds, setSelectedContributorIds] = useState<string[]>(selectedContributors);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: project?.name || '',
      short_description: project?.short_description || '',
      description: project?.description || '',
      image: project?.image || '',
      github_link: project?.github_link || '',
      demo_link: project?.demo_link || '',
      download_link: project?.download_link || '',
    },
  });

  const addTech = () => {
    if (newTech && !techStack.includes(newTech)) {
      setTechStack([...techStack, newTech]);
      setNewTech('');
    }
  };

  const removeTech = (tech: string) => {
    setTechStack(techStack.filter(t => t !== tech));
  };

  const addFeature = () => {
    if (newFeature && !features.includes(newFeature)) {
      setFeatures([...features, newFeature]);
      setNewFeature('');
    }
  };

  const removeFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const toggleContributor = (contributorId: string) => {
    setSelectedContributorIds(prev =>
      prev.includes(contributorId)
        ? prev.filter(id => id !== contributorId)
        : [...prev, contributorId]
    );
  };

  const handleSubmit = async (data: ProjectFormData) => {
    setSubmitting(true);
    try {
      await onSubmit(data, techStack, features, selectedContributorIds);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardHeader>
        <CardTitle className="text-white">
          {project ? 'Edit Project' : 'Create New Project'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Project Name</FormLabel>
                  <FormControl>
                    <Input {...field} className="bg-gray-800 border-gray-700 text-white" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="short_description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Short Description</FormLabel>
                  <FormControl>
                    <Input {...field} className="bg-gray-800 border-gray-700 text-white" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Full Description</FormLabel>
                  <FormControl>
                    <Textarea {...field} rows={6} className="bg-gray-800 border-gray-700 text-white" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Cover Image URL</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="https://..." className="bg-gray-800 border-gray-700 text-white" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div>
              <FormLabel className="text-white">Tech Stack</FormLabel>
              <div className="flex gap-2 mt-2">
                <Input
                  value={newTech}
                  onChange={(e) => setNewTech(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTech())}
                  placeholder="e.g., Next.js"
                  className="bg-gray-800 border-gray-700 text-white"
                />
                <Button type="button" onClick={addTech} className="bg-cyan-500 hover:bg-cyan-600">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {techStack.map((tech) => (
                  <Badge key={tech} className="bg-cyan-500 text-white">
                    {tech}
                    <X
                      className="h-3 w-3 ml-1 cursor-pointer"
                      onClick={() => removeTech(tech)}
                    />
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <FormLabel className="text-white">Features</FormLabel>
              <div className="flex gap-2 mt-2">
                <Input
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                  placeholder="e.g., Real-time updates"
                  className="bg-gray-800 border-gray-700 text-white"
                />
                <Button type="button" onClick={addFeature} className="bg-cyan-500 hover:bg-cyan-600">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <ul className="space-y-2 mt-3">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center justify-between bg-gray-800 p-2 rounded">
                    <span className="text-gray-300">{feature}</span>
                    <X
                      className="h-4 w-4 text-gray-400 hover:text-white cursor-pointer"
                      onClick={() => removeFeature(index)}
                    />
                  </li>
                ))}
              </ul>
            </div>

            <FormField
              control={form.control}
              name="github_link"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">GitHub Link (optional)</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="https://github.com/..." className="bg-gray-800 border-gray-700 text-white" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="demo_link"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Demo Link (optional)</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="https://..." className="bg-gray-800 border-gray-700 text-white" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="download_link"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Download Link (optional)</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="https://..." className="bg-gray-800 border-gray-700 text-white" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {contributors.length > 0 && (
              <div>
                <FormLabel className="text-white">Contributors</FormLabel>
                <div className="space-y-2 mt-3">
                  {contributors.map((contributor) => (
                    <div key={contributor.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={contributor.id}
                        checked={selectedContributorIds.includes(contributor.id)}
                        onCheckedChange={() => toggleContributor(contributor.id)}
                      />
                      <label
                        htmlFor={contributor.id}
                        className="text-sm text-gray-300 cursor-pointer"
                      >
                        {contributor.name} - {contributor.role}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-4">
              <Button
                type="submit"
                disabled={submitting}
                className="bg-cyan-500 hover:bg-cyan-600 text-white"
              >
                {submitting ? 'Saving...' : project ? 'Update Project' : 'Create Project'}
              </Button>
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
