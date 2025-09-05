import { NavLink, useNavigate } from "react-router-dom";
import { getCurrentUser, setCurrentUser } from "../utils/storage";

export default function NavBar() {
  const user = getCurrentUser();
  const navigate = useNavigate();

  function logout() {
    setCurrentUser(null);
    navigate("/login");
  }

  return (
    <header className="topbar">
      <div className="brand">WomanCare</div>
      {user ? (
        <nav className="nav">
          <NavLink className="navlink" to="/feed">Feed</NavLink>
          <NavLink className="navlink" to="/period">Period</NavLink>
          <NavLink className="navlink" to="/mental">Mental</NavLink>
          <NavLink className="navlink" to="/chatbot">Chatbot</NavLink>
          <NavLink className="navlink" to="/profile">Profile</NavLink>
          <button className="btn ghost" onClick={logout}>Logout</button>
        </nav>
      ) : (
        <nav className="nav">
          <NavLink className="navlink" to="/login">Login</NavLink>
          <NavLink className="navlink" to="/register">Register</NavLink>
        </nav>
      )}
    </header>
  );
}
