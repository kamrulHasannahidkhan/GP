"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useDB } from "@/components/DBProvider";
import Quiz from "@/components/Quiz";
import { select } from "@/lib/select";
import { topicById } from "@/lib/topics";

function Inner() {
  const sp = useSearchParams();
  const { db, ready, allQuestions } = useDB();
  const [qs, setQs] = useState(null);
  const topic = sp.get("topic") || "all";
  const mode = sp.get("mode") || "smart";
  const n = parseInt(sp.get("n") || "0", 10) || undefined;

  useEffect(() => {
    if (ready && !qs) setQs(select(allQuestions, db, { topic, mode, n }));
  }, [ready]);

  if (!qs) return <p className="muted">Loading…</p>;
  const label = { smart: "Practice", all: "All questions", mistakes: "Mistakes", bookmarks: "Saved" }[mode];
  const title = `${label}${topic !== "all" ? " · " + (topicById(topic)?.title || topic) : ""}`;
  return <Quiz questions={qs} title={title} />;
}

export default function PracticePage() {
  return <Suspense fallback={<p className="muted">Loading…</p>}><Inner /></Suspense>;
}
