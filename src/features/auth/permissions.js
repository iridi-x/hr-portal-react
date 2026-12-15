export const ROLE_PERMISSIONS = {
  employee: ["leave:read", "leave:create"],
  manager: [
    "leave:read",
    "leave:update",
    "leave:create",
    "leave:approve",
    "employees:view",
  ],
  admin: [
    "leave:read",
    "leave:create",
    "leave:update",
    "leave:approve",
    "employees:view",
    "employees:update",
  ],
};

export function permissionsForRole(role) {
  return ROLE_PERMISSIONS[role] ?? [];
}
