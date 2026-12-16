"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { bank } from "@/lib/questions";
import * as S from "@/lib/storage";

const Ctx = createContext(null);
export const useDB = () => useContext(Ctx);
const RW = { mode: "readwrite" };

export default function DBProvider({ children }) {
  const [db, setDb] = useState(S.emptyDB());
  const [ready, setReady] = useState(false);
  const [file, setFile] = useState({ name: null, granted: false, savedAt: null, error: null });
  const dbRef = useRef(db);
  const handleRef = useRef(null);
  const timer = useRef(null);

  useEffect(() => {
    const d = S.loadLocal();
    dbRef.current = d;
    setDb(d);
    setReady(true);
    (async () => {
      try {
        const h = await S.getHandle();
        if (h) {
          handleRef.current = h;
          const g = (await h.queryPermission(RW)) === "granted";
          setFile((f) => ({ ...f, name: h.name, granted: g }));
        }
      } catch {}
    })();
  }, []);

  const flush = useCallback(async () => {
    const h = handleRef.current;
    if (!h) return;
    try {
      if ((await h.queryPermission(RW)) !== "granted") {
        setFile((f) => ({ ...f, granted: false }));
        return;
      }
      await S.writeFile(h, dbRef.current);
      setFile((f) => ({ ...f, granted: true, savedAt: Date.now(), error: null }));
    } catch (e) {
      setFile((f) => ({ ...f, error: String(e.message || e) }));
    }
  }, []);

  const commit = useCallback((next) => {
    next.updated = Date.now();
    dbRef.current = next;
    setDb(next);
    S.saveLocal(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(flush, 600);
  }, [flush]);

  const update = useCallback((fn) => commit(fn(structuredClone(dbRef.current))), [commit]);

  const record = useCallback((id, ok) => update((d) => {
    const s = d.q[id] || { n: 0, c: 0, streak: 0 };
    s.n++;
    if (ok) { s.c++; s.streak++; } else s.streak = 0;
    s.last = Date.now();
    d.q[id] = s;
    const day = new Date().toLocaleDateString("en-CA");
    const t = d.days[day] || { n: 0, c: 0 };
    t.n++;
    if (ok) t.c++;
    d.days[day] = t;
    return d;
  }), [update]);

  const toggleBookmark = useCallback((id) => update((d) => {
    d.bookmarks = d.bookmarks.includes(id) ? d.bookmarks.filter((x) => x !== id) : [...d.bookmarks, id];
    return d;
  }), [update]);

  const addCustom = useCallback((list) => update((d) => { d.custom = [...d.custom, ...list]; return d; }), [update]);
  const removeCustom = useCallback((id) => update((d) => { d.custom = d.custom.filter((x) => x.id !== id); return d; }), [update]);
  const saveExam = useCallback((id, attempt) => update((d) => {
    d.exams = d.exams || {};
    d.exams[id] = [...(d.exams[id] || []), attempt];
    return d;
  }), [update]);
  const resetAll = useCallback(() => commit(S.emptyDB()), [commit]);

  const importDB = useCallback((obj, mode) => {
    if (!S.isValidDB(obj)) throw new Error("This is not a Grammar Practice backup file.");
    commit(mode === "replace" ? { ...S.emptyDB(), ...obj } : S.mergeDB(dbRef.current, obj));
  }, [commit]);

  // ---- backup file on your PC
  const linkFile = useCallback(async () => {
    if (!window.showSaveFilePicker) throw new Error("Your browser cannot auto-save to a file. Use Chrome or Edge, or use Download backup.");
    const h = await window.showSaveFilePicker({
      suggestedName: "grammar-practice-backup.json",
      types: [{ description: "JSON backup", accept: { "application/json": [".json"] } }],
    });
    await S.saveHandle(h);
    handleRef.current = h;
    setFile({ name: h.name, granted: true, savedAt: null, error: null });
    await flush();
  }, [flush]);

  const reconnect = useCallback(async () => {
    const h = handleRef.current;
    if (!h) return;
    const g = (await h.requestPermission(RW)) === "granted";
    setFile((f) => ({ ...f, granted: g }));
    if (g) await flush();
  }, [flush]);

  const restoreFromLinked = useCallback(async () => {
    const h = handleRef.current;
    if (!h) return;
    if ((await h.requestPermission(RW)) !== "granted") throw new Error("Permission denied.");
    importDB(await S.readFile(h), "replace");
  }, [importDB]);

  const unlinkFile = useCallback(async () => {
    await S.clearHandle();
    handleRef.current = null;
    setFile({ name: null, granted: false, savedAt: null, error: null });
  }, []);

  const allQuestions = useMemo(() => [...bank, ...db.custom], [db.custom]);

  const value = {
    db, ready, allQuestions, file,
    record, toggleBookmark, addCustom, removeCustom, resetAll, importDB, saveExam,
    linkFile, reconnect, restoreFromLinked, unlinkFile, saveNow: flush,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
