import { getAll, update } from "../../mocks/db";

const delay = (ms) => new Promise((r) => setTimeout(r, ms));
const stripPassword = ({ password: _, ...user }) => user;

export async function getEmployees() {
  await delay(300);
  return getAll("users").map(stripPassword);
}

export async function updateEmployee(id, changes) {
  await delay(300);
  // never let the form overwrite id or password
  const { id: _id, password: _pw, ...safe } = changes;
  return stripPassword(update("users", id, safe));
}
