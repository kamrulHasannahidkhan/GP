"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useDB } from "./DBProvider";
import { examById } from "@/lib/exams";

const L = "ABCDE";
const fmt = (s) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return (h ? h + ":" : "") + String(m).padStart(2, "0") + ":" + String(x).padStart(2, "0");
};
// text between exactly two underscores (__like this__) is underlined; blanks (______) stay as they are
const U = ({ text }) => text.split(/(?<!_)__(?!_)/).map((p, i) => (i % 2 ? <u key={i}>{p}</u> : <span key={i}>{p}</span>));
const runKey = (id) => "gpp_exam_run_" + id;

function grade(exam, answers) {
  let right = 0, wrong = 0;
  exam.questions.forEach((q, i) => {
    if (answers[i] === null || answers[i] === undefined) return;
    if (answers[i] === q.answer) right++;
    else wrong++;
  });
  const total = exam.questions.length;
  const score = Math.round((right - wrong * exam.negative) * 100) / 100;
  return { right, wrong, unattempted: total - right - wrong, total, score };
}

export default function ExamRunner({ id }) {
  const exam = examById(id);
  const { db, ready, saveExam } = useDB();
  const [phase, setPhase] = useState("intro");
  const [answers, setAnswers] = useState([]);
  const [flags, setFlags] = useState([]);
  const [idx, setIdx] = useState(0);
  const [endAt, setEndAt] = useState(0);
  const [left, setLeft] = useState(0);
  const [result, setResult] = useState(null);
  const [filter, setFilter] = useState("all");
  const [saved, setSaved] = useState(null);
  const done = useRef(false);
  const ref = useRef({});
  ref.current = { answers, left, endAt };

  useEffect(() => {
    if (!exam) return;
    try {
      const raw = localStorage.getItem(runKey(id));
      if (raw) setSaved(JSON.parse(raw));
    } catch {}
  }, [id, exam]);

  const begin = useCallback((s) => {
    const n = exam.questions.length;
    done.current = false;
    const e = s ? s.endAt : Date.now() + exam.minutes * 60000;
    setEndAt(e);
    setAnswers(s ? s.answers : Array(n).fill(null));
    setFlags(s ? s.flags : Array(n).fill(false));
    setIdx(s ? s.idx : 0);
    setLeft(Math.max(0, Math.ceil((e - Date.now()) / 1000)));
    setPhase("run");
  }, [exam]);

  const submit = useCallback(() => {
    if (done.current) return;
    done.current = true;
    const { answers: a, left: l } = ref.current;
    const g = grade(exam, a);
    const attempt = { at: Date.now(), ...g, seconds: Math.min(exam.minutes * 60, exam.minutes * 60 - l), answers: a };
    saveExam(exam.id, attempt);
    try { localStorage.removeItem(runKey(exam.id)); } catch {}
    setSaved(null);
    setResult(attempt);
    setFilter("all");
    setPhase("result");
    window.scrollTo?.(0, 0);
  }, [exam, saveExam]);

  // clock
  useEffect(() => {
    if (phase !== "run") return;
    const tick = () => {
      const l = Math.max(0, Math.ceil((ref.current.endAt - Date.now()) / 1000));
      setLeft(l);
      if (l === 0) submit();
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [phase, submit]);

  // keep progress so a refresh does not lose the exam
  useEffect(() => {
    if (phase !== "run") return;
    try { localStorage.setItem(runKey(id), JSON.stringify({ endAt, answers, flags, idx })); } catch {}
  }, [phase, id, endAt, answers, flags, idx]);

  const pick = useCallback((o) => {
    setAnswers((a) => { const b = [...a]; b[idx] = b[idx] === o ? null : o; return b; });
  }, [idx]);
  const toggleFlag = useCallback(() => setFlags((f) => { const b = [...f]; b[idx] = !b[idx]; return b; }), [idx]);

  useEffect(() => {
    if (phase !== "run" || !exam) return;
    const n = exam.questions.length;
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      const o = "abcde".indexOf(k);
      if (o >= 0) pick(o);
      else if (k >= "1" && k <= "5") pick(Number(k) - 1);
      else if (k === "arrowright" || k === "n") setIdx((i) => Math.min(i + 1, n - 1));
      else if (k === "arrowleft" || k === "p") setIdx((i) => Math.max(i - 1, 0));
      else if (k === "f") toggleFlag();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, exam, pick, toggleFlag]);

  if (!exam) return <p>Exam not found. <Link href="/exams">Back</Link></p>;
  if (!ready) return <p className="muted">Loading…</p>;

  const history = [...(db.exams?.[exam.id] || [])].reverse();
  const n = exam.questions.length;

  /* ---------------- intro ---------------- */
  if (phase === "intro") {
    const best = history.length ? Math.max(...history.map((h) => h.score)) : null;
    return (
      <>
        <p><Link href="/exams">← All exams</Link></p>
        <div className="card">
          <h1>{exam.title}</h1>
          <p className="muted">{exam.source}</p>
          <div className="grid4">
            <div className="card mini"><div className="big">{n}</div><div className="muted">questions</div></div>
            <div className="card mini"><div className="big">{exam.minutes}</div><div className="muted">minutes</div></div>
            <div className="card mini"><div className="big">+1</div><div className="muted">per correct</div></div>
            <div className="card mini"><div className="big">-{exam.negative}</div><div className="muted">per wrong</div></div>
          </div>
          <p>Options are A-E. Blank questions cost nothing. The timer starts when you press Start and the exam is submitted automatically at zero. If you refresh the page by mistake your progress is kept.</p>
          <p className="muted">Keys: A-E (or 1-5) choose · click the same option again to clear · N / P next / previous · F flag for review.</p>
          <div className="row">
            {saved && saved.endAt > Date.now() && <button className="btn" onClick={() => begin(saved)}>Resume unfinished attempt ({fmt(Math.ceil((saved.endAt - Date.now()) / 1000))} left)</button>}
            <button className={saved && saved.endAt > Date.now() ? "btn ghost" : "btn"} onClick={() => begin(null)}>Start new attempt</button>
          </div>
        </div>
        {history.length > 0 && (
          <div className="card">
            <h3>Your attempts {best !== null && <span className="muted">· best {best} / {n}</span>}</h3>
            <div className="tablewrap"><table className="tbl">
              <thead><tr><th>Date</th><th>Score</th><th>Right</th><th>Wrong</th><th>Blank</th><th>Time</th></tr></thead>
              <tbody>{history.map((h) => (
                <tr key={h.at}><td>{new Date(h.at).toLocaleString()}</td><td><b>{h.score}</b> / {h.total}</td><td>{h.right}</td><td>{h.wrong}</td><td>{h.unattempted}</td><td>{fmt(h.seconds)}</td></tr>
              ))}</tbody>
            </table></div>
          </div>
        )}
      </>
    );
  }

  /* ---------------- result ---------------- */
  if (phase === "result" && result) {
    const r = result;
    const pct = Math.round((r.score / r.total) * 100);
    const cats = {};
    exam.questions.forEach((q, i) => {
      const c = (cats[q.cat] = cats[q.cat] || { total: 0, right: 0, wrong: 0, blank: 0 });
      c.total++;
      const a = r.answers[i];
      if (a === null || a === undefined) c.blank++;
      else if (a === q.answer) c.right++;
      else c.wrong++;
    });
    const rows = exam.questions.map((q, i) => ({ q, i, a: r.answers[i] })).filter(({ q, a }) => {
      const st = a === null || a === undefined ? "blank" : a === q.answer ? "right" : "wrong";
      return filter === "all" || filter === st;
    });
    let prevCtx = null;
    return (
      <>
        <p><Link href="/exams">← All exams</Link></p>
        <div className="card">
          <h1>{exam.title}</h1>
          <p className="big">{r.score} <span className="muted">/ {r.total} ({pct}%)</span></p>
          <p className="muted">Right {r.right} · Wrong {r.wrong} (−{Math.round(r.wrong * exam.negative * 100) / 100}) · Blank {r.unattempted} · Time {fmt(r.seconds)}</p>
          <div className="tablewrap"><table className="tbl">
            <thead><tr><th>Category</th><th>Total</th><th>Right</th><th>Wrong</th><th>Blank</th><th>Accuracy</th></tr></thead>
            <tbody>{Object.entries(cats).map(([k, c]) => (
              <tr key={k}><td>{k}</td><td>{c.total}</td><td>{c.right}</td><td>{c.wrong}</td><td>{c.blank}</td><td>{Math.round((c.right / c.total) * 100)}%</td></tr>
            ))}</tbody>
          </table></div>
          <div className="row">
            <button className="btn" onClick={() => { setPhase("intro"); }}>Back to start</button>
            <button className="btn ghost" onClick={() => begin(null)}>Retake</button>
          </div>
        </div>

        <div className="row">
          {["all", "wrong", "blank", "right"].map((f) => (
            <button key={f} className={"btn " + (filter === f ? "" : "ghost")} onClick={() => setFilter(f)}>{f[0].toUpperCase() + f.slice(1)}</button>
          ))}
        </div>

        {rows.map(({ q, i, a }) => {
          const showCtx = q.ctx && q.ctx !== prevCtx;
          if (q.ctx) prevCtx = q.ctx;
          const st = a === null || a === undefined ? "blank" : a === q.answer ? "right" : "wrong";
          return (
            <div className="card" key={i}>
              {showCtx && <div className="ctx">{q.ctx}</div>}
              <div className="row between">
                <b>Question {q.n}</b>
                <span className={"tag " + st}>{st === "right" ? "Correct" : st === "wrong" ? "Wrong" : "Not answered"}</span>
              </div>
              <p className="qtext"><U text={q.text} /></p>
              <div className="opts">
                {q.options.map((o, k) => {
                  let cls = "opt static";
                  if (k === q.answer) cls += " right";
                  else if (k === a) cls += " wrong";
                  return <div key={k} className={cls}><span className="key">{L[k]}</span>{o}{k === a ? <em> (your answer)</em> : null}</div>;
                })}
              </div>
              <div className="explain good"><b>Answer: {L[q.answer]}.</b>
                <div className="pre">{q.why}</div></div>
            </div>
          );
        })}
      </>
    );
  }

  /* ---------------- running ---------------- */
  const q = exam.questions[idx];
  const answeredCount = answers.filter((a) => a !== null && a !== undefined).length;
  const low = left <= 300;
  return (
    <div className="examgrid">
      <div>
        <div className="card examhead">
          <div className="row between">
            <b>{exam.title}</b>
            <span className={"clock " + (low ? "low" : "")}>⏱ {fmt(left)}</span>
          </div>
          <span className="muted">Question {idx + 1} of {n} · answered {answeredCount}/{n}</span>
        </div>
        <div className="card">
          {q.ctx && <div className="ctx">{q.ctx}</div>}
          <p className="qtext"><b>{q.n}.</b> <U text={q.text} /></p>
          <div className="opts">
            {q.options.map((o, k) => (
              <button key={k} className={"opt " + (answers[idx] === k ? "picked" : "")} onClick={() => pick(k)}>
                <span className="key">{L[k]}</span>{o}
              </button>
            ))}
          </div>
          <div className="row">
            <button className="btn ghost" onClick={() => setIdx(Math.max(0, idx - 1))} disabled={idx === 0}>← Previous</button>
            <button className="btn" onClick={() => setIdx(Math.min(n - 1, idx + 1))} disabled={idx === n - 1}>Next →</button>
            <button className={"btn ghost " + (flags[idx] ? "flagged" : "")} onClick={toggleFlag}>{flags[idx] ? "⚑ Flagged" : "⚐ Flag"}</button>
            {answers[idx] !== null && answers[idx] !== undefined && <button className="btn ghost" onClick={() => pick(answers[idx])}>Clear answer</button>}
          </div>
        </div>
      </div>
      <div className="card palette">
        <h3>Questions</h3>
        <div className="pal">
          {exam.questions.map((x, i) => {
            const a = answers[i] !== null && answers[i] !== undefined;
            return <button key={i} className={"pn " + (a ? "ans " : "") + (flags[i] ? "flg " : "") + (i === idx ? "cur" : "")} onClick={() => setIdx(i)}>{i + 1}</button>;
          })}
        </div>
        <p className="muted"><span className="dot ans" /> answered · <span className="dot flg" /> flagged · blank = not answered</p>
        <button className="btn" onClick={() => { const blank = n - answeredCount; if (confirm(blank ? `You have ${blank} unanswered question(s). Submit now?` : "Submit your exam?")) submit(); }}>Submit exam</button>
      </div>
    </div>
  );
}
