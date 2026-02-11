# HRMS Lite - Human Resource Management System

A lightweight, full-stack Human Resource Management System built with Next.js. It allows an admin to manage employee records and track daily attendance through a clean, professional interface.

## Live Demo

**Live Application URL:** _[Add your deployed Vercel URL here]_

## Tech Stack

| Layer      | Technology                                                   |
| ---------- | ------------------------------------------------------------ |
| Framework  | [Next.js 16](https://nextjs.org/) (App Router)              |
| Language   | TypeScript                                                   |
| Frontend   | React 19, Tailwind CSS, shadcn/ui, Lucide Icons             |
| Data Fetch | SWR (stale-while-revalidate)                                 |
| Validation | Zod (server-side schema validation)                          |
| Backend    | Next.js API Routes (RESTful)                                 |
| Data Store | In-memory store (easily swappable to any database)           |
| Deployment | Vercel                                                       |

## Features

### Core
- **Employee Management** - Add, view, and delete employee records with unique ID, name, email, and department
- **Attendance Tracking** - Mark daily attendance (Present/Absent) and view records per employee
- **RESTful API** - Full CRUD API with proper HTTP status codes and meaningful error messages
- **Server-side Validation** - Required fields, email format, duplicate employee handling via Zod schemas

### Bonus (Implemented)
- Filter attendance records by date
- Total present days displayed per employee
- Dashboard summary with counts and recent activity tables

### UI/UX
- Responsive sidebar navigation (collapsible on mobile)
- Loading skeletons, empty states, and error states throughout
- Toast notifications for all actions
- Confirmation dialogs before destructive actions (delete)
- Consistent typography, spacing, and color system

## Project Structure

```
app/
  page.tsx                        # Dashboard
  employees/
    page.tsx                      # Employee list
    new/page.tsx                  # Add new employee
  attendance/
    page.tsx                      # Attendance management
  api/
    dashboard/route.ts            # GET /api/dashboard
    employees/
      route.ts                    # GET, POST /api/employees
      [id]/route.ts               # GET, DELETE /api/employees/:id
    attendance/
      route.ts                    # GET, POST /api/attendance
      [employeeId]/route.ts       # GET /api/attendance/:employeeId
components/
  layout/                         # Sidebar, mobile nav, page header
  dashboard/                      # Summary cards, recent tables
  employees/                      # Employee table, add form
  attendance/                     # Mark form, attendance table
lib/
  types.ts                        # TypeScript interfaces
  validators.ts                   # Zod validation schemas
  store.ts                        # In-memory data store
  fetcher.ts                      # SWR fetcher utility
```

## Steps to Run Locally

### Prerequisites
- **Node.js** >= 18.x
- **pnpm** (recommended) or npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd hrms-lite

# 2. Install dependencies
pnpm install

# 3. Start the development server
pnpm dev
```

The app will be running at **http://localhost:3000**.

### Build for Production

```bash
pnpm build
pnpm start
```

## API Endpoints

| Method | Endpoint                      | Description                    |
| ------ | ----------------------------- | ------------------------------ |
| GET    | `/api/dashboard`              | Dashboard summary stats        |
| GET    | `/api/employees`              | List all employees             |
| POST   | `/api/employees`              | Add a new employee             |
| GET    | `/api/employees/:id`          | Get employee by ID             |
| DELETE | `/api/employees/:id`          | Delete an employee             |
| GET    | `/api/attendance`             | List all attendance records    |
| POST   | `/api/attendance`             | Mark attendance for an employee|
| GET    | `/api/attendance/:employeeId` | Get attendance for an employee |

## Assumptions & Limitations

- **Single admin user** - No authentication is implemented as per the assignment scope
- **In-memory data store** - Data resets on server restart. The store module (`lib/store.ts`) is designed with a clean interface that can be swapped to PostgreSQL, MongoDB, etc. with minimal changes
- **No leave management, payroll, or advanced HR features** - Out of scope per assignment guidelines
- **Employee ID** is auto-generated as a UUID; the user only provides name, email, and department
