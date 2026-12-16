"use client";
import Link from "next/link";
import { EXAMS } from "@/lib/exams";
import { useDB } from "@/components/DBProvider";

export default function ExamsPage() {
  const { db, ready } = useDB();
  if (!ready) return <p className="muted">Loading…</p>;
  return (
    <>
      <h1>Mock exams</h1>
      <p className="muted">Timed tests with negative marking. Your scores are saved in your browser and in your backup file.</p>
      <div className="grid">
        {EXAMS.map((e) => {
          const h = db.exams?.[e.id] || [];
          const best = h.length ? Math.max(...h.map((x) => x.score)) : null;
          const last = h.length ? h[h.length - 1] : null;
          return (
            <div className="card" key={e.id}>
              <h3>{e.title}</h3>
              <p className="muted">{e.questions.length} questions · {e.minutes} min · −{e.negative} per wrong answer</p>
              <p className="muted">{h.length ? `${h.length} attempt(s) · best ${best}/${e.questions.length} · last ${last.score}` : "Not attempted yet"}</p>
              <div className="row"><Link className="btn" href={`/exams/${e.id}`}>{h.length ? "Open" : "Start"}</Link></div>
            </div>
          );
        })}
      </div>
    </>
  );
}
