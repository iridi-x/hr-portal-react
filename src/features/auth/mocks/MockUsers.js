export const mockUsers = [
  {
    id: 1,
    email: "test@test.com",
    password: "admin",
    name: "Ada",
    permissions: ["leave:read", "leave:update", "employees:update"],
  },
  {
    id: 2,
    email: "othertest@test.com",
    password: "user",
    name: "Vic",
    permissions: ["leave:read", "employees:view"],
  },
];
