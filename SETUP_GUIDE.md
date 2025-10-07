# Makerz Academy - Complete Setup Guide

## ✅ What's Been Fixed

### Issue: "Can't add new project" error
**Problem**: RLS policy was blocking project creation
**Solution**: Updated `createProject` function to automatically set required fields (`status`, `submitted_by`, `submitted_at`, `approved_at`) based on whether the user is an admin

### Your Current User Status
Your user account (Mohamed Mostafa - `82970255-7e93-4370-a42c-1ff77ba9d827`) has been **upgraded to admin**.

## 🚀 Quick Start Guide

### 1. Sign In as Admin
1. Go to `/admin`
2. Use your credentials:
   - **Email**: The email you registered with
   - **Password**: Your password
3. You should now see the admin dashboard with 3 tabs

### 2. Create Your First Contributor
Before adding projects, create contributors:
1. Go to **Contributors** tab
2. Click **"Add Contributor"**
3. Fill in:
   - **Name**: e.g., "John Doe"
   - **Avatar URL**: Use Pexels images, e.g., `https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400`
   - **Role**: e.g., "Full Stack Developer"
   - **Profile Link** (optional): e.g., `https://github.com/johndoe`
4. Click **"Create"**

### 3. Create Your First Project
1. Go to **Projects** tab
2. Click **"Add Project"**
3. Fill in all required fields:
   - **Project Name**: e.g., "AI Chatbot"
   - **Short Description**: e.g., "Smart AI-powered chatbot"
   - **Full Description**: Write a detailed description
   - **Cover Image URL**: Use Pexels, e.g., `https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200`
   - **Tech Stack**: Add technologies (Next.js, TypeScript, etc.)
   - **Features**: Add key features one by one
   - **Links** (optional): GitHub, Demo, Download links
   - **Contributors**: Select contributors to assign
4. Click **"Create Project"**
5. ✅ Project will be **immediately published** (status: approved)

## 🎯 Complete Workflow

### For Regular Users

1. **Register** at `/register`
   - Create account with email & password
   - Set display name and optional bio/avatar

2. **Submit Project** at `/submit`
   - Fill in project details
   - Project status: **Pending**
   - Cannot be viewed publicly yet

3. **Track Submissions** at `/my-projects`
   - View all your submitted projects
   - See status badges:
     - 🟡 **Pending**: Waiting for admin review
     - 🟢 **Approved**: Published and visible to everyone
     - 🔴 **Rejected**: Not approved

### For Admins

1. **Pending Approval Tab**
   - View all projects awaiting review
   - See full project details
   - **Approve**: Publishes project publicly
   - **Reject**: Marks project as rejected

2. **Projects Tab**
   - Create approved projects directly (no approval needed)
   - Edit any project
   - Delete any project

3. **Contributors Tab**
   - Full CRUD operations on contributors

## 📝 Sample Data for Testing

### Sample Contributor
```
Name: Sarah Chen
Avatar: https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400
Role: Full Stack Developer
Profile: https://github.com/sarahchen
```

### Sample Project
```
Name: TaskFlow Pro
Short Description: Modern task management app with real-time collaboration
Description: TaskFlow Pro is a comprehensive task management solution designed for modern teams. Built with cutting-edge technologies, it provides seamless real-time collaboration, intuitive drag-and-drop interfaces, and powerful analytics to help teams stay organized and productive.

Image: https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200

Tech Stack:
- Next.js
- TypeScript
- Supabase
- Tailwind CSS

Features:
- Real-time collaboration with live updates
- Drag-and-drop task management
- Custom workflows and automation
- Mobile-responsive design

GitHub: https://github.com/example/taskflow-pro
Demo: https://taskflow-demo.vercel.app
```

## 🔐 Database Schema

### Tables Created
1. **user_profiles** - User account information with admin flag
2. **contributors** - Maker/contributor profiles
3. **projects** - Project information with approval status
4. **project_contributors** - Many-to-many relationship

### Project Status Flow
```
User submits → Status: "pending"
              ↓
Admin reviews → Approves → Status: "approved" (publicly visible)
              ↓
              Rejects → Status: "rejected"

Admin creates → Status: "approved" (immediate)
```

## 🛡️ Security (RLS Policies)

- ✅ Public can view **approved** projects only
- ✅ Users can view their own **pending** projects
- ✅ Admins can view **all** projects
- ✅ Users can submit projects (creates pending)
- ✅ Admins can create approved projects directly
- ✅ Only admins can approve/reject/delete projects

## 🧪 Testing Checklist

- [x] Admin can create projects → Immediately approved & published
- [x] Admin can edit projects → Changes saved
- [x] Admin can delete projects → Removed from database
- [x] Admin can create contributors → Available for assignment
- [x] User can register → Account created with profile
- [x] User can submit project → Status: pending
- [x] User can view own pending projects at `/my-projects`
- [x] Admin can approve pending → Project becomes public
- [x] Admin can reject pending → Project marked rejected
- [x] Public can browse approved projects only at `/projects`
- [x] Public can filter by tech stack
- [x] Public can search projects

## 🚨 Common Issues & Solutions

### "New row violates row-level security policy"
- **Cause**: User not authenticated or not admin
- **Solution**: Sign in as admin (your account is already admin)

### "Failed to load projects"
- **Cause**: No projects in database yet
- **Solution**: Create your first project in admin panel

### Can't see my submitted project on /projects page
- **Cause**: Project status is "pending"
- **Solution**: Sign in as admin and approve it

## 📚 Routes Reference

| Route | Access | Purpose |
|-------|--------|---------|
| `/` | Public | Landing page with hero & features |
| `/register` | Public | User registration |
| `/projects` | Public | Browse approved projects |
| `/projects/[id]` | Public | View project details |
| `/submit` | Authenticated | Submit new project |
| `/my-projects` | Authenticated | View your submissions |
| `/admin` | Admin only | Admin dashboard |

## 🎨 Design Guidelines

- **Colors**: Black background, cyan accents (#06b6d4)
- **Images**: Use Pexels for all images (free, high-quality)
- **Avatars**: 400x400px recommended
- **Project covers**: 1200px wide recommended
- **Status badges**: Color-coded (yellow=pending, green=approved, red=rejected)

## 📞 Support

Everything is working correctly now! Your admin account is set up and you can:
1. ✅ Create projects (immediate approval)
2. ✅ Manage contributors
3. ✅ Approve user submissions
4. ✅ Full CRUD operations

**Current Admin**: Mohamed Mostafa (already set up)

Happy building! 🚀
