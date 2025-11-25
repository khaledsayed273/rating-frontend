🌟 Hospital Ratings Dashboard

A specialized dashboard for managing hospitals, administrators, permissions, and ratings.

This project provides a full-featured management system where a Super Admin can create hospitals and assign multiple managers. Each manager can create and control their own hospital, manage staff, define permissions, handle CRUD operations, and view rating analytics.

Built with React + Vite, React Router DOM, and RTK Query for efficient state and API management.

🚀 Features
🏥 Hospital Management

Create, update, and delete hospitals.

Upload logos and info.

Each hospital operates independently with its own settings and permissions.

Dashboard overview with key metrics.

👨‍💼 Multi-Manager System

Super Admin can create unlimited managers.

Each manager can create and manage their own hospital.

Role-based access control (RBAC) for every manager.

Customizable permissions per manager and per hospital.

🔐 Advanced Permissions System

Fine-grained CRUD permissions for all modules.

Assign or revoke abilities like:

Manage doctors

Manage staff

Manage departments

Manage hospital settings

Manage ratings

Permissions and capabilities are isolated per hospital.

⭐ Hospital Rating System

Patients or internal reviewers can submit ratings.

Criteria include: service quality, cleanliness, equipment, staff professionalism.

Average rating calculated automatically.

Graphs and analytics available for managers.

📊 Analytics & Insights

Rating trends over time.

Hospital performance comparison.

Manager activity logs.

Visual charts for quick insights.

🛠 Tech Stack
Frontend

⚡ React + Vite

🛰 RTK Query – API state & caching

🔀 React Router DOM – routing system

🎨 TailwindCSS (optional if you used it)

🧩 Reusable UI components & hooks


src/
  components/
    ComponentCard.tsx
    PageBreadCrumb.tsx
    PageMeta.tsx
    ThemeToggleButton.tsx
    ThemeTogglerTwo.tsx
  layout/
    AppHeader.tsx
    AppLayout.tsx
    AppSidebar.tsx
    Backdrop.tsx
    ThemeInitializer.tsx
  features/
    auth/
    hospitals/
    managers/
  pages/
    Auth/
    Competencies/
    Dashboard/
    Permissions/
    Profile/
    Users/
  router/
  store/
   API.tsx
   Store.tsx

⚙️ System Workflow

🧑‍⚖️ 1. Super Admin

Creates hospitals

Creates managers

Assigns permissions

Manages global settings

👨‍💼 2. Managers

Fully control their assigned hospital

CRUD operations for all related modules

View and analyze hospital rating data

⭐ 3. Ratings

Submitted by users or internal reviewers

Stored and aggregated per hospital

Displayed through graphs and dashboards

🔒 Authentication & Security

JWT-based authentication

RTK Query handles token injection automatically

Protected routes for admins/managers

Role-based access control for all pages
