# Makerz Academy Project Showcase

A production-ready full-stack application for showcasing projects built by makers at Makerz Academy. Built with Next.js, TypeScript, Supabase, and Tailwind CSS.

## Features

- **Public Project Gallery**: Browse projects with search and tech stack filtering
- **Detailed Project Pages**: View full project information with contributors, features, and links
- **Admin Dashboard**: Complete CRUD operations for projects and contributors
- **Authentication**: Secure admin login using Supabase Auth
- **Dark Theme**: Beautiful dark UI with cyan accents
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Framework**: Next.js 13 (App Router)
- **Language**: TypeScript
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase project with environment variables configured

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Make sure your `.env` file contains:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### Database Setup

The database schema is already set up with the following tables:
- `contributors` - Stores maker information
- `projects` - Stores project details
- `project_contributors` - Junction table for many-to-many relationships

### Seeding Demo Data

**Note:** To seed data, you need to:

1. First create an admin user in Supabase:
   - Go to your Supabase dashboard
   - Navigate to Authentication > Users
   - Click "Add user"
   - Use email: `admin@makerzacademy.com`
   - Set a password: `Admin123!` (or your preferred password)
   - Enable "Auto Confirm User"

2. Add the service role key to your `.env` file:

```
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

3. Run the seed script:

```bash
npm run seed
```

This will populate the database with 3 sample projects and 5 contributors.

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Application Structure

### Routes

- `/` - Landing page with hero and features
- `/register` - User registration page
- `/projects` - Browse all approved projects with filters
- `/projects/[id]` - Detailed project view
- `/submit` - Submit new project (requires authentication)
- `/my-projects` - View user's submitted projects and status
- `/admin` - Admin dashboard (requires admin privileges)

### Admin Credentials

After creating the admin user in Supabase:
- Email: `admin@makerzacademy.com`
- Password: `Admin123!` (or the password you set)

## User Features

### Registration & Authentication
- Create account with email and password
- Set display name, avatar, and bio
- Automatic profile creation

### Project Submission
- Submit projects for admin review
- Add all project details: description, tech stack, features, links
- Assign contributors to projects
- Track submission status (pending, approved, rejected)
- View all your submissions in "My Projects"

## Admin Features

### Project Approval Workflow
- View all pending project submissions
- Review project details before approval
- Approve projects to publish them publicly
- Reject projects that don't meet criteria
- Badge indicators for project status

### Projects Management
- Create new projects directly (bypasses approval)
- Edit existing approved projects
- Delete projects
- Full CRUD operations

### Contributors Management
- Add new contributors with avatars and roles
- Edit contributor information
- Delete contributors
- View all contributors in a grid layout

## Building for Production

```bash
npm run build
npm start
```

## 10-Step Test Plan

1. **View Landing Page**: Open `/` and verify hero section, features, and "Join Now" button
2. **Register User**: Click "Join Now" or go to `/register` to create an account
3. **Submit Project**: After registration, submit a project at `/submit` with all details
4. **View My Projects**: Check `/my-projects` to see your submission marked as "Pending"
5. **Admin Setup**: Set up admin user (see instructions above) and sign in at `/admin`
6. **Approve Project**: Go to "Pending Approval" tab and approve the submitted project
7. **Browse Projects**: Navigate to `/projects` and verify the approved project appears
8. **Filter & Search**: Test tech stack filtering and search functionality
9. **View Project Details**: Click on project to see full details with contributors
10. **Create Contributor**: In admin, add a new contributor and assign to projects

## Deployment on Bolt Hosting

1. Ensure all environment variables are set in Bolt
2. Run `npm run build` to verify the project builds successfully
3. Deploy to Bolt Hosting following their deployment guide
4. Configure environment variables in Bolt dashboard
5. Your app will be live at your Bolt hosting URL

## Security Notes

- Row Level Security (RLS) is enabled on all tables
- Public read access for projects and contributors
- Authenticated write access for admin operations
- All forms include validation using Zod schemas
- Passwords are handled securely by Supabase Auth

## Project Screenshots

The app features:
- Black background (#000000) for clean aesthetics
- Cyan accents (#06b6d4) for interactive elements
- White text with gray variations for hierarchy
- Smooth hover animations and transitions
- Card-based layouts with subtle borders
- Responsive grid layouts

## Support

For issues or questions, please create an issue in the repository or contact the Makerz Academy team.

---

Built with passion by makers, for makers. © 2025 Makerz Academy
