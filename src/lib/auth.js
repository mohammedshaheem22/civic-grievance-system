export const departments = [
  "Roads & Public Works",
  "Electricity / Streetlights",
  "Drainage & Sewage",
  "Solid Waste Management",
];

export const users = [
  { username: "admin", password: "admin123", role: "admin", name: "Administrator" },
  { username: "roads", password: "roads123", role: "official", department: departments[0], name: "Roads Official" },
  { username: "lights", password: "lights123", role: "official", department: departments[1], name: "Streetlight Official" },
  { username: "drains", password: "drains123", role: "official", department: departments[2], name: "Drainage Official" },
  { username: "waste", password: "waste123", role: "official", department: departments[3], name: "Waste Official" },
];

export function getSession() {
  try { return JSON.parse(sessionStorage.getItem("civic_session")); } catch { return null; }
}
export function setSession(u) {
  sessionStorage.setItem("civic_session", JSON.stringify(u));
}
export function clearSession() {
  sessionStorage.removeItem("civic_session");
}