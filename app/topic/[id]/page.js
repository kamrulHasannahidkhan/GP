"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { topicById } from "@/lib/topics";

export default function TopicPage() {
  const { id } = useParams();
  const t = topicById(id);
  if (!t) return <p>Topic not found. <Link href="/">Back</Link></p>;
  return (
    <>
      <p><Link href="/">← Dashboard</Link></p>
      <h1>{t.title}</h1>
      <p className="muted">Summary of: {t.pdf}</p>
      <div className="row">
        <Link className="btn" href={`/practice?topic=${t.id}&mode=smart&n=10`}>Practice 10</Link>
        <Link className="btn ghost" href={`/practice?topic=${t.id}&mode=all`}>All questions</Link>
      </div>
      {t.notes.map((s) => (
        <div className="card" key={s.h}>
          <h3>{s.h}</h3>
          <ul>{s.items.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </div>
      ))}
    </>
  );
}
