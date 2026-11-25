"use client";
import { useState } from "react";
import { TOPICS } from "@/lib/topics";
import { useDB } from "@/components/DBProvider";

const blank = { topic: "tense", text: "", o: ["", "", "", ""], answer: 0, why: "" };

export default function AddPage() {
  const { db, addCustom, removeCustom } = useDB();
  const [f, setF] = useState(blank);
  const [json, setJson] = useState("");
  const [msg, setMsg] = useState("");

  const save = () => {
    const options = f.o.map((x) => x.trim()).filter(Boolean);
    if (!f.text.trim() || options.length < 2) return setMsg("Write the question and at least 2 options.");
    if (f.answer >= options.length) return setMsg("The correct answer must be one of the filled options.");
    addCustom([{ id: "custom-" + Date.now(), topic: f.topic, text: f.text.trim(), options, answer: Number(f.answer), why: f.why.trim() }]);
    setF({ ...blank, topic: f.topic });
    setMsg("Saved. It is now part of your practice.");
  };

  const bulk = () => {
    try {
      const arr = JSON.parse(json);
      if (!Array.isArray(arr)) throw new Error("Must be a JSON array.");
      const list = arr.map((x, i) => {
        if (!x.text || !Array.isArray(x.options) || typeof x.answer !== "number" || x.options[x.answer] === undefined) throw new Error("Item " + (i + 1) + " needs text, options[] and a valid answer index (0-based).");
        return { id: "custom-" + Date.now() + "-" + i, topic: x.topic || "tense", text: x.text, options: x.options, answer: x.answer, why: x.why || "" };
      });
      addCustom(list);
      setJson("");
      setMsg(list.length + " questions added.");
    } catch (e) { setMsg(e.message); }
  };

  return (
    <>
      <h1>Add your own questions</h1>
      <p className="muted">Add questions from your PDFs (for example the ones without answers) or from class. They are stored in your browser and included in your backup.</p>
      <div className="card form">
        <label>Topic
          <select value={f.topic} onChange={(e) => setF({ ...f, topic: e.target.value })}>
            {TOPICS.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </label>
        <label>Question (use ____ for a blank)
          <textarea rows={3} value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} />
        </label>
        {f.o.map((x, i) => (
          <label key={i}>Option {i + 1}
            <input value={x} onChange={(e) => { const o = [...f.o]; o[i] = e.target.value; setF({ ...f, o }); }} />
          </label>
        ))}
        <label>Correct option
          <select value={f.answer} onChange={(e) => setF({ ...f, answer: Number(e.target.value) })}>
            {f.o.map((_, i) => <option key={i} value={i}>Option {i + 1}</option>)}
          </select>
        </label>
        <label>Why? (short explanation)
          <input value={f.why} onChange={(e) => setF({ ...f, why: e.target.value })} />
        </label>
        <button className="btn" onClick={save}>Save question</button>
      </div>

      <div className="card form">
        <h3>Add many at once (JSON)</h3>
        <textarea rows={6} placeholder={'[{"topic":"noun","text":"There is too ____ news.","options":["many","much"],"answer":1,"why":"news is uncountable"}]'} value={json} onChange={(e) => setJson(e.target.value)} />
        <button className="btn ghost" onClick={bulk}>Add from JSON</button>
      </div>
      {msg && <p><b>{msg}</b></p>}

      <h2>Your questions ({db.custom.length})</h2>
      {db.custom.map((q) => (
        <div className="card row between" key={q.id}>
          <span>{q.text}</span>
          <button className="btn ghost" onClick={() => removeCustom(q.id)}>Delete</button>
        </div>
      ))}
    </>
  );
}
