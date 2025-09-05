import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getUsers, setCurrentUser } from "../utils/storage";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  function submit(e) {
    e.preventDefault();
    const users = getUsers();
    const found = users.find(u => u.username === username && u.password === password);
    if (!found) { setErr("Invalid credentials"); return; }
    setCurrentUser(found);
    navigate("/feed");
  }

  return (
    <section className="authwrap">
      <form className="card form auth" onSubmit={submit}>
        <h1 className="h1">Login</h1>
        <input className="input" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
        <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        {err && <div className="error">{err}</div>}
        <button className="btn primary" type="submit">Login</button>
        <div className="muted">No account? <Link to="/register">Register</Link></div>
      </form>
    </section>
  );
}
