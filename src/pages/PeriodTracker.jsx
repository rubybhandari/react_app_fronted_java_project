import { useEffect, useMemo, useState } from "react";
import { getCycles, saveCycles, getCurrentUser } from "../utils/storage";

export default function PeriodTracker() {
  const me = getCurrentUser();
  const [date, setDate] = useState("");
  const [length, setLength] = useState(28); // cycle length estimate
  const [note, setNote] = useState("");
  const [list, setList] = useState([]);

  useEffect(() => {
    setList(getCycles().filter(c => c.userId === me.id));
  }, [me.id]);

  function add(e) {
    e.preventDefault();
    if (!date) return;
    const item = { id: Date.now(), userId: me.id, date, length: Number(length), note };
    const all = [...list, item];
    setList(all);
    const merged = [...getCycles().filter(c => c.userId !== me.id), ...all];
    saveCycles(merged);
    setDate(""); setNote("");
  }

  const avg = useMemo(() => {
    if (list.length === 0) return 28;
    const sum = list.reduce((a, b) => a + (b.length || 28), 0);
    return Math.round(sum / list.length);
  }, [list]);

  const lastDate = list.length ? new Date(list[list.length - 1].date) : null;
  const nextDate = lastDate ? new Date(lastDate.getTime() + avg * 24 * 60 * 60 * 1000) : null;

  return (
    <section>
      <h1 className="h1">Period Tracker</h1>
      <div className="muted">Average cycle (based on your logs): <b>{avg} days</b></div>
      {nextDate && <div className="muted">Estimated next period: <b>{nextDate.toDateString()}</b></div>}

      <form className="card form" onSubmit={add}>
        <label>Cycle start date</label>
        <input className="input" type="date" value={date} onChange={e=>setDate(e.target.value)} />
        <label>Cycle length (days)</label>
        <input className="input" type="number" min="15" max="60" value={length} onChange={e=>setLength(e.target.value)} />
        <textarea className="textarea" rows={2} placeholder="Notes / symptoms (optional)" value={note} onChange={e=>setNote(e.target.value)} />
        <button className="btn primary" type="submit">Add entry</button>
      </form>

      <div className="card">
        <h3 style={{marginTop:0}}>History</h3>
        <ul className="history">
          {list.map(c => (
            <li key={c.id}>
              <b>{new Date(c.date).toDateString()}</b> — {c.length} days {c.note && <>• {c.note}</>}
            </li>
          ))}
          {list.length === 0 && <li className="muted">No entries yet.</li>}
        </ul>
      </div>
    </section>
  );
}
