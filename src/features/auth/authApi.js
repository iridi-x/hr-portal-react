import { permissionsForRole } from "./permissions";
import { findOne, insert } from "../../mocks/db.js";

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

// TODO:
// - connect this to an actual db or service
//
function stripPassword({ password: _, ...user }) {
  return user;
}

export async function login(email, password) {
  await delay(300);
  // sign-up stores emails lowercased, so compare the same way
  const normalized = email.trim().toLowerCase();
  const match = findOne(
    "users",
    (u) => u.email === normalized && u.password === password,
  );
  if (!match) throw { status: 401 };

  const { password: _, ...user } = match;
  sessionStorage.setItem("mockUserId", user.id);
  return { user, permissions: permissionsForRole(user.role) };
}

export async function getSession() {
  await delay(300);
  const id = Number(sessionStorage.getItem("mockUserId"));
  const match = findOne("users", (u) => u.id === id);
  if (!match) throw { status: 401 };
  const { password: _, ...user } = match;
  return { user, permissions: permissionsForRole(user.role) };
}

export async function logout() {
  sessionStorage.removeItem("mockUserId");
}

export async function signUp({ first_name, last_name, email, password }) {
  await delay(300);
  const normalized = email.trim().toLowerCase();
  if (findOne("users", (u) => u.email === normalized)) {
    throw { status: 409, message: "An account with that email already exists" };
  }
  const created = insert("users", {
    first_name,
    last_name,
    email: normalized,
    password,
    // no permissions until an admin assigns a real role
    role: "unassigned",
  });
  return stripPassword(created);
}
