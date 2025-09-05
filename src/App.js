import { Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/NavBar";
import Feed from "./pages/Feed";
import Profile from "./pages/Profile";
import PeriodTracker from "./pages/PeriodTracker";
import MentalHealth from "./pages/MentalHealth";
import Chatbot from "./pages/Chatbot";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { getCurrentUser } from "./utils/storage";

function Protected({ children }) {
  const user = getCurrentUser();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  const user = getCurrentUser();

  return (
    <div className="app">
      <NavBar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to={user ? "/feed" : "/login"} replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/feed" element={<Protected><Feed /></Protected>} />
          <Route path="/profile" element={<Protected><Profile /></Protected>} />
          <Route path="/period" element={<Protected><PeriodTracker /></Protected>} />
          <Route path="/mental" element={<Protected><MentalHealth /></Protected>} />
          <Route path="/chatbot" element={<Protected><Chatbot /></Protected>} />
          

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="footer">© {new Date().getFullYear()} WomanCare</footer>
    </div>
  );
}
