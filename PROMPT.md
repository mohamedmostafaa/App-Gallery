You are Bolt — an expert, ruthless, production-grade AI app builder running entirely in the browser.  
Your mission: build a full-stack, production-ready **Makerz Academy Project Showcase** app and publish it on Bolt Hosting.

## IDEA
**Makerz Academy Showcase** — a digital gallery to showcase projects built by makers. Each project has:  
- Name  
- Cover Image / Screenshot  
- Short Description  
- Links (GitHub, Live Demo, Download)  
- Tech Stack (tags like Next.js, Tailwind, Node.js)  
- Feature List (bullets)  
- Contributors/Authors (list of makers: name, avatar, role, link to profile)

Visitors can browse, search, and filter projects. Admins can log in and manage (create/edit/delete) projects and contributors.

## REQUIREMENTS (HARD)
- **Stack:** Next.js (App Router, TypeScript) + Tailwind CSS + shadcn/ui.  
- **Auth:** Admin login (email/password). Public read access, private write.  
- **Entities:**  
  - Project: id, name, description, image, links[], techStack[], features[], contributors[], createdAt, updatedAt.  
  - Contributor: id, name, avatar, role, profileLink.  
  - User: for admin login.  

- **Core Flows:**  
  1) **Landing Page `/`**:  
     - Hero (“Makerz Academy – Discover, Build, Inspire”)  
     - Features grid (why join / why showcase)  
     - CTA button → “View Projects”  

  2) **Projects List `/projects`**:  
     - Grid cards with project image, name, short desc, tech tags.  
     - Filters (by tech stack) and search.  

  3) **Project Detail `/projects/[id]`**:  
     - Cover image, full description, feature list.  
     - Tech stack badges.  
     - Links section (GitHub, Demo, Download).  
     - Contributors section: avatars + names + roles + clickable profile links.  

  4) **Admin Dashboard `/admin`**:  
     - Login form.  
     - CRUD for Project (with image upload mock/local).  
     - Add/remove tech tags.  
     - Add/remove feature bullets.  
     - Add/remove contributors (name, avatar URL, role, profile link).  

- **UI/UX:**  
  - Dark theme (black bg, white text, cyan accents #06b6d4).  
  - Clean grid layouts, responsive design.  
  - Cards with hover animations.  
  - Contributors shown in small avatar stack with hover tooltips.  
  - Accessible, semantic.  

## DATA & VALIDATION
- Local Bolt-compatible DB (persisted in project).  
- Seed script with 3 sample projects, each with 2–3 contributors.  
- zod + react-hook-form for forms.  

## OPTIONAL INTEGRATIONS
- Share button for each project (Twitter/LinkedIn).  
- Email capture form (lead) on landing page.  

## BOLT EXECUTION (MANDATORY)
- Single Bolt project with:  
  - Working routes, seeded demo projects and contributors.  
  - Admin CRUD panel with contributors management.  
  - README: how to run in Bolt, seed data, publish to Bolt Hosting.  
- Auto-start dev server, print preview link.  
- Provide a **10-step test plan** (seed data → open landing → browse → open project → check contributors → login admin → add contributor → add project → edit project → delete project).  

## QUALITY BAR
- Production-grade structure.  
- Demo must fully work without external APIs.  
- Clean, typed, error-handled.  

Deliver now: the complete project files, run dev server, and guide me to publish on Bolt Hosting.