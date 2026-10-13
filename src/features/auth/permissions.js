export const ROLE_PERMISSIONS = {
  employee: ["leave:read"],
  manager: ["leave:read", "leave:update", "employees:view"],
  admin: ["leave:read", "leave:update", "employees:view", "employees:update"],
};
