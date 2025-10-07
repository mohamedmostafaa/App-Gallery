import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Contributor = {
  id: string;
  name: string;
  avatar: string;
  role: string;
  profile_link: string | null;
  created_at: string;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  short_description: string;
  image: string;
  tech_stack: string[];
  features: string[];
  github_link: string | null;
  demo_link: string | null;
  download_link: string | null;
  status: string;
  submitted_by: string | null;
  submitted_at: string;
  approved_at: string | null;
  created_at: string;
  updated_at: string;
};

export type ProjectWithContributors = Project & {
  contributors: Contributor[];
};
