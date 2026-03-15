# User Management System

A simple full‑stack **User Management System** built with **Next.js (App Router)**, **React**, **Prisma ORM**, and **Tailwind CSS**.

Users can be **created, viewed, updated, and deleted** via a clean admin dashboard.

---

## Features

- **Dashboard**
  - Table of users with columns:
    - **Name**
    - **Email**
    - **Role**
    - **Created Date**
    - **Actions** (Edit / Delete)
  - Search users by name or email
  - Pagination with page size 10
  - Loading states and error toasts

- **Add User Page**
  - Fields: **Name**, **Email**, **Role (Admin/User)**
  - Basic validation:
    - Name is required
    - Email must be valid
  - After submit:
    - Creates user via `POST /api/users`
    - Redirects to dashboard
    - Shows success/error toast

- **Edit User Page**
  - Prefilled with existing user data
  - Update name, email, and role
  - Uses `PUT /api/users/:id`

- **API**
  - `GET /api/users` – fetch users (with search + pagination)
  - `POST /api/users` – create user
  - `PUT /api/users/:id` – update user
  - `DELETE /api/users/:id` – delete user

- **Other**
  - TypeScript + React Hooks
  - Tailwind CSS for responsive UI
  - Toast notifications (`react-hot-toast`)
  - Prisma ORM with SQLite by default (can be switched to MySQL/PostgreSQL)

---

## Tech Stack

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS  
- **Backend:** Next.js API Routes (Node.js)  
- **Database:** Prisma ORM + SQLite (default)  
- **Styling:** Tailwind CSS  
- **Notifications:** `react-hot-toast`  

---

## Getting Started (Setup Steps)

### 1. Clone the repository

```bash
git clone https://github.com/AmrinShah/user-management-system-nextjs.
cd user-management-syst

2. Install dependencies
npm install

3. Run Prisma migrations and generate client
npx prisma generate
npx prisma migrate dev --name init
This will create the database and the User table.

5. Start the development server
npm run dev

Then open:
http://localhost:3000

6.Test the application
- Go to Add User and create a new user.
- Verify the user appears in the Dashboard table with correct Name, Email, Role, Created Date.
- Test Edit and Delete actions.


Screenshots of Working Project

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Add User
![Add User](screenshots/add-user.png)

### Edit User
![Edit User](screenshots/edit-user.png)