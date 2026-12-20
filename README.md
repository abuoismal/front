# Task Management System — Angular Frontend

Angular 14 workspace with two interfaces for the task management system: an **admin** app (manage users, assign and track tasks) and a **user** app (view assigned tasks, mark them complete). Built with reusable components, Reactive Forms, routing with auth guards, HTTP interceptors, Angular Material, and Arabic/English i18n (ngx-translate).

Paired backend: [tasks-BE-main](https://github.com/abuoismal/tasks-BE-main) (Node.js/Express, JWT, Swagger) — it has a zero-setup demo mode, so the full system runs locally with no database or secrets.

## Run the full system locally

Prerequisite: Node.js 16 or newer (tested on Node 24).

**1. Start the backend** (in its own terminal):

```bash
git clone https://github.com/abuoismal/tasks-BE-main.git
cd tasks-BE-main
npm ci
npm run demo        # API on http://localhost:3000, seeded demo data
```

**2. Start a frontend app** (this repo):

```bash
git clone https://github.com/abuoismal/front.git
cd front/CRUD-tasks-ui-code
npm ci
npm run start:admin   # admin app → http://localhost:4200
# or, in another terminal:
npm run start:user    # user app  → http://localhost:4201
```

The dev environments point at the local backend (`http://localhost:3000`) by default.

### Demo accounts

| App   | Email              | Password    |
|-------|--------------------|-------------|
| Admin | `admin@demo.local` | `admin1234` |
| User  | `user@demo.local`  | `user1234`  |

You can also register a new user account from the user app; demo data resets when the backend restarts.

## Production builds

```bash
npm run build:admin   # → dist/admin
npm run build:user    # → dist/user
```

Production environments (`environment.prod.ts`) point at the hosted API on Render; change `baseApi` there to deploy against your own backend.

## Features

- Task CRUD with assignment, deadlines, status filtering, and pagination
- User management: list, activate/deactivate, delete (admin)
- Reactive Forms with validation, auth guards (CanActivate/CanActivateChild), HTTP interceptors
- Arabic/English localization with ngx-translate, Angular Material + Bootstrap UI

## Tech stack

Angular 14, TypeScript, RxJS, Angular Material, Bootstrap, ngx-translate, ngx-pagination, ngx-toastr.

## Project structure

```
CRUD-tasks-ui-code/
  projects/
    admin/   # admin interface (port 4200 in dev)
    user/    # user interface (port 4201 in dev)
```
