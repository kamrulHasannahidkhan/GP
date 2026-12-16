const KEY = "gpp_db_v1";

export const emptyDB = () => ({ v: 1, q: {}, bookmarks: [], custom: [], days: {}, exams: {}, updated: 0 });

export function loadLocal() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...emptyDB(), ...JSON.parse(raw) } : emptyDB();
  } catch {
    return emptyDB();
  }
}

export function saveLocal(db) {
  try {
    localStorage.setItem(KEY, JSON.stringify(db));
  } catch {}
}

function idb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open("gpp_handles", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("h");
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
export async function saveHandle(h) {
  const d = await idb();
  return new Promise((res, rej) => {
    const tx = d.transaction("h", "readwrite");
    tx.objectStore("h").put(h, "backup");
    tx.oncomplete = res;
    tx.onerror = () => rej(tx.error);
  });
}
export async function getHandle() {
  const d = await idb();
  return new Promise((res, rej) => {
    const r = d.transaction("h").objectStore("h").get("backup");
    r.onsuccess = () => res(r.result || null);
    r.onerror = () => rej(r.error);
  });
}
export async function clearHandle() {
  const d = await idb();
  return new Promise((res) => {
    const tx = d.transaction("h", "readwrite");
    tx.objectStore("h").delete("backup");
    tx.oncomplete = res;
  });
}
export async function writeFile(handle, db) {
  const w = await handle.createWritable();
  await w.write(JSON.stringify(db, null, 2));
  await w.close();
}
export async function readFile(handle) {
  const f = await handle.getFile();
  return JSON.parse(await f.text());
}

export function downloadJSON(db) {
  const blob = new Blob([JSON.stringify(db, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "grammar-practice-backup-" + new Date().toLocaleDateString("en-CA") + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export function mergeDB(a, b) {
  const out = structuredClone(a);
  out.exams = out.exams || {};
  for (const [id, s] of Object.entries(b.q || {})) {
    const t = out.q[id];
    if (!t || (s.n || 0) > (t.n || 0)) out.q[id] = s;
  }
  out.bookmarks = [...new Set([...(a.bookmarks || []), ...(b.bookmarks || [])])];
  const ids = new Set((a.custom || []).map((x) => x.id));
  out.custom = [...(a.custom || []), ...(b.custom || []).filter((x) => !ids.has(x.id))];
  for (const [d, v] of Object.entries(b.days || {})) {
    const t = out.days[d];
    if (!t || v.n > t.n) out.days[d] = v;
  }
  for (const [eid, list] of Object.entries(b.exams || {})) {
    const have = new Set((out.exams[eid] || []).map((x) => x.at));
    out.exams[eid] = [...(out.exams[eid] || []), ...list.filter((x) => !have.has(x.at))].sort((x, y) => x.at - y.at);
  }
  return out;
}

export const isValidDB = (o) => o && typeof o === "object" && o.v === 1 && typeof o.q === "object";
