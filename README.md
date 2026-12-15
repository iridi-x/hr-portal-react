# HR Portal

A React single-page HR portal built with Vite, Redux Toolkit, and React Router. Users log in to request leave, managers review leave requests, and admins manage employee profiles and roles. Access is controlled by role-based permissions.

There is no backend. Data is stored in the browser's `localStorage` through a mock database.

## Getting started

Requires Node.js and npm.

```sh
npm install
npm run dev
```

Other scripts:

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run build`   | Build for production into `dist/` |
| `npm run preview` | Serve the production build        |
| `npm run lint`    | Run ESLint                        |

## Test accounts

| Role     | Email                | Password  |
| -------- | -------------------- | --------- |
| Admin    | `test@test.com`      | `admin`   |
| Manager  | `manager@test.com`   | `manager` |
| Employee | `othertest@test.com` | `user`    |

New accounts created through the sign-up page start with the `unassigned` role and have no permissions until an admin assigns a role from the Employees page.

## Roles and permissions

Authorization is based on permission strings, not role names. Roles map to permissions in `src/features/auth/permissions.js`. Permissions are loaded at login, so a role change takes effect on the user's next login.

| Permission         | Employee | Manager | Admin |
| ------------------ | :------: | :-----: | :---: |
| `leave:read`       |    x     |    x    |   x   |
| `leave:create`     |    x     |    x    |   x   |
| `leave:update`     |          |    x    |   x   |
| `leave:approve`    |          |    x    |   x   |
| `employees:view`   |          |    x    |   x   |
| `employees:update` |          |         |   x   |

## Pages

| Route            | Permission       | Description                                                         |
| ---------------- | ---------------- | ------------------------------------------------------------------- |
| `/login`         | Logged out only  | Log in                                                              |
| `/signup`        | Logged out only  | Create an account                                                   |
| `/homepage`      | Logged in        | Home; shows a notice to users who have no role yet                  |
| `/myleave`       | `leave:read`     | Submit leave requests and view your own request history             |
| `/manageleave`   | `leave:approve`  | Filter all requests by status; approve or reject others' requests   |
| `/employees`     | `employees:view` | Searchable employee list with a pending accounts section            |
| `/employees/:id` | `employees:view` | Employee profile; editable with `employees:update`, read-only otherwise |
| `/forbidden`     | Logged in        | Shown when a route's permission check fails                         |

## Project structure

```
src/
  app/           Redux store
  components/    Reusable UI components
  features/      Redux slices and API modules (auth, employees, leave)
  hooks/         useCan permission hook
  layouts/       Root and auth layouts
  middleware/    Redux logger middleware
  mocks/         localStorage mock database and seed data
  pages/         Route pages
  routes/        Router config and route guards
  styles/        Design tokens and global styles
```

Route guards in `src/routes/guards/`:

- `RequireAuth` redirects logged-out users to `/login`.
- `RequireGuest` redirects logged-in users away from `/login` and `/signup`.
- `RequirePermission` redirects to `/forbidden` when the user lacks the route's permission.

## Mock database

`src/mocks/db.js` stores all data under the `hrportal:db` key in `localStorage`, and the session user id is kept in `sessionStorage`. Seed data is in `src/mocks/seed/`.

- To reset the data, delete the `hrportal:db` key in the browser's dev tools, or increase `SEED_VERSION` in `db.js` after changing seed data.
- Each browser tab has its own login session, but all tabs on the same origin share the same data.
- Connecting a real backend only requires changing the API modules (`authApi.js`, `employeesApi.js`, `leaveApi.js`).
