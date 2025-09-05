import { useEffect, useState } from "react";
import { getCurrentUser, getMoods, saveMoods } from "../utils/storage";

export default function MentalHealth() {
  const me = getCurrentUser();
  const [moods, setMoods] = useState([]);
  const [score, setScore] = useState(3);
  const [note, setNote] = useState("");

  useEffect(() => {
    setMoods(getMoods().filter(m => m.userId === me.id).sort((a,b)=>b.time-a.time));
  }, [me.id]);

  function add(e) {
    e.preventDefault();
    const item = { id: Date.now(), userId: me.id, score: Number(score), note, time: Date.now() };
    const my = [item, ...moods];
    setMoods(my);
    const merged = [...getMoods().filter(m => m.userId !== me.id), ...my];
    saveMoods(merged);
    setNote("");
  }

  return (
    <section>
      <h1 className="h1">Mental Health — Mood Journal</h1>

      <form className="card form" onSubmit={add}>
        <label>How do you feel today? (1 = low, 5 = great)</label>
        <input className="input" type="number" min="1" max="5" value={score} onChange={e=>setScore(e.target.value)} />
        <textarea className="textarea" rows={2} placeholder="Optional note" value={note} onChange={e=>setNote(e.target.value)} />
        <button className="btn primary" type="submit">Save mood</button>
      </form>

      <div className="grid">
        {moods.map(m => (
          <div key={m.id} className="card">
            <div><b>{new Date(m.time).toLocaleString()}</b></div>
            <div>Score: {m.score}/5</div>
            {m.note && <div className="muted">{m.note}</div>}
          </div>
        ))}
        {moods.length === 0 && <div className="muted">No entries yet.</div>}
      </div>
    </section>
  );
}
