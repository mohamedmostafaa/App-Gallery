'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Contributor } from '@/lib/supabase';

const contributorSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  avatar: z.string().url('Must be a valid URL'),
  role: z.string().min(1, 'Role is required'),
  profile_link: z.string().url('Must be a valid URL').optional().or(z.literal('')),
});

type ContributorFormData = z.infer<typeof contributorSchema>;

interface ContributorFormProps {
  contributor?: Contributor;
  open: boolean;
  onClose: () => void;
  onSubmit: (data: ContributorFormData) => Promise<void>;
}

export default function ContributorForm({ contributor, open, onClose, onSubmit }: ContributorFormProps) {
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<ContributorFormData>({
    resolver: zodResolver(contributorSchema),
    defaultValues: {
      name: contributor?.name || '',
      avatar: contributor?.avatar || '',
      role: contributor?.role || '',
      profile_link: contributor?.profile_link || '',
    },
  });

  const handleSubmit = async (data: ContributorFormData) => {
    setSubmitting(true);
    try {
      await onSubmit(data);
      form.reset();
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-gray-900 border-gray-800">
        <DialogHeader>
          <DialogTitle className="text-white">
            {contributor ? 'Edit Contributor' : 'Add New Contributor'}
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Name</FormLabel>
                  <FormControl>
                    <Input {...field} className="bg-gray-800 border-gray-700 text-white" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="avatar"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Avatar URL</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="https://..." className="bg-gray-800 border-gray-700 text-white" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Role</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="e.g., Developer, Designer" className="bg-gray-800 border-gray-700 text-white" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="profile_link"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Profile Link (optional)</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="https://..." className="bg-gray-800 border-gray-700 text-white" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-4">
              <Button
                type="submit"
                disabled={submitting}
                className="bg-cyan-500 hover:bg-cyan-600 text-white"
              >
                {submitting ? 'Saving...' : contributor ? 'Update' : 'Create'}
              </Button>
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
