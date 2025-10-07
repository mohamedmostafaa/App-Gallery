import { supabase, Project, Contributor, ProjectWithContributors } from './supabase';

export const getProjects = async (): Promise<ProjectWithContributors[]> => {
  const { data: projects, error: projectsError } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });

  if (projectsError) throw projectsError;
  if (!projects) return [];

  const projectsWithContributors = await Promise.all(
    projects.map(async (project) => {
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

  return projectsWithContributors;
};

export const getProjectById = async (id: string): Promise<ProjectWithContributors | null> => {
  const { data: project, error: projectError } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (projectError) throw projectError;
  if (!project) return null;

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
};

export const createProject = async (
  projectData: Omit<Project, 'id' | 'created_at' | 'updated_at' | 'status' | 'submitted_by' | 'submitted_at' | 'approved_at'>,
  contributorIds: string[],
  isAdmin: boolean = false
) => {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error('Not authenticated');

  const fullProjectData = {
    ...projectData,
    status: isAdmin ? 'approved' : 'pending',
    submitted_by: user.id,
    submitted_at: new Date().toISOString(),
    approved_at: isAdmin ? new Date().toISOString() : null,
  };

  const { data: project, error: projectError } = await supabase
    .from('projects')
    .insert([fullProjectData])
    .select()
    .single();

  if (projectError) throw projectError;

  if (contributorIds.length > 0) {
    const links = contributorIds.map(contributorId => ({
      project_id: project.id,
      contributor_id: contributorId,
    }));

    const { error: linkError } = await supabase
      .from('project_contributors')
      .insert(links);

    if (linkError) throw linkError;
  }

  return project;
};

export const updateProject = async (id: string, projectData: Partial<Project>, contributorIds?: string[]) => {
  const { data: project, error: projectError } = await supabase
    .from('projects')
    .update({ ...projectData, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (projectError) throw projectError;

  if (contributorIds !== undefined) {
    await supabase
      .from('project_contributors')
      .delete()
      .eq('project_id', id);

    if (contributorIds.length > 0) {
      const links = contributorIds.map(contributorId => ({
        project_id: id,
        contributor_id: contributorId,
      }));

      const { error: linkError } = await supabase
        .from('project_contributors')
        .insert(links);

      if (linkError) throw linkError;
    }
  }

  return project;
};

export const deleteProject = async (id: string) => {
  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const getContributors = async (): Promise<Contributor[]> => {
  const { data, error } = await supabase
    .from('contributors')
    .select('*')
    .order('name', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const createContributor = async (contributorData: Omit<Contributor, 'id' | 'created_at'>) => {
  const { data, error } = await supabase
    .from('contributors')
    .insert([contributorData])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateContributor = async (id: string, contributorData: Partial<Contributor>) => {
  const { data, error } = await supabase
    .from('contributors')
    .update(contributorData)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteContributor = async (id: string) => {
  const { error } = await supabase
    .from('contributors')
    .delete()
    .eq('id', id);

  if (error) throw error;
};
