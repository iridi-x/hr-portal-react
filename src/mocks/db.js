import { mockUsers } from "./seed/MockUsers";
import { seedLeave } from "./seed/MockLeave";

const DB_KEY = "hrportal:db";
const SEED_VERSION = 2;

function seed() {
  const db = { version: SEED_VERSION, users: mockUsers, leave: seedLeave };
  localStorage.setItem(DB_KEY, JSON.stringify(db));
  return db;
}

function load() {
  try {
    const db = JSON.parse(localStorage.getItem(DB_KEY));
    if (db?.version === SEED_VERSION) return db;
  } catch (e) {
    console.log("Error loading mock database: ", e);
  }
  return seed();
}

function save(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

export function getAll(table) {
  return load()[table];
}

export function findOne(table, predicate) {
  return load()[table].find(predicate) ?? null;
}

export function insert(table, record) {
  const db = load();
  const id = Math.max(0, ...db[table].map((r) => r.id)) + 1; // auto increment
  const row = { ...record, id };
  db[table].push(row);
  save(db);
  return row;
}

export function resetDb() {
  return seed();
}

export function update(table, id, changes) {
  const db = load();
  const row = db[table].find((r) => r.id === id);
  if (!row) throw { status: 404, message: "Record not found" };
  Object.assign(row, changes);
  save(db);
  return row;
}
