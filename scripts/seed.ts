import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error('Missing Supabase environment variables. Make sure SUPABASE_SERVICE_ROLE_KEY is set.');
}

const supabase = createClient(supabaseUrl, supabaseServiceRoleKey);

async function seed() {
  console.log('Starting seed process...');

  console.log('Creating admin user...');
  const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
    email: 'admin@makerzacademy.com',
    password: 'Admin123!',
    options: {
      data: {
        display_name: 'Admin User'
      }
    }
  });

  if (signUpError && !signUpError.message.includes('already registered')) {
    console.error('Error creating admin user:', signUpError);
  } else if (signUpData.user) {
    console.log('Admin user created or already exists');

    const { error: profileError } = await supabase
      .from('user_profiles')
      .upsert({
        id: signUpData.user.id,
        display_name: 'Admin User',
        bio: 'Makerz Academy Administrator',
        is_admin: true,
      });

    if (profileError) {
      console.error('Error creating admin profile:', profileError);
    } else {
      console.log('Admin profile created with admin privileges');
    }
  }

  const contributors = [
    {
      name: 'Sarah Chen',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      role: 'Full Stack Developer',
      profile_link: 'https://github.com/sarahchen',
    },
    {
      name: 'Marcus Johnson',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
      role: 'Frontend Engineer',
      profile_link: 'https://github.com/marcusj',
    },
    {
      name: 'Elena Rodriguez',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
      role: 'UI/UX Designer',
      profile_link: 'https://dribbble.com/elenarodriguez',
    },
    {
      name: 'David Kim',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      role: 'Backend Developer',
      profile_link: 'https://github.com/davidkim',
    },
    {
      name: 'Aisha Patel',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
      role: 'DevOps Engineer',
      profile_link: 'https://linkedin.com/in/aishapatel',
    },
  ];

  console.log('Creating contributors...');
  const { data: createdContributors, error: contributorsError } = await supabase
    .from('contributors')
    .insert(contributors)
    .select();

  if (contributorsError) {
    console.error('Error creating contributors:', contributorsError);
    return;
  }

  console.log(`Created ${createdContributors.length} contributors`);

  const projects = [
    {
      name: 'TaskFlow Pro',
      short_description: 'Modern task management app with real-time collaboration',
      description: `TaskFlow Pro is a comprehensive task management solution designed for modern teams.

Built with cutting-edge technologies, it provides seamless real-time collaboration, intuitive drag-and-drop interfaces, and powerful analytics to help teams stay organized and productive.

The app features a beautiful, responsive design that works flawlessly across all devices, from desktop to mobile. With advanced filtering, custom workflows, and integration capabilities, TaskFlow Pro adapts to your team's unique needs.`,
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tech_stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Framer Motion'],
      features: [
        'Real-time collaboration with live updates',
        'Drag-and-drop task management',
        'Custom workflows and automation',
        'Advanced filtering and search',
        'Team analytics and insights',
        'Mobile-responsive design',
      ],
      github_link: 'https://github.com/makerzacademy/taskflow-pro',
      demo_link: 'https://taskflow-pro-demo.vercel.app',
      download_link: null,
      contributors: [createdContributors[0].id, createdContributors[1].id, createdContributors[2].id],
    },
    {
      name: 'CodeSnap',
      short_description: 'Beautiful code screenshot generator with syntax highlighting',
      description: `CodeSnap transforms your code into stunning, shareable images perfect for documentation, presentations, and social media.

With support for over 100 programming languages and dozens of themes, CodeSnap makes your code look professional and polished. The tool features customizable backgrounds, gradient effects, and window chrome styles.

Export your code snippets in multiple formats and resolutions, optimized for any platform. Whether you're creating tutorials, blog posts, or social media content, CodeSnap has you covered.`,
      image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tech_stack: ['React', 'TypeScript', 'Canvas API', 'Prism.js', 'Tailwind CSS'],
      features: [
        'Support for 100+ programming languages',
        'Customizable themes and backgrounds',
        'Gradient and window chrome effects',
        'Multiple export formats (PNG, SVG, JPEG)',
        'Copy to clipboard functionality',
        'Keyboard shortcuts for efficiency',
      ],
      github_link: 'https://github.com/makerzacademy/codesnap',
      demo_link: 'https://codesnap-demo.vercel.app',
      download_link: null,
      contributors: [createdContributors[1].id, createdContributors[2].id],
    },
    {
      name: 'DataViz Studio',
      short_description: 'Interactive data visualization platform for analytics',
      description: `DataViz Studio is a powerful data visualization platform that transforms complex datasets into beautiful, interactive charts and dashboards.

Built for data analysts, business intelligence teams, and developers, it offers a wide range of chart types, from basic bar charts to advanced network graphs and geographical maps.

The platform features a drag-and-drop interface for creating dashboards, real-time data updates, and collaborative sharing capabilities. Export your visualizations or embed them directly into your applications.`,
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tech_stack: ['Vue.js', 'D3.js', 'Node.js', 'PostgreSQL', 'WebSockets'],
      features: [
        'Wide range of chart types and visualizations',
        'Drag-and-drop dashboard builder',
        'Real-time data updates',
        'Collaborative sharing and permissions',
        'Export and embed capabilities',
        'Advanced data filtering and transformations',
      ],
      github_link: 'https://github.com/makerzacademy/dataviz-studio',
      demo_link: 'https://dataviz-studio-demo.vercel.app',
      download_link: null,
      contributors: [createdContributors[0].id, createdContributors[3].id, createdContributors[4].id],
    },
  ];

  console.log('Creating projects...');

  for (const project of projects) {
    const contributorIds = project.contributors;
    const projectData = { ...project };
    delete (projectData as any).contributors;

    const { data: createdProject, error: projectError } = await supabase
      .from('projects')
      .insert([projectData])
      .select()
      .single();

    if (projectError) {
      console.error(`Error creating project ${project.name}:`, projectError);
      continue;
    }

    console.log(`Created project: ${project.name}`);

    const links = contributorIds.map(contributorId => ({
      project_id: createdProject.id,
      contributor_id: contributorId,
    }));

    const { error: linkError } = await supabase
      .from('project_contributors')
      .insert(links);

    if (linkError) {
      console.error(`Error linking contributors for ${project.name}:`, linkError);
    }
  }

  console.log('Seed completed successfully!');
}

seed().catch(console.error);
