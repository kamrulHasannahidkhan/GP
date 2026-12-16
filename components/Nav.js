"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDB } from "./DBProvider";

export default function Nav() {
  const { file, db } = useDB();
  const path = usePathname();
  const mistakes = Object.values(db.q).filter((s) => s.n > 0 && s.streak === 0).length;
  const links = [
    ["/", "Dashboard"],
    ["/practice?mode=smart&topic=all&n=20", "Mixed test"],
    ["/practice?mode=mistakes&topic=all", `Mistakes (${mistakes})`],
    ["/practice?mode=bookmarks&topic=all", `Saved (${db.bookmarks.length})`],
    ["/exams", "Exams"],
    ["/add", "Add questions"],
    ["/backup", "Backup"],
  ];
  return (
    <nav className="nav">
      <Link href="/" className="brand">Grammar Practice</Link>
      <div className="links">
        {links.map(([href, label]) => (
          <Link key={href} href={href} className={path === href.split("?")[0] && href !== "/" ? "on" : ""}>{label}</Link>
        ))}
      </div>
      <Link href="/backup" className={"pill " + (file.name ? (file.granted ? "ok" : "warn") : "")}>
        {file.name ? (file.granted ? "PC file synced" : "Reconnect backup") : "Saved in browser"}
      </Link>
    </nav>
  );
}
