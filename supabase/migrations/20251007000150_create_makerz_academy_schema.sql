/*
  # Makerz Academy Showcase Database Schema

  ## Overview
  Creates the complete database schema for the Makerz Academy project showcase platform.
  
  ## New Tables
  
  ### `contributors`
  Stores information about makers/contributors
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Contributor's full name
  - `avatar` (text) - URL to avatar image
  - `role` (text) - Role/title (e.g., "Developer", "Designer")
  - `profile_link` (text, optional) - URL to personal profile/portfolio
  - `created_at` (timestamptz) - Record creation timestamp
  
  ### `projects`
  Stores project showcase information
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Project name
  - `description` (text) - Full project description
  - `short_description` (text) - Brief summary for cards
  - `image` (text) - Cover image URL
  - `tech_stack` (text[]) - Array of technology tags
  - `features` (text[]) - Array of feature descriptions
  - `github_link` (text, optional) - GitHub repository URL
  - `demo_link` (text, optional) - Live demo URL
  - `download_link` (text, optional) - Download URL
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp
  
  ### `project_contributors`
  Junction table linking projects to contributors (many-to-many)
  - `project_id` (uuid, foreign key) - References projects
  - `contributor_id` (uuid, foreign key) - References contributors
  - `created_at` (timestamptz) - Record creation timestamp
  - Primary key on (project_id, contributor_id)
  
  ## Security
  - Enable RLS on all tables
  - Public read access for projects and contributors
  - Authenticated write access for admin operations
  - Policies enforce proper access control
  
  ## Notes
  - Uses uuid for all primary keys with automatic generation
  - Timestamps default to current time
  - Array fields allow flexible tag/feature management
  - Many-to-many relationship supports multiple contributors per project
*/

-- Create contributors table
CREATE TABLE IF NOT EXISTS contributors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  avatar text NOT NULL,
  role text NOT NULL,
  profile_link text,
  created_at timestamptz DEFAULT now()
);

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  short_description text NOT NULL,
  image text NOT NULL,
  tech_stack text[] DEFAULT '{}',
  features text[] DEFAULT '{}',
  github_link text,
  demo_link text,
  download_link text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create junction table for project-contributor relationship
CREATE TABLE IF NOT EXISTS project_contributors (
  project_id uuid REFERENCES projects(id) ON DELETE CASCADE,
  contributor_id uuid REFERENCES contributors(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  PRIMARY KEY (project_id, contributor_id)
);

-- Enable Row Level Security
ALTER TABLE contributors ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_contributors ENABLE ROW LEVEL SECURITY;

-- Public read access for contributors
CREATE POLICY "Anyone can view contributors"
  ON contributors
  FOR SELECT
  USING (true);

-- Authenticated users can manage contributors
CREATE POLICY "Authenticated users can insert contributors"
  ON contributors
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update contributors"
  ON contributors
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete contributors"
  ON contributors
  FOR DELETE
  TO authenticated
  USING (true);

-- Public read access for projects
CREATE POLICY "Anyone can view projects"
  ON projects
  FOR SELECT
  USING (true);

-- Authenticated users can manage projects
CREATE POLICY "Authenticated users can insert projects"
  ON projects
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update projects"
  ON projects
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete projects"
  ON projects
  FOR DELETE
  TO authenticated
  USING (true);

-- Public read access for project_contributors
CREATE POLICY "Anyone can view project contributors"
  ON project_contributors
  FOR SELECT
  USING (true);

-- Authenticated users can manage project_contributors
CREATE POLICY "Authenticated users can insert project contributors"
  ON project_contributors
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete project contributors"
  ON project_contributors
  FOR DELETE
  TO authenticated
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_project_contributors_project_id ON project_contributors(project_id);
CREATE INDEX IF NOT EXISTS idx_project_contributors_contributor_id ON project_contributors(contributor_id);