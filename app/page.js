"use client";
import Link from "next/link";
import { TOPICS } from "@/lib/topics";
import { EXAMS } from "@/lib/exams";
import { dayStreak } from "@/lib/select";
import { useDB } from "@/components/DBProvider";

export default function Home() {
  const { db, ready, allQuestions } = useDB();
  if (!ready) return <p className="muted">Loading…</p>;

  const stat = (qs) => {
    let seen = 0, mastered = 0, n = 0, c = 0;
    for (const q of qs) {
      const s = db.q[q.id];
      if (s && s.n) { seen++; n += s.n; c += s.c; if (s.streak >= 2) mastered++; }
    }
    return { total: qs.length, seen, mastered, acc: n ? Math.round((c / n) * 100) : null, n };
  };
  const all = stat(allQuestions);
  const today = db.days[new Date().toLocaleDateString("en-CA")] || { n: 0, c: 0 };
  const streak = dayStreak(db.days);

  return (
    <>
      <h1>Your grammar practice</h1>
      <div className="grid4">
        <div className="card mini"><div className="big">{all.mastered}/{all.total}</div><div className="muted">mastered (2 right in a row)</div></div>
        <div className="card mini"><div className="big">{all.acc === null ? "-" : all.acc + "%"}</div><div className="muted">overall accuracy</div></div>
        <div className="card mini"><div className="big">{today.n}</div><div className="muted">answered today</div></div>
        <div className="card mini"><div className="big">{streak} 🔥</div><div className="muted">day streak</div></div>
      </div>

      <div className="row between"><h2>Mock exams</h2><Link href="/exams">All exams →</Link></div>
      <div className="grid">
        {EXAMS.map((e) => {
          const h = db.exams?.[e.id] || [];
          const best = h.length ? Math.max(...h.map((x) => x.score)) : null;
          const last = h.length ? h[h.length - 1] : null;
          return (
            <div key={e.id} className="card">
              <h3>{e.title}</h3>
              <p className="muted">{e.questions.length} questions · {e.minutes} min · −{e.negative} per wrong</p>
              <p className="muted">{h.length ? `${h.length} attempt(s) · best ${best}/${e.questions.length} · last ${last.score}` : "Not attempted yet"}</p>
              <div className="row"><Link className="btn" href={`/exams/${e.id}`}>{h.length ? "Take again" : "Start exam"}</Link></div>
            </div>
          );
        })}
      </div>

      <h2>Topics</h2>
      <div className="grid">
        {TOPICS.map((t) => {
          const qs = allQuestions.filter((q) => q.topic === t.id);
          const s = stat(qs);
          const pct = s.total ? Math.round((s.mastered / s.total) * 100) : 0;
          return (
            <div key={t.id} className="card">
              <h3>{t.title}</h3>
              <p className="muted">From: {t.pdf}</p>
              <div className="bar"><div style={{ width: pct + "%" }} /></div>
              <p className="muted">{s.mastered}/{s.total} mastered · {s.seen} seen · {s.acc === null ? "no attempts" : s.acc + "% accuracy"}</p>
              <div className="row">
                <Link className="btn ghost" href={`/topic/${t.id}`}>Study notes</Link>
                <Link className="btn" href={`/practice?topic=${t.id}&mode=smart&n=10`}>Practice 10</Link>
                <Link className="btn ghost" href={`/practice?topic=${t.id}&mode=all`}>All {s.total}</Link>
              </div>
            </div>
          );
        })}
      </div>
      <p className="muted">Tip: 'Practice' picks questions you have not seen or keep missing first. A question counts as mastered after 2 correct answers in a row.</p>
    </>
  );
}
