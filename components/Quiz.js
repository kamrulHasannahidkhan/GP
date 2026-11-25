"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useDB } from "./DBProvider";
import { shuffle } from "@/lib/select";
import { topicById } from "@/lib/topics";

export default function Quiz({ questions, title }) {
  const { record, db, toggleBookmark } = useDB();
  const items = useMemo(() => questions.map((q) => ({ ...q, order: shuffle(q.options.map((_, i) => i)) })), [questions]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [log, setLog] = useState([]);
  const [done, setDone] = useState(false);
  const cur = items[idx];

  const choose = useCallback((orig) => {
    if (picked !== null || !cur) return;
    const ok = orig === cur.answer;
    setPicked(orig);
    record(cur.id, ok);
    setLog((l) => [...l, { q: cur, ok }]);
  }, [picked, cur, record]);

  const next = useCallback(() => {
    if (picked === null) return;
    if (idx + 1 >= items.length) setDone(true);
    else { setIdx(idx + 1); setPicked(null); }
  }, [picked, idx, items.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (done || !cur) return;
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
    return (
      <div className="card">
        <h2>{title} - finished</h2>
        <p className="big">{score} / {log.length} <span className="muted">({Math.round((score / log.length) * 100)}%)</span></p>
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
  return (
    <div className="card">
      <div className="row between">
        <span className="muted">{title} · {idx + 1}/{items.length} · {topicById(cur.topic)?.title || "Custom"}</span>
        <button className={"star " + (saved ? "on" : "")} onClick={() => toggleBookmark(cur.id)} title="Save for later">{saved ? "★ Saved" : "☆ Save"}</button>
      </div>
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
          <b>{picked === cur.answer ? "Correct." : "Not quite."}</b> {cur.why || ""}
        </div>
      )}
      <div className="row">
        <button className="btn" onClick={next} disabled={picked === null}>{idx + 1 >= items.length ? "Finish" : "Next →"}</button>
        <span className="muted">Keys: 1-4 answer · Enter next</span>
      </div>
    </div>
  );
}
