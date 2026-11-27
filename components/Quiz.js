"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useDB } from "./DBProvider";
import { shuffle } from "@/lib/select";
import { topicById } from "@/lib/topics";

const LIMITS = [0, 15, 30, 45, 60, 90];
const fmt = (s) => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");

export default function Quiz({ questions, title }) {
  const { record, db, toggleBookmark } = useDB();
  const items = useMemo(() => questions.map((q) => ({ ...q, order: shuffle(q.options.map((_, i) => i)) })), [questions]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null); // null = not answered, -1 = time ran out
  const [log, setLog] = useState([]);
  const [done, setDone] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [qSec, setQSec] = useState(0);
  const [limit, setLimit] = useState(0);
  const cur = items[idx];

  useEffect(() => {
    try { setLimit(Number(localStorage.getItem("gpp_limit")) || 0); } catch {}
  }, []);

  // total clock
  useEffect(() => {
    if (done) return;
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [done]);

  // per-question clock (stops once answered)
  useEffect(() => {
    if (done || picked !== null) return;
    const id = setInterval(() => setQSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [done, picked, idx]);

  const choose = useCallback((orig) => {
    if (picked !== null || !cur) return;
    const ok = orig === cur.answer;
    setPicked(orig);
    record(cur.id, ok);
    setLog((l) => [...l, { q: cur, ok }]);
  }, [picked, cur, record]);

  // time limit reached
  useEffect(() => {
    if (limit > 0 && picked === null && !done && cur && qSec >= limit) {
      setPicked(-1);
      record(cur.id, false);
      setLog((l) => [...l, { q: cur, ok: false }]);
    }
  }, [qSec, limit, picked, done, cur, record]);

  const next = useCallback(() => {
    if (picked === null) return;
    if (idx + 1 >= items.length) setDone(true);
    else { setIdx(idx + 1); setPicked(null); setQSec(0); }
  }, [picked, idx, items.length]);

  const changeLimit = (v) => {
    setLimit(v);
    setQSec(0);
    try { localStorage.setItem("gpp_limit", String(v)); } catch {}
  };

  useEffect(() => {
    const onKey = (e) => {
      if (done || !cur || e.target.tagName === "SELECT") return;
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= cur.order.length) choose(cur.order[n - 1]);
      if (e.key === "Enter" || e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cur, choose, next, done]);

  if (!items.length) return <div className="card"><p>No questions match this selection yet.</p><Link className="btn" href="/">Back</Link></div>;

  if (done) {
    const score = log.filter((l) => l.ok).length;
    const wrong = log.filter((l) => !l.ok);
    const avg = log.length ? Math.round(elapsed / log.length) : 0;
    return (
      <div className="card">
        <h2>{title} - finished</h2>
        <p className="big">{score} / {log.length} <span className="muted">({Math.round((score / log.length) * 100)}%)</span></p>
        <p className="muted">⏱ Total time {fmt(elapsed)} · average {avg}s per question</p>
        {wrong.length > 0 && <h3>Review these</h3>}
        {wrong.map(({ q }) => (
          <div key={q.id} className="review">
            <p>{q.text}</p>
            <p><b>Answer:</b> {q.options[q.answer]}</p>
            <p className="muted">{q.why}</p>
          </div>
        ))}
        <div className="row">
          <button className="btn" onClick={() => location.reload()}>Practice again</button>
          <Link className="btn ghost" href="/">Dashboard</Link>
        </div>
      </div>
    );
  }

  const saved = db.bookmarks.includes(cur.id);
  const left = limit > 0 ? Math.max(limit - qSec, 0) : null;
  return (
    <div className="card">
      <div className="row between">
        <span className="muted">{title} · {idx + 1}/{items.length} · {topicById(cur.topic)?.title || "Custom"}</span>
        <button className={"star " + (saved ? "on" : "")} onClick={() => toggleBookmark(cur.id)} title="Save for later">{saved ? "★ Saved" : "☆ Save"}</button>
      </div>

      <div className="timerbar">
        <span className="timer">⏱ {fmt(elapsed)}</span>
        {left !== null && <span className={"timer q " + (picked === null && left <= 5 ? "low" : "")}>⏳ {left}s</span>}
        <label className="limit">Limit
          <select value={limit} onChange={(e) => changeLimit(Number(e.target.value))}>
            {LIMITS.map((v) => <option key={v} value={v}>{v === 0 ? "Off" : v + "s"}</option>)}
          </select>
        </label>
      </div>
      {left !== null && <div className="bar"><div className={left <= 5 ? "low" : ""} style={{ width: (left / limit) * 100 + "%" }} /></div>}

      <h2 className="q">{cur.text}</h2>
      <div className="opts">
        {cur.order.map((orig, k) => {
          let cls = "opt";
          if (picked !== null) {
            if (orig === cur.answer) cls += " right";
            else if (orig === picked) cls += " wrong";
          }
          return (
            <button key={orig} className={cls} onClick={() => choose(orig)} disabled={picked !== null}>
              <span className="key">{k + 1}</span>{cur.options[orig]}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className={"explain " + (picked === cur.answer ? "good" : "bad")}>
          <b>{picked === -1 ? "Time's up." : picked === cur.answer ? "Correct." : "Not quite."}</b> {cur.why || ""}
        </div>
      )}
      <div className="row">
        <button className="btn" onClick={next} disabled={picked === null}>{idx + 1 >= items.length ? "Finish" : "Next →"}</button>
        <span className="muted">Keys: 1-4 answer · Enter next</span>
      </div>
    </div>
  );
}
