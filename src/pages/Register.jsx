import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getUsers, saveUsers, setCurrentUser } from "../utils/storage";

export default function Register() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  function submit(e) {
    e.preventDefault();
    const users = getUsers();
    if (users.some(u => u.username === username)) {
      setErr("Username already exists");
      return;
    }
    const user = {
      id: Date.now(),
      name, username, password,
      bio: "", avatar: ""
    };
    saveUsers([...users, user]);
    setCurrentUser(user);
    navigate("/profile");
  }

  return (
    <section className="authwrap">
      <form className="card form auth" onSubmit={submit}>
        <h1 className="h1">Register</h1>
        <input className="input" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="input" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
        <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        {err && <div className="error">{err}</div>}
        <button className="btn primary" type="submit">Create Account</button>
        <div className="muted">Already have an account? <Link to="/login">Login</Link></div>
      </form>
    </section>
  );
}
