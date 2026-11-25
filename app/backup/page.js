"use client";
import { useRef, useState } from "react";
import { useDB } from "@/components/DBProvider";
import { downloadJSON } from "@/lib/storage";

export default function BackupPage() {
  const { db, file, linkFile, reconnect, restoreFromLinked, unlinkFile, saveNow, importDB, resetAll } = useDB();
  const [msg, setMsg] = useState("");
  const input = useRef(null);
  const mode = useRef("merge");
  const run = (fn) => async () => { try { setMsg(""); await fn(); } catch (e) { if (e.name !== "AbortError") setMsg(e.message || String(e)); } };

  const onFile = async (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    try {
      importDB(JSON.parse(await f.text()), mode.current);
      setMsg("Imported (" + mode.current + ").");
    } catch (err) { setMsg(err.message); }
  };
  const pickImport = (m) => { mode.current = m; input.current.click(); };
  const answered = Object.values(db.q).reduce((a, s) => a + s.n, 0);

  return (
    <>
      <h1>Backup & storage</h1>
      <div className="card">
        <h3>Where your data lives</h3>
        <p>Your progress ({answered} answers, {db.bookmarks.length} saved, {db.custom.length} custom questions) is stored in this browser on your PC (localStorage) and works offline. It is private to this address (use the same <code>localhost:3000</code> every time) and disappears if you clear browser data. So keep a backup file on your PC.</p>
      </div>

      <div className="card">
        <h3>1. Auto-save to a file on your PC (Chrome / Edge)</h3>
        {!file.name && <>
          <p>Choose a file once (for example in Documents). After every answer the app writes your progress into it.</p>
          <button className="btn" onClick={run(linkFile)}>Choose backup file…</button>
        </>}
        {file.name && <>
          <p>Linked file: <b>{file.name}</b> · {file.granted ? "auto-save is ON" : "permission needed after restart"}{file.savedAt ? " · last saved " + new Date(file.savedAt).toLocaleTimeString() : ""}</p>
          {file.error && <p className="bad-text">{file.error}</p>}
          <div className="row">
            {!file.granted && <button className="btn" onClick={run(reconnect)}>Reconnect</button>}
            <button className="btn ghost" onClick={run(saveNow)}>Save now</button>
            <button className="btn ghost" onClick={run(restoreFromLinked)}>Restore from this file</button>
            <button className="btn ghost" onClick={run(unlinkFile)}>Unlink</button>
          </div>
        </>}
      </div>

      <div className="card">
        <h3>2. Manual backup (any browser)</h3>
        <div className="row">
          <button className="btn" onClick={() => downloadJSON(db)}>Download backup (.json)</button>
          <button className="btn ghost" onClick={() => pickImport("merge")}>Import & merge</button>
          <button className="btn ghost" onClick={() => pickImport("replace")}>Import & replace</button>
        </div>
        <input ref={input} type="file" accept="application/json,.json" hidden onChange={onFile} />
        <p className="muted">Merge keeps the better stats from both. Replace overwrites everything with the file.</p>
      </div>

      <div className="card">
        <h3>Reset</h3>
        <button className="btn ghost" onClick={() => { if (confirm("Delete ALL progress, saved questions and custom questions?")) resetAll(); }}>Reset everything</button>
      </div>
      {msg && <p><b>{msg}</b></p>}
    </>
  );
}
