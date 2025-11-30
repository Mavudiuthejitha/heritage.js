// lib/db.js
import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "db.json");

function readDb() {
  try {
    const raw = fs.readFileSync(DB_PATH, "utf8");
    return JSON.parse(raw);
  } catch (e) {
    // initialize default structure
    const init = { users: [], monuments: [] };
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(init, null, 2), "utf8");
    return init;
  }
}

function writeDb(obj) {
  fs.writeFileSync(DB_PATH, JSON.stringify(obj, null, 2), "utf8");
}

export function getUsers() {
  return readDb().users;
}
export function getUserByEmail(email) {
  return getUsers().find((u) => u.email === email);
}
export function addUser(user) {
  const db = readDb();
  db.users.push(user);
  writeDb(db);
}
export function updateUser(email, patch) {
  const db = readDb();
  const idx = db.users.findIndex((u) => u.email === email);
  if (idx === -1) return null;
  db.users[idx] = { ...db.users[idx], ...patch };
  writeDb(db);
  return db.users[idx];
}

/* Monuments crud */
export function getMonuments() {
  return readDb().monuments;
}
export function getMonumentById(id) {
  const m = getMonuments().find((x) => x.id === id);
  return m || null;
}
export function addMonument(mon) {
  const db = readDb();
  db.monuments.push(mon);
  writeDb(db);
  return mon;
}
export function updateMonument(id, patch) {
  const db = readDb();
  const idx = db.monuments.findIndex((m) => m.id === id);
  if (idx === -1) return null;
  db.monuments[idx] = { ...db.monuments[idx], ...patch };
  writeDb(db);
  return db.monuments[idx];
}
export function deleteMonument(id) {
  const db = readDb();
  const idx = db.monuments.findIndex((m) => m.id === id);
  if (idx === -1) return false;
  db.monuments.splice(idx, 1);
  writeDb(db);
  return true;
}
