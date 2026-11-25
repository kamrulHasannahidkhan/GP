export function shuffle(a) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

export function select(all, db, { topic, mode = "smart", n }) {
  let pool = all;
  if (topic && topic !== "all") pool = pool.filter((q) => q.topic === topic);
  if (mode === "mistakes") pool = pool.filter((q) => { const s = db.q[q.id]; return s && s.n > 0 && s.streak === 0; });
  if (mode === "bookmarks") pool = pool.filter((q) => db.bookmarks.includes(q.id));
  if (mode === "all" || mode === "mistakes" || mode === "bookmarks") {
    const s = shuffle(pool);
    return n ? s.slice(0, n) : s;
  }
  const scored = pool.map((q) => {
    const s = db.q[q.id];
    const base = !s ? -1 : Math.min(s.streak, 5);
    return { q, k: base + Math.random() * 0.9 };
  });
  scored.sort((a, b) => a.k - b.k);
  const out = scored.map((x) => x.q);
  return n ? out.slice(0, n) : out;
}

export function dayStreak(days) {
  let streak = 0;
  const d = new Date();
  const key = (x) => x.toLocaleDateString("en-CA");
  if (!days[key(d)]) d.setDate(d.getDate() - 1);
  while (days[key(d)]) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}
