import { mockUsers } from "./mocks/MockUsers";

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

// TODO:
// - connect this to an actual db or service

export async function login(email, password) {
  await delay(300);
  const match = mockUsers.find(
    (u) => u.email === email && u.password === password,
  );
  if (!match) throw { status: 401 };

  const { password: _, ...user } = match;
  sessionStorage.setItem("mockUserId", user.id);
  return { user, permissions: user.permissions };
}

export async function getSession() {
  await delay(300);
  const id = Number(sessionStorage.getItem("mockUserId"));
  const match = mockUsers.find((u) => u.id === id);
  if (!match) throw { status: 401 };
  const { password: _, ...user } = match;
  return { user, permissions: user.permissions };
}

export async function logout() {
  sessionStorage.removeItem("mockUserId");
}
