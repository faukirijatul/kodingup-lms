# KodingUp - Learning Management System

A modern admin dashboard for a Learning Management System (LMS). It helps platform admins and instructors manage course curricula, schedule live sessions, oversee assignments, track enrolled students, and assign mentors across multi-tenant organizations. Built with React 19, TypeScript, Tailwind CSS v4, Radix UI, TanStack Query, and Tiptap rich text editing.

![React 19](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?logo=tailwindcss&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-5.103-FF4154?logo=reactquery&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-5.0-6E9F18?logo=vitest&logoColor=white)
![Tests Passed](https://img.shields.io/badge/Tests-322%20Passed-brightgreen?logo=vitest)

---

## Screenshots

<p>
  <img src="./docs/screenshots/login.png" width="49%" alt="Sign in" />
  <img src="./docs/screenshots/students.png" width="49%" alt="Students" />
</p>

<p>
  <img src="./docs/screenshots/courses.png" width="49%" alt="Courses" />
  <img src="./docs/screenshots/assignments.png" width="49%" alt="Assignments" />
</p>

<p>
  <img src="./docs/screenshots/schedule.png" width="49%" alt="Schedule" />
  <img src="./docs/screenshots/live-sessions.png" width="49%" alt="Live sessions" />
</p>

<p>
  <img src="./docs/screenshots/mentors.png" width="49%" alt="Mentors" />
  <img src="./docs/screenshots/organizations.png" width="49%" alt="Organizations" />
</p>

<p>
  <img src="./docs/screenshots/settings.png" width="49%" alt="Settings" />
</p>

---

## Overview

**KodingUp LMS** is an administrative dashboard for managing online education workflows. It empowers platform admins and instructors to manage course curricula, schedule live sessions, oversee assignments, track enrolled students, and assign mentors across multi-tenant organizations.

---

## Key Features

* **Course & Curriculum Management:** Create, edit, and publish courses, sections, and modules with rich-media support.
* **Rich Text Content Editor:** Built with **Tiptap**, supporting custom styling, task lists, tables, links, and inline image uploads via ImageKit.
* **Role-Based Workflows:** Protected and guest route authorization guards handling authenticated admins, mentors, and organization leads.
* **Interactive Data Tables & Pagination:** Debounced search filtering, custom pagination, and dynamic action dropdowns for managing students, courses, live sessions, and schedules.
* **Form Validation & Management:** Complex modal forms powered by **React Hook Form** and **Zod** schema validation.
* **Asynchronous State & Caching:** Automated server-state synchronization, request caching, and optimistic UI updates powered by **TanStack Query (React Query)**.
* **Accessible UI Component System:** Built with **Radix UI** primitives and **Tailwind CSS v4** for accessible dialogs, popovers, select dropdowns, and tooltips.

---

## Tech Stack

### Frontend Core
* **Framework / Library:** React 19, React DOM 19
* **Language:** TypeScript 6
* **Build Tool:** Vite 8
* **Routing:** React Router v7

### UI & Styling
* **Styling:** Tailwind CSS v4, `@tailwindcss/vite`
* **Primitives:** Radix UI Primitives (Dialog, Dropdown Menu, Select, Popover, Tooltip, Avatar, Slot)
* **Icons:** Lucide React
* **Toast Notifications:** Sonner
* **Rich Text Editor:** Tiptap Editor Core & Extensions

### State Management & Forms
* **Server State & Caching:** TanStack Query v5 (React Query)
* **Form Logic:** React Hook Form
* **Schema Validation:** Zod
* **Auth & Media:** Firebase Auth, ImageKit integration

### Testing & Quality Assurance
* **Test Runner:** Vitest v5
* **Testing Libraries:** React Testing Library, `@testing-library/user-event`, `@testing-library/jest-dom`, jsdom
* **Linting & Formatting:** ESLint 10, Prettier (`prettier-plugin-tailwindcss`)
* **Package Manager:** pnpm

---

## Project Architecture

```text
src/
├── assets/             # Static assets and images
├── components/         # Reusable UI primitives, tables, modals, & icons
├── configs/            # Third-party configurations (Firebase, ImageKit)
├── constants/          # App constants, pagination defaults, & course statuses
├── hooks/              # Feature-based custom hooks (assignments, courses, mentors, etc.)
├── layouts/            # Route layouts (DashboardLayout, AuthLayout)
├── lib/                # Utility functions and shared helper libraries
├── pages/              # Domain-driven feature pages
│   ├── Assignment/
│   ├── Auth/
│   ├── Course/
│   ├── Mentor/
│   ├── OrganizationsPage/
│   ├── SchedulePage/
│   └── StudentsPage/
├── providers/          # Top-level context providers (QueryProvider)
├── routes/             # Route configurations & auth guards (ProtectedRoute, GuestRoute)
├── schemas/            # Zod validation schemas for forms
├── services/           # HTTP services & API service modules
├── testing/            # Test setup, mock data, and test utilities
├── types/              # Global TypeScript interfaces and domain models
├── App.tsx             # Main application entry point
└── main.tsx            # DOM rendering entry point
```

---

## Getting Started

### Prerequisites

* Node.js 20+
* pnpm

### Setup

```bash
pnpm install
cp .env.example .env.local
# then fill in the VITE_* variables in .env.local
pnpm dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

### Environment Variables

Copy `.env.example` to `.env.local` and provide the following values:

| Variable | Description |
| --- | --- |
| `VITE_API_HOST` | Base URL of the backend API |
| `VITE_FIREBASE_API_KEY` | Firebase Web API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase app ID |
| `VITE_FIREBASE_MEASUREMENT_ID` | Firebase measurement ID |

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Vite dev server on port 3000 |
| `pnpm build` | Type-check and build for production |
| `pnpm preview` | Preview the production build locally |
| `pnpm lint` | Run ESLint |
| `pnpm test` | Run Vitest in watch mode |
| `pnpm test:run` | Run the full test suite once |

---

## Testing

The test suite runs without any environment configuration: Firebase is mocked and the timezone is pinned to `Asia/Jakarta` in the test setup, so `pnpm test:run` passes on any machine.
